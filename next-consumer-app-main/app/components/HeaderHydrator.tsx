'use client';
import { useEffect } from 'react';
interface Props {
  jsBundle: string;
  xyz: string;
}

declare global {
  interface Window {
    HeaderService?: {
      hydrate: (
        container: HTMLElement,
        props: { xyz: string }
      ) => { unmount: () => void };
    };
  }
}


export default function HeaderHydrator({
  jsBundle,
  xyz,
}: Props) {

  useEffect(() => {
    const container = document.getElementById(
      'header-service-root'
    );

    if (!container) return;

    let cancelled = false;
    let root: { unmount: () => void } | undefined;

    const script = document.createElement('script');

    script.src = jsBundle;
    script.async = true;

    script.onload = () => {
      if (cancelled) return;

      if (!window.HeaderService) {
        console.error('Header Service bundle not initialized');
        return;
      }

      // Hydrate existing server-rendered HTML
      root = window.HeaderService.hydrate(
        container,
        { xyz }
      );
    };

    script.onerror = () => {
      console.error('Failed to load Header Service JS bundle');
    };

    document.body.appendChild(script);

    return () => {
      cancelled = true;
      root?.unmount();
      script.remove();
    };

  }, [jsBundle, xyz]);

  return null;
}