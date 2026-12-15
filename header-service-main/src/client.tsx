import React from 'react';
import { hydrateRoot } from 'react-dom/client';

import Header from './components/Header';
// @ts-expect-error CSS is loaded by the bundler and has no TypeScript declarations.
import './components/Header.css';

declare global {
  interface Window {
    HeaderService: {
      hydrate: (
        container: HTMLElement,
        props: { xyz: string }
      ) => void;
    };
  }
}

window.HeaderService = {
  hydrate(container, props) {
    return hydrateRoot(
      container,
      <Header {...props} />
    );
  }
};