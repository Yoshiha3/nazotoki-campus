import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import GlobalNav from './components/GlobalNav.jsx';
import BrowserFrame from './components/BrowserFrame.jsx';
import SpecPanel from './components/SpecPanel.jsx';
import Footer from './components/Footer.jsx';
import {
  VALID_ROUTE_IDS,
  getCourseStartPath,
  resolvePage,
} from './data/courses/index.js';
import { formatElapsedTime } from './utils/format.js';
import { parseUrl } from './utils/router.js';
import {
  calculateElapsedMs,
  clearPlayRecord,
  createPlayRecord,
  loadPlayRecord,
  savePlayRecord,
} from './utils/storage.js';

function nextPlayRecordOnVisit(prevRecord, targetResolved, now) {
  // ステージ1到達時：新規・別ルート・終了済みなら計測開始、同じ進行中ルートは継続
  if (targetResolved.kind === 'stage' && targetResolved.isFirstStage) {
    const isSameActiveRoute =
      prevRecord &&
      prevRecord.routeId === targetResolved.course.id &&
      prevRecord.endedAt === null;

    if (!isSameActiveRoute) {
      return createPlayRecord(targetResolved.course.id, now);
    }
    return prevRecord;
  }

  // ゴール到達時：進行中なら終了時刻を1回だけ固定
  if (targetResolved.kind === 'goal' && prevRecord && prevRecord.endedAt === null) {
    return {
      ...prevRecord,
      endedAt: now,
    };
  }

  return prevRecord;
}

export default function App() {
  const [playRecord, setPlayRecord] = useState(() => loadPlayRecord(VALID_ROUTE_IDS));
  const [now, setNow] = useState(() => Date.now());

  const [history, setHistory] = useState(['/']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [reloadCount, setReloadCount] = useState(0);
  const [activeTab, setActiveTab] = useState('page');
  const [specMode, setSpecMode] = useState(false);

  const currentFull = history[historyIndex];
  const current = useMemo(() => parseUrl(currentFull), [currentFull]);
  const resolved = useMemo(() => resolvePage(current.path), [current.path]);

  const isRunning = Boolean(playRecord && playRecord.endedAt === null);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }
    const id = setInterval(() => {
      setNow(Date.now());
    }, 500);
    return () => clearInterval(id);
  }, [isRunning]);

  const elapsedMs = calculateElapsedMs(playRecord, now);
  const elapsedText = elapsedMs !== null ? formatElapsedTime(elapsedMs) : '--:--';
  const hints = playRecord ? playRecord.hintStageIds.length : 0;
  const route = playRecord?.routeId ?? null;

  const updateRecord = (updater) => {
    setPlayRecord((prev) => {
      const next = updater(prev);
      if (next !== prev) {
        savePlayRecord(next);
      }
      return next;
    });
  };

  const navigate = (input, { push = true } = {}) => {
    const parsed = parseUrl(input);
    const targetResolved = resolvePage(parsed.path);
    const timestamp = Date.now();

    setNow(timestamp);
    updateRecord((prev) => nextPlayRecordOnVisit(prev, targetResolved, timestamp));

    if (push) {
      const nextHistory = [...history.slice(0, historyIndex + 1), parsed.full];
      setHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);
    }

    setReloadCount((c) => c + 1);
    setActiveTab('page');
  };

  const handleSelectCourse = (courseId) => {
    navigate(getCourseStartPath(courseId), { push: true });
  };

  const handleRestart = () => {
    clearPlayRecord();
    setPlayRecord(null);
    const nextHistory = [...history.slice(0, historyIndex + 1), '/'];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
    setReloadCount((c) => c + 1);
    setActiveTab('page');
  };

  const handleBack = () => {
    if (historyIndex <= 0) return;
    const nextIndex = historyIndex - 1;
    setHistoryIndex(nextIndex);
    setReloadCount((c) => c + 1);
    setActiveTab('page');
  };

  const handleForward = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    setHistoryIndex(nextIndex);
    setReloadCount((c) => c + 1);
    setActiveTab('page');
  };

  const handleReload = () => {
    navigate(current.full, { push: false });
  };

  const handleSelectTab = (tabId) => {
    const isStagePage = resolved.kind === 'stage' || resolved.kind === 'aux';
    if (tabId === 'hint' && isStagePage) {
      const stageId = resolved.page.id;
      updateRecord((prev) => {
        if (!prev || prev.endedAt !== null) return prev;
        if (prev.hintStageIds.includes(stageId)) return prev;
        return {
          ...prev,
          hintStageIds: [...prev.hintStageIds, stageId],
        };
      });
    }
    setActiveTab(tabId);
  };

  return (
    <main className="mx-auto flex max-w-[960px] flex-col gap-3.5 px-4 pt-5 pb-10">
      <Header
        route={route}
        elapsedText={elapsedText}
        hints={hints}
        specMode={specMode}
        onToggleSpec={() => setSpecMode((prev) => !prev)}
      />

      <GlobalNav
        currentPath={current.path}
        resolved={resolved}
        onNavigate={(url) => navigate(url, { push: true })}
      />

      <BrowserFrame
        current={current}
        resolved={resolved}
        activeTab={activeTab}
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        viewKey={`${historyIndex}-${reloadCount}`}
        playRecord={playRecord}
        elapsedText={elapsedText}
        hints={hints}
        onBack={handleBack}
        onForward={handleForward}
        onReload={handleReload}
        onNavigate={(url) => navigate(url, { push: true })}
        onSelectTab={handleSelectTab}
        onSelectCourse={handleSelectCourse}
        onRestart={handleRestart}
      />

      <SpecPanel visible={specMode} fullUrl={current.full} resolved={resolved} />

      <Footer />
    </main>
  );
}
