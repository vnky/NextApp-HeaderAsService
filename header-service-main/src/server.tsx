import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';

import React from 'react';
import { renderToString } from 'react-dom/server';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import Header from './components/Header.tsx';

const app = Fastify({ logger: true });

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.register(fastifyStatic, {
  root: path.join(process.cwd(), 'public'),
  prefix: '/',
});

app.get('/api/header', async () => {

  // Static props for now
  const props = {
    xyz: 'Hello from Header Service'
  };

  // React SSR
  const html = renderToString(
    <Header {...props} />
  );

  return {
    html,
    props,
    css: `
      .header-container {
        padding: 20px;
        background: #e5e7eb;
        border: 1px solid #ccc;
      }
      .header-container h1 {
        font-size: 24px;
        color: #222;
      }
      .header-container button {
        padding: 10px 20px;
        cursor: pointer;
      }
    `,
    jsBundle: 'http://localhost:4000/header-client.js'
  };
});

app.listen({ port: 4000, host: '0.0.0.0' });