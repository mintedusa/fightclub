import { renderToString } from 'react-dom/server';
import { StaticRouter, useRoutes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { appRoutes } from './routes';

// eslint-disable-next-line react-refresh/only-export-components
function ServerRoutes() {
  return useRoutes(appRoutes);
}

export function render(url: string): string {
  return renderToString(
    <HelmetProvider>
      <StaticRouter location={url}>
        <ServerRoutes />
      </StaticRouter>
    </HelmetProvider>,
  );
}

export { getPrerenderPaths } from './routes';
