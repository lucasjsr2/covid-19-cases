import { GlobalRegistrator } from '@happy-dom/global-registrator';
import { plugin } from 'bun';

GlobalRegistrator.register({ url: 'http://localhost:3000/' });

// Ionic's Stencil components call replaceSync() with no CSS for some styles,
// which a browser ignores but happy-dom throws on. Treat it as empty CSS.
const replaceSync = CSSStyleSheet.prototype.replaceSync;
CSSStyleSheet.prototype.replaceSync = function (text: string) {
  return replaceSync.call(this, text ?? '');
};

// Vite handles CSS and image imports; under bun test they only need to resolve.
plugin({
  name: 'stub-assets',
  setup(build) {
    build.onLoad({ filter: /\.(css|jpe?g|png|svg|gif|webp)$/ }, (args) => ({
      exports: { default: args.path },
      loader: 'object',
    }));
  },
});

// Imported after the DOM globals exist, so Testing Library sees `document`.
const { afterEach } = await import('bun:test');
const { cleanup } = await import('@testing-library/react');
afterEach(() => cleanup());
