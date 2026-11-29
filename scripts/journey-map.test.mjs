import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { createModuleTestServer } from './lib/vite-test-server.mjs';

let server;
let dom;
let root;
let port;
let stage;
let GrandfathersJourneyMap;
const globals = new Map();

before(async () => {
  dom = new JSDOM('<div id="root"></div>');
  for (const [key, value] of Object.entries({
    window: dom.window,
    document: dom.window.document,
    Element: dom.window.Element,
    IS_REACT_ACT_ENVIRONMENT: true,
  })) {
    globals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { configurable: true, value });
  }
  server = await createModuleTestServer();
  ({ GrandfathersJourneyMap } = await server.ssrLoadModule(
    '/src/routes/GrandfathersJourneyMap.tsx',
  ));
});

after(async () => {
  await server?.close();
  dom.window.close();
  for (const [key, descriptor] of globals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
});

beforeEach(async () => {
  root = createRoot(document.getElementById('root'));
  await act(async () => root.render(createElement(GrandfathersJourneyMap)));
  port = document.getElementById('journey-map-viewport');
  stage = port.firstElementChild;
  Object.defineProperties(port, {
    clientWidth: { value: 400 },
    clientHeight: { value: 225 },
  });
  Object.defineProperties(stage, {
    offsetWidth: { get: () => 4 * parseFloat(stage.style.width) },
    offsetHeight: { get: () => (stage.offsetWidth * 9) / 16 },
    offsetTop: { value: 0 },
  });
  port.getBoundingClientRect = () => ({ left: 100, top: 50 });
  for (const [key, size, extent] of [
    ['scrollLeft', 'clientWidth', 'offsetWidth'],
    ['scrollTop', 'clientHeight', 'offsetHeight'],
  ]) {
    let position = 0;
    Object.defineProperty(port, key, {
      get: () => position,
      set: (value) => {
        position = Math.max(0, Math.min(stage[extent] - port[size], value));
      },
    });
  }
});

afterEach(async () => {
  await act(async () => root.unmount());
});

async function touch(type, points) {
  const event = new dom.window.TouchEvent(type, {
    bubbles: true,
    cancelable: true,
    touches: points.map(([identifier, clientX, clientY]) => ({
      identifier,
      clientX,
      clientY,
      target: port,
    })),
  });
  await act(async () => port.dispatchEvent(event));
  return event;
}

async function click(selector) {
  await act(async () => document.querySelector(selector).click());
}

test('two-finger pinch zooms and pans without allowing native scrolling', async () => {
  await touch('touchstart', [[1, 260, 162.5]]);
  await touch('touchstart', [
    [1, 260, 162.5],
    [2, 340, 162.5],
  ]);
  const move = await touch('touchmove', [
    [1, 220, 162.5],
    [2, 380, 162.5],
  ]);
  assert.equal(move.defaultPrevented, true);
  assert.equal(stage.offsetWidth, 800);
  assert.equal(port.scrollLeft, 200);
  assert.equal(port.scrollTop, 112.5);

  await touch('touchmove', [
    [1, 190, 142.5],
    [2, 350, 142.5],
  ]);
  assert.equal(stage.offsetWidth, 800);
  assert.equal(port.scrollLeft, 230);
  assert.ok(Math.abs(port.scrollTop - 132.5) < 0.01);

  await touch('touchend', [[1, 190, 142.5]]);
  await touch('touchmove', [[1, 175, 127.5]]);
  assert.equal(port.scrollLeft, 245);
  assert.ok(Math.abs(port.scrollTop - 147.5) < 0.01);
  await touch('touchend', []);
});

test('cancelled touches do not contaminate the next pinch and zoom stays bounded', async () => {
  await touch('touchstart', [
    [1, 260, 162.5],
    [2, 340, 162.5],
  ]);
  await touch('touchmove', [
    [1, 220, 162.5],
    [2, 380, 162.5],
  ]);
  await touch('touchcancel', []);
  await touch('touchstart', [
    [3, 290, 162.5],
    [4, 310, 162.5],
  ]);
  await touch('touchmove', [
    [3, 190, 162.5],
    [4, 410, 162.5],
  ]);
  assert.equal(stage.offsetWidth, 6400);
  await touch('touchmove', [
    [3, 299.9, 162.5],
    [4, 300.1, 162.5],
  ]);
  assert.equal(stage.offsetWidth, 400);
});

test('pin taps still select stops, but a drag cannot activate a pin', async () => {
  await touch('touchstart', [[1, 300, 162.5]]);
  await touch('touchend', []);
  await click('.journey-map-pin');
  assert.ok(document.querySelector('.journey-map-details h3'));

  await click('[aria-label="Zoom in"]');
  await touch('touchstart', [[2, 300, 162.5]]);
  await touch('touchmove', [[2, 270, 142.5]]);
  await touch('touchend', []);
  const pin = document.querySelector('.journey-map-pin[aria-pressed="false"]');
  await act(async () =>
    pin.dispatchEvent(
      new dom.window.MouseEvent('click', { bubbles: true, cancelable: true }),
    ),
  );
  assert.equal(pin.getAttribute('aria-pressed'), 'false');
  assert.equal(port.scrollLeft, 230);
  assert.equal(port.scrollTop, 132.5);
});

test('icon-only reset restores the overview without clearing the selected stop', async () => {
  await click('.journey-map-pin');
  const selected = document.querySelector(
    '.journey-map-details h3',
  ).textContent;
  await click('[aria-label="Zoom in"]');
  const reset = document.querySelector('[aria-label="Reset map"]');
  assert.equal(reset.textContent, '');
  assert.ok(reset.querySelector('svg'));
  await click('[aria-label="Reset map"]');
  assert.equal(stage.offsetWidth, 400);
  assert.equal(port.scrollLeft, 0);
  assert.equal(port.scrollTop, 0);
  assert.equal(reset.disabled, true);
  assert.equal(
    document.querySelector('.journey-map-details h3').textContent,
    selected,
  );
});
