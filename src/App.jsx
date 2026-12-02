import { useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import BrowserFrame from './components/BrowserFrame.jsx';
import SpecPanel from './components/SpecPanel.jsx';
import { getPageMeta } from './data/pages.js';
import { formatElapsedTime } from './utils/format.js';
import { parseUrl } from './utils/router.js';

export default function App() {
  const [route, setRoute] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [hints, setHints] = useState(0);
  const hintedPathsRef = useRef(new Set());

  const [history, setHistory] = useState(['/']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [reloadCount, setReloadCount] = useState(0);
  const [activeTab, setActiveTab] = useState('page');
  const [specMode, setSpecMode] = useState(false);

  const currentFull = history[historyIndex];
  const current = useMemo(() => parseUrl(currentFull), [currentFull]);
  const pageMeta = useMemo(() => getPageMeta(current.path), [current.path]);

  useEffect(() => {
    if (!startTime || endTime) {
      return undefined;
    }
    const id = setInterval(() => {
      setNow(Date.now());
    }, 500);
    return () => clearInterval(id);
  }, [startTime, endTime]);

  const elapsedText = startTime ? formatElapsedTime((endTime ?? now) - startTime) : '--:--';

  const navigate = (input, { push = true } = {}) => {
    const parsed = parseUrl(input);

    if (parsed.path === '/goal' && route && !endTime) {
      setEndTime(Date.now());
    }

    if (push) {
      const nextHistory = [...history.slice(0, historyIndex + 1), parsed.full];
      setHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);
    }

    setReloadCount((c) => c + 1);
    setActiveTab('page');
  };

  const handleStartRoute = (selectedRoute) => {
    const startedAt = Date.now();
    hintedPathsRef.current = new Set();
    setRoute(selectedRoute);
    setStartTime(startedAt);
    setEndTime(null);
    setNow(startedAt);
    setHints(0);

    const parsed = parseUrl(`/${selectedRoute}/start`);
    const nextHistory = [...history.slice(0, historyIndex + 1), parsed.full];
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
    if (tabId === 'hint' && route && !endTime && !hintedPathsRef.current.has(current.path)) {
      hintedPathsRef.current.add(current.path);
      setHints((count) => count + 1);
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

      <BrowserFrame
        current={current}
        pageMeta={pageMeta}
        activeTab={activeTab}
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        viewKey={`${historyIndex}-${reloadCount}`}
        route={route}
        elapsedText={elapsedText}
        hints={hints}
        onBack={handleBack}
        onForward={handleForward}
        onReload={handleReload}
        onNavigate={(url) => navigate(url, { push: true })}
        onSelectTab={handleSelectTab}
        onStartRoute={handleStartRoute}
      />

      <SpecPanel visible={specMode} fullUrl={current.full} pageMeta={pageMeta} />

      <p className="m-0 text-xs text-[#8994b6]">
        アドレスバーは書き換えてEnterで移動できます。ドメイン部分は省略してもOK（例：
        <span className="font-mono text-[13px]">/robots.txt</span>）。
      </p>
    </main>
  );
}
