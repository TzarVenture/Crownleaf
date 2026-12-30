/*
 * New Year 2027: when each overlay shows. Everything is measured against fixed
 * instants and decided in the browser, because the pages are statically cached.
 * Shared by the boot script (runs before first paint) and the NewYear component.
 *
 * Preview at any time with ?newyear=
 *   countdown   the countdown shown on load before midnight
 *   midnight    the page as normal, then 3, 2, 1 and the finale about 8 seconds in
 *   happy       the 1 January overlay
 *   <ISO time>  behave exactly as at that time, e.g. 2026-12-31T19:00+05:30
 */

/** 1 January 2027, 00:00 IST */
export const MIDNIGHT = Date.UTC(2026, 11, 31, 18, 30);
/** 2 January 2027, 00:00 IST */
export const END = MIDNIGHT + 24 * 60 * 60 * 1000;
/** "3, 2, 1" before midnight */
export const STRIKE = MIDNIGHT - 3000;

/** Fade out into the site */
export const FADE_MS = 600;

export const SEEN_COUNTDOWN = "crownleaf-ny27-countdown-seen";
export const SEEN_HAPPY = "crownleaf-ny27-happy-closed";

const SKIP_ROUTES = "^/checkout(/|$)";
export const isSkippedRoute = (pathname) => new RegExp(SKIP_ROUTES).test(pathname);

/** If the scripts never arrive, uncover the page after this long. */
const COVER_MS = 8000;

export const NEW_YEAR_COVER_CSS = `html[data-ny]{overflow:hidden}html[data-ny] body::before{content:"";position:fixed;inset:0;z-index:20000;background:#061309}`;

export const NEW_YEAR_BOOT = `(function(){try{
var M=${MIDNIGHT},E=${END},n=Date.now(),p=new URLSearchParams(location.search).get("newyear"),t=n,f=false,k=false;
if(p==="countdown"){f=true;if(n>=${STRIKE})t=M-5*36e5-6e4;}
else if(p==="midnight"){f=k=true;t=M-11000;}
else if(p==="happy"){f=true;t=M+36e5;}
else if(p){var d=Date.parse(p.replace(" ","+"));if(!isNaN(d))t=d;}
var b=window.__crownleafNewYear={offset:t-n,forced:f,skipCountdown:k,expired:false};
if(new RegExp(${JSON.stringify(SKIP_ROUTES)}).test(location.pathname))return;
var s=function(key){try{return!f&&sessionStorage.getItem(key)==="1"}catch(e){return false}};
if((t<M&&!k&&!s("${SEEN_COUNTDOWN}"))||(t>=M&&t<E&&!s("${SEEN_HAPPY}"))){
var h=document.documentElement;h.setAttribute("data-ny","");
setTimeout(function(){if(h.hasAttribute("data-ny")){b.expired=true;h.removeAttribute("data-ny")}},${COVER_MS});}
}catch(e){}})();`;

const plural = (n, unit) => `${n} ${unit}${n === 1 ? "" : "s"}`;

/** "1 day to go", then "5 hours to go", then "12 minutes 5 seconds to go" in the last hour. */
export function timeToGo(ms) {
  const s = Math.max(1, Math.ceil(ms / 1000));
  if (s >= 86400)
    return `${plural(Math.floor(s / 86400), "day")} to go`;
  if (s >= 3600)
    return `${plural(Math.floor(s / 3600), "hour")} to go`;
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${[m ? plural(m, "minute") : "", rest || !m ? plural(rest, "second") : ""].filter(Boolean).join(" ")} to go`;
}

