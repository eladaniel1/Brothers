import { cityPages } from './topicCities';
import { guidePages } from './topicGuides';
import { servicePages } from './topicServices';

const pages = [...servicePages, ...cityPages, ...guidePages];

const normalize = (pathname) => {
    const path = (pathname || '/').split('?')[0].split('#')[0];
    if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1);
    return path || '/';
};

const byPath = new Map(pages.map((page) => [page.path.replace(/\/$/, ''), page]));

export const topicPages = pages;

export const getTopicPage = (pathname) => byPath.get(normalize(pathname)) || null;
