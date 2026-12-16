import { RenderMode, ServerRoute } from '@angular/ssr';

// Every page is rendered to static HTML at build time, so plain web hosting is enough.
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
