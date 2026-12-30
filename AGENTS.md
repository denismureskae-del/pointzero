# Project architecture

- Keep React 18, Vite and React Router; `npm run build` prerenders the shared App through StaticRouter and writes deployable pages into dist, because GitHub Pages must serve readable HTML without JavaScript.
- Keep BrowserRouter in the client entry and StaticRouter in the build entry; hydrate existing markup and keep the first client render identical to the static render to prevent hydration mismatches.
- Render content visibly before effects; progressively enhance offscreen scroll animations and respect reduced motion so SSR and JavaScript-free readers never receive hidden content.
- Preserve the existing deployment workflow, base path and CNAME; the static build must require no runtime server or external browser installation.