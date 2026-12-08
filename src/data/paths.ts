/* Every internal link goes through here, so the site also works when it is served
   from a sub-path, as it is on GitHub Pages (/new_thinkthings/). */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const to = (path: string) => `${base}${path}`;
