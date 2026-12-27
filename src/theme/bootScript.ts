// Pre-hydration boot script: resolves theme and role mode before first paint so no wrong palette flashes.
// Kept as plain ES5 inside a string because it must run before React hydrates.

import { DEFAULT_ROLE, ROLE_IDS } from '../modes/roleModes';
import { ROLE_STORAGE_KEY } from '../modes/roleStorage';
import { THEME_STORAGE_KEY } from './themeStorage';

export const bootScript = `(function(){try{var d=document.documentElement;var q=new URLSearchParams(location.search);
var t=q.get('theme');var s=null;try{s=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}
if(t!=='light'&&t!=='dark'){t=(s==='light'||s==='dark')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}
d.setAttribute('data-theme',t);
var r=q.get('mode');var st=null;try{st=localStorage.getItem(${JSON.stringify(ROLE_STORAGE_KEY)})}catch(e){}
var ids=${JSON.stringify(ROLE_IDS)};if(ids.indexOf(r)<0){r=ids.indexOf(st)>=0?st:${JSON.stringify(DEFAULT_ROLE)}}
d.setAttribute('data-role',r);}catch(e){}})();`;
