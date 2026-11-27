import site from './site.json';
import research from './research.json'; import projects from './projects.json'; import publications from './publications.json'; import people from './people.json'; import news from './news.json'; import join from './join.json';
export {site,research,projects,publications,people,news,join};
export const groups: Record<string, any[]> = {research,projects,publications,people,news};
export const href=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path.replace(/^\//,'');
export const media=(path:string)=>/^https?:\/\//i.test(path)?path:href(path);
export const external=(url:string)=>/^https?:\/\//i.test(url)?url:'#';
