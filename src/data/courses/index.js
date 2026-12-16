import kidsCourse from './kids.js';
import jhsCourse from './jhs.js';
import studentsCourse from './students.js';
import adultsCourse from './adults.js';
import { GOAL_PAGE, HOME_PAGE, ROBOTS_PAGE, createNotFoundPage } from '../common.js';
import { normalizePath } from '../../utils/router.js';

/**
 * 登録済みコース一覧（この配列の順番がトップ・ナビの表示順になる）。
 * コースの追加・削除・並び替えはこの配列の編集だけで反映される。
 */
export const COURSES = [kidsCourse, jhsCourse, studentsCourse, adultsCourse];

export const COURSE_MAP = Object.fromEntries(COURSES.map((course) => [course.id, course]));

export const VALID_ROUTE_IDS = new Set(COURSES.map((course) => course.id));

export const ROUTE_NAMES = Object.fromEntries(COURSES.map((course) => [course.id, course.label]));

export function getCourseStartPath(routeId) {
  const course = COURSE_MAP[routeId];
  return course?.stages?.[0]?.path ? normalizePath(course.stages[0].path) : '/';
}

const stageIndexByPath = new Map();

for (const course of COURSES) {
  const totalStages = course.stages.length;

  course.stages.forEach((stage, index) => {
    const key = normalizePath(stage.path);
    stageIndexByPath.set(key, {
      kind: 'stage',
      course,
      stage,
      stageIndex: index + 1,
      totalStages,
      isFirstStage: index === 0,
    });
  });

  (course.auxPages ?? []).forEach((auxPage) => {
    const key = normalizePath(auxPage.path);
    stageIndexByPath.set(key, {
      kind: 'aux',
      course,
      stage: auxPage,
      stageIndex: null,
      totalStages,
      isFirstStage: false,
    });
  });
}

/**
 * 正規化済みパスからページ解決結果と共通メタ情報を返す。
 */
export function resolvePage(rawPath) {
  if (/^https?:\/\//i.test(String(rawPath ?? ''))) {
    return {
      kind: 'not-found',
      page: createNotFoundPage(rawPath),
      course: null,
    };
  }

  const path = normalizePath(rawPath);

  if (path === '/') {
    return { kind: 'home', page: HOME_PAGE, course: null };
  }
  if (path === '/goal') {
    return { kind: 'goal', page: GOAL_PAGE, course: null };
  }
  if (path === '/robots.txt') {
    return { kind: 'robots', page: ROBOTS_PAGE, course: null };
  }

  const entry = stageIndexByPath.get(path);
  if (entry) {
    return {
      ...entry,
      page: entry.stage,
    };
  }

  return {
    kind: 'not-found',
    page: createNotFoundPage(path),
    course: null,
  };
}
