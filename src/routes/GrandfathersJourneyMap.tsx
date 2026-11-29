import { ChevronDown, Minus, Plus, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  filmTimestamp,
  journeyChapters,
  journeyFilmUrl,
} from '@/content/grandfathersJourney';
import {
  journeyMapExtent,
  projectJourneyPoint,
  type GeographicPoint,
} from '@/content/journeyMapProjection';
import { assetUrl } from '@/content/schema';

type Leg = {
  id: string;
  label: string;
  tracks: readonly (readonly GeographicPoint[])[];
};

const sanFrancisco = [-122.42, 37.77] as const;
const genoa = [8.93, 44.41] as const;
const portSaid = [32.3, 31.26] as const;
const yokohama = [139.64, 35.44] as const;
const honolulu = [-157.86, 21.31] as const;

const route: readonly Leg[] = [
  {
    id: 'to-genoa',
    label: 'San Francisco to Genoa',
    tracks: [
      [
        sanFrancisco,
        [-118.8, 32],
        [-115.6, 27.1],
        [-110.1, 21.9],
        [-97, 13.5],
        [-89.84, 13.59],
        [-89.32, 13.49],
        [-89.19, 13.69],
        [-89.32, 13.49],
        [-87.7, 11],
        [-83, 7.7],
        [-79.6, 8.86],
        [-79.9, 9.36],
        [-75, 17],
        [-68.5, 23],
        [-16.25, 28.46],
        [-15.43, 28.13],
        [-5.6, 35.95],
        [3.6, 41.9],
        [5.37, 43.3],
        genoa,
      ],
    ],
  },
  {
    id: 'italy-and-the-alps',
    label: 'Europe and Morocco',
    tracks: [
      [
        genoa,
        [7.42, 43.74],
        [7.26, 43.7],
        [9.23, 44.35],
        [10.4, 43.72],
        [14.43, 40.82],
        [12.49, 41.89],
        [11.25, 43.77],
        [12.33, 45.44],
        [9.19, 45.46],
        [8.3, 46.12],
        [7.99, 46.32],
        [6.63, 46.52],
        [2.35, 48.86],
        [1.33, 47.59],
        [4.35, 50.85],
        [4.4, 50.71],
        [1.31, 51.13],
        [-0.13, 51.51],
        [-0.08, 51.8],
        [0.5, 51.39],
        [1.08, 51.28],
        [-0.68, 51.41],
        [5.07, 52.5],
        [5.1, 52.46],
        [6.96, 50.94],
        [7.59, 47.56],
        [6.63, 46.52],
        [6.87, 45.92],
        [6.14, 46.2],
        [6.93, 46.42],
        [7.98, 46.55],
        [7.86, 46.69],
        [7.45, 46.95],
        [7.17, 45.87],
        [3.43, 46.12],
        [4.84, 45.76],
        [7.16, 46.81],
        [4.81, 43.95],
        [4.36, 43.84],
        [2.35, 43.21],
        [-4.98, 34.03],
        [-5.55, 33.89],
        [-5.55, 34.07],
        [-5.81, 35.76],
        [-5.35, 36.14],
        [-3.6, 37.18],
        [-3.7, 40.42],
        [2.17, 41.39],
        [6.63, 46.52],
        [7.89, 46.56],
        [16.37, 48.21],
        [13.41, 52.52],
        [13.06, 52.4],
        [11.08, 49.45],
        [8.3, 47.47],
        [6.63, 46.52],
        [6.92, 46.4],
        [7.08, 46.58],
        [6.84, 46.46],
        [6.13, 45.9],
        [6.87, 45.92],
        [7.75, 46.02],
        [8.31, 47.05],
        [8.96, 46.0],
        [9.08, 45.81],
        [9.83, 46.5],
        [9.53, 46.85],
        [9.68, 46.78],
        [8.59, 46.64],
        [8.41, 46.57],
        [8.62, 47.68],
        [6.18, 48.69],
        [5.38, 49.16],
        [4.03, 49.26],
        [3.4, 49.05],
        [2.35, 48.86],
        [-2.39, 47.29],
        [-2.76, 47.66],
        [-3.08, 47.58],
        [-2.55, 47.89],
        [-2.55, 47.96],
        [-4.1, 47.99],
        [-0.13, 51.51],
        [-1.71, 52.19],
        [-1.58, 52.28],
        [-0.13, 51.51],
      ],
    ],
  },
  {
    id: 'black-sea-to-suez',
    label: 'Black Sea, Egypt, and Asia',
    tracks: [
      [
        [-0.13, 51.51],
        [4.3, 52.08],
        [6.96, 50.94],
        [16.37, 48.21],
        [26.1, 44.43],
        [29.8, 43.3],
        [29.02, 41.05],
        [26.2, 40.1],
        [26.39, 38.47],
        [27.14, 38.42],
        [23.73, 37.98],
        [24.29, 34.4],
        [29.92, 31.2],
        [31.24, 30.04],
        portSaid,
        [32.55, 29.97],
        [38.5, 19.5],
        [43.26, 12.59],
        [48.5, 12.5],
        [72, 8.2],
        [79.85, 6.93],
        [79.82, 6.83],
        [80.3, 7.35],
        [80.28, 13.08],
        [77.21, 28.65],
        [78.01, 27.18],
        [88.36, 22.57],
        [88.01, 21.26],
        [94.5, 15.4],
        [96.16, 16.87],
        [96.12, 14.5],
        [100.33, 5.42],
        [103.82, 1.28],
        [105.1, 4.1],
        [114.17, 22.32],
        [122.5, 29.3],
        [121.47, 31.23],
        [130.9, 34],
        [135.2, 34.69],
        yokohama,
      ],
    ],
  },
  {
    id: 'back-across-the-pacific',
    label: 'Pacific crossing home',
    tracks: [
      [yokohama, [180, 28.5]],
      [[-180, 28.5], honolulu, sanFrancisco],
    ],
  },
];

function curvedTrack(track: readonly GeographicPoint[]) {
  const points = track.map(projectJourneyPoint);
  const knots = points.map(([x, y], i) => {
    const previous = points[i - 1];
    const next = points[i + 1];
    if (!previous || !next) {
      const [ax, ay] = previous ?? [x, y];
      const [bx, by] = next ?? [x, y];
      const atDateLine = Math.abs(x) === journeyMapExtent.width / 2;
      return { x, y, dx: (bx - ax) / 3, dy: atDateLine ? 0 : (by - ay) / 3 };
    }

    const inX = x - previous[0];
    const inY = y - previous[1];
    const outX = next[0] - x;
    const outY = next[1] - y;
    const incoming = Math.hypot(inX, inY);
    const outgoing = Math.hypot(outX, outY);
    if (!incoming || !outgoing) return { x, y, dx: 0, dy: 0 };

    // Share the tangent at each waypoint, limiting it by the shorter leg.
    const scale = Math.min(incoming, outgoing) / 6;
    return {
      x,
      y,
      dx: scale * (inX / incoming + outX / outgoing),
      dy: scale * (inY / incoming + outY / outgoing),
    };
  });

  const pair = (x: number, y: number) => `${+x.toFixed(3)},${+y.toFixed(3)}`;
  return knots
    .map(({ x, y, dx, dy }, i) => {
      const end = pair(x, y);
      const previous = knots[i - 1];
      if (!previous) return `M${end}`;
      const startHandle = pair(
        previous.x + previous.dx,
        previous.y + previous.dy,
      );
      return `C${startHandle} ${pair(x - dx, y - dy)} ${end}`;
    })
    .join(' ');
}

const routeCurves = route.map(({ id, tracks }) => ({
  id,
  paths: tracks.map(curvedTrack),
}));

const pinLocations: readonly [
  label: string,
  point: GeographicPoint,
  minZoom: number,
  visits: readonly number[],
][] = [
  ['San Francisco', sanFrancisco, 1, [445, 5825]],
  ['Acajutla', [-89.84, 13.59], 4, [495]],
  ['Panama Canal', [-79.6, 8.86], 1, [710, 960]],
  ['Tenerife', [-16.25, 28.46], 1, [1033]],
  ['Marseille', [5.37, 43.3], 16, [1186]],
  ['Genoa', genoa, 16, [1249]],
  ['Rome', [12.49, 41.89], 8, [1462]],
  ['Venice', [12.33, 45.44], 16, [1669]],
  ['Paris', [2.35, 48.86], 16, [1796, 4306]],
  ['Brussels', [4.35, 50.85], 16, [1977]],
  ['London', [-0.13, 51.51], 4, [2032, 4606]],
  ['Cologne', [6.96, 50.94], 8, [2360]],
  ['Lausanne', [6.63, 46.52], 1, [2457, 2557, 3508]],
  ['Fez', [-4.98, 34.03], 4, [3168]],
  ['Granada', [-3.6, 37.18], 16, [3412]],
  ['Madrid', [-3.7, 40.42], 8, [3443]],
  ['Vienna', [16.37, 48.21], 4, [3590, 4718]],
  ['Berlin', [13.41, 52.52], 8, [3606]],
  ['Verdun', [5.38, 49.16], 16, [4209]],
  ['Bucharest', [26.1, 44.43], 4, [4747]],
  ['Istanbul', [29.02, 41.05], 8, [4761]],
  ['Athens', [23.73, 37.98], 8, [4815]],
  ['Cairo and Giza', [31.24, 30.04], 16, [4856]],
  ['Suez Canal', portSaid, 1, [4948]],
  ['Colombo', [79.85, 6.93], 2, [4998]],
  ['Chennai', [80.28, 13.08], 8, [5085]],
  ['Delhi', [77.21, 28.65], 1, [5166]],
  ['Agra', [78.01, 27.18], 16, [5226]],
  ['Kolkata', [88.36, 22.57], 4, [5420]],
  ['Yangon', [96.16, 16.87], 4, [5454]],
  ['Penang', [100.33, 5.42], 8, [5518]],
  ['Singapore', [103.82, 1.28], 2, [5529]],
  ['Hong Kong', [114.17, 22.32], 1, [5606]],
  ['Shanghai', [121.47, 31.23], 4, [5627]],
  ['Kobe', [135.2, 34.69], 8, [5671]],
  ['Yokohama', yokohama, 1, [5720]],
  ['Honolulu', honolulu, 1, [5744]],
];

const stopsByTime = new Map(
  journeyChapters.flatMap(({ dates, stops }) =>
    stops.map(
      ([seconds, place, note]) =>
        [seconds, { seconds, place, note, dates }] as const,
    ),
  ),
);
const { x, y, width, height } = journeyMapExtent;
const pins = pinLocations.map(([label, point, minZoom, times]) => {
  const [px, py] = projectJourneyPoint(point);
  return {
    label,
    minZoom,
    position: [(px - x) / width, (py - y) / height] as const,
    visits: times.map((time) => {
      const visit = stopsByTime.get(time);
      if (!visit)
        throw new Error(`Missing itinerary entry for ${label} at ${time}s`);
      return visit;
    }),
  };
});

const maxZoom = 16;
const overview = { zoom: 1, center: [0.5, 0.5] } as const;
type MapView = { zoom: number; center: readonly [number, number] };

export function GrandfathersJourneyMap() {
  const [view, setView] = useState<MapView>(overview);
  const [selected, setSelected] = useState<(typeof pins)[number] | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{
    distance: number;
    zoom: number;
    anchor: readonly [number, number];
  } | null>(null);
  const moved = useRef(false);
  const drag = useRef<{
    pointer: number;
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);

  useEffect(() => {
    const port = viewport.current;
    const stage = canvas.current;
    if (!port || !stage) return;
    port.scrollLeft = view.center[0] * stage.offsetWidth - port.clientWidth / 2;
    port.scrollTop =
      view.center[1] * stage.offsetHeight - port.clientHeight / 2;
  }, [view]);

  useEffect(() => {
    const port = viewport.current;
    const stage = canvas.current;
    if (!port || !stage) return;

    const readTouches = (event: TouchEvent) => {
      touches.current.clear();
      for (const touch of Array.from(event.touches)) {
        touches.current.set(touch.identifier, {
          x: touch.clientX,
          y: touch.clientY,
        });
      }
    };

    const startTouchGesture = (event: TouchEvent) => {
      if (event.type === 'touchstart' && touches.current.size === 0)
        moved.current = false;
      readTouches(event);
      const points = [...touches.current.entries()];
      const first = points[0];
      const second = points[1];
      pinch.current = null;
      drag.current = null;
      if (first && !second) {
        const [pointer, point] = first;
        drag.current = {
          pointer,
          ...point,
          left: port.scrollLeft,
          top: port.scrollTop,
        };
      } else if (first && second) {
        const [, a] = first;
        const [, b] = second;
        const rect = port.getBoundingClientRect();
        moved.current = true;
        pinch.current = {
          distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
          zoom: view.zoom,
          anchor: [
            (port.scrollLeft + (a.x + b.x) / 2 - rect.left) / stage.offsetWidth,
            (port.scrollTop + (a.y + b.y) / 2 - rect.top - stage.offsetTop) /
              stage.offsetHeight,
          ],
        };
      }
    };

    const panTouch = (event: TouchEvent) => {
      // Non-passive touch events keep Safari from taking over map gestures.
      event.preventDefault();
      readTouches(event);
      const [a, b] = [...touches.current.values()];
      const gesture = pinch.current;
      if (gesture && a && b) {
        const zoom = Math.max(
          1,
          Math.min(
            maxZoom,
            (gesture.zoom * Math.hypot(a.x - b.x, a.y - b.y)) /
              gesture.distance,
          ),
        );
        const rect = port.getBoundingClientRect();
        const scaledWidth = port.clientWidth * zoom;
        const scaledHeight = (scaledWidth * height) / width;
        setView({
          zoom,
          center: [
            gesture.anchor[0] +
              (port.clientWidth / 2 - ((a.x + b.x) / 2 - rect.left)) /
                scaledWidth,
            gesture.anchor[1] +
              (port.clientHeight / 2 +
                Math.max(0, (port.clientHeight - scaledHeight) / 2) -
                ((a.y + b.y) / 2 - rect.top)) /
                scaledHeight,
          ],
        });
      } else if (a && drag.current) {
        const start = drag.current;
        if (Math.hypot(start.x - a.x, start.y - a.y) > 5) moved.current = true;
        port.scrollLeft = start.left + start.x - a.x;
        port.scrollTop = start.top + start.y - a.y;
      }
    };

    port.addEventListener('touchstart', startTouchGesture);
    port.addEventListener('touchmove', panTouch, { passive: false });
    port.addEventListener('touchend', startTouchGesture);
    port.addEventListener('touchcancel', startTouchGesture);
    return () => {
      port.removeEventListener('touchstart', startTouchGesture);
      port.removeEventListener('touchmove', panTouch);
      port.removeEventListener('touchend', startTouchGesture);
      port.removeEventListener('touchcancel', startTouchGesture);
    };
  }, [view.zoom]);

  function changeZoom(zoom: number) {
    const port = viewport.current;
    const stage = canvas.current;
    if (!port || !stage) return;
    setView({
      zoom: Math.max(1, Math.min(maxZoom, zoom)),
      center: [
        (port.scrollLeft + port.clientWidth / 2) / stage.offsetWidth,
        (port.scrollTop + Math.min(port.clientHeight, stage.offsetHeight) / 2) /
          stage.offsetHeight,
      ],
    });
  }

  function findStop(label: string) {
    const pin = pins.find((candidate) => candidate.label === label);
    setSelected(pin ?? null);
    if (pin) {
      setView({ zoom: Math.max(view.zoom, pin.minZoom), center: pin.position });
    }
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      view.zoom === 1 ||
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest('button'))
    )
      return;
    moved.current = false;
    const port = event.currentTarget;
    drag.current = {
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: port.scrollLeft,
      top: port.scrollTop,
    };
    port.setPointerCapture(event.pointerId);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType === 'mouse' &&
      drag.current?.pointer === event.pointerId
    )
      drag.current = null;
  }

  function pan(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const start = drag.current;
    if (start?.pointer !== event.pointerId) return;
    if (Math.hypot(start.x - event.clientX, start.y - event.clientY) > 5)
      moved.current = true;
    event.currentTarget.scrollLeft = start.left + start.x - event.clientX;
    event.currentTarget.scrollTop = start.top + start.y - event.clientY;
  }

  return (
    <figure className="journey-map">
      <div className="journey-map-frame">
        <div className="journey-map-tools">
          <div className="journey-map-zoom" role="group" aria-label="Map zoom">
            <button
              type="button"
              className="icon-btn"
              aria-label="Zoom out"
              aria-controls="journey-map-viewport"
              disabled={view.zoom === 1}
              onClick={() => changeZoom(view.zoom / 2)}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <output aria-label="Zoom level">{+view.zoom.toFixed(1)}×</output>
            <button
              type="button"
              className="icon-btn"
              aria-label="Zoom in"
              aria-controls="journey-map-viewport"
              disabled={view.zoom === maxZoom}
              onClick={() => changeZoom(view.zoom * 2)}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn journey-map-reset"
              aria-label="Reset map"
              title="Reset map"
              aria-controls="journey-map-viewport"
              disabled={view.zoom === 1}
              onClick={() => setView(overview)}
            >
              <RotateCcw size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="journey-map-picker">
            <select
              aria-label="Find a stop"
              value={selected?.label ?? ''}
              onChange={(event) => findStop(event.currentTarget.value)}
            >
              <option value="">Choose a place…</option>
              {pins.map(({ label }) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="journey-map-picker-caret"
              size={16}
              aria-hidden="true"
            />
          </div>
        </div>
        <div
          id="journey-map-viewport"
          ref={viewport}
          className="journey-map-viewport"
          data-zoomed={view.zoom > 1 || undefined}
          role="region"
          aria-label="Scrollable world route map"
          aria-describedby="journey-map-help"
          tabIndex={0}
          onPointerDown={startDrag}
          onPointerMove={pan}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClickCapture={(event) => {
            if (moved.current) {
              event.preventDefault();
              event.stopPropagation();
              moved.current = false;
            }
          }}
        >
          <div
            ref={canvas}
            className="journey-map-canvas"
            style={{ width: `${view.zoom * 100}%` }}
          >
            <svg
              viewBox={`${x} ${y} ${width} ${height}`}
              role="img"
              aria-labelledby="journey-map-title journey-map-desc"
            >
              <title id="journey-map-title">
                The Burkett family’s route around the world
              </title>
              <desc id="journey-map-desc">
                From San Francisco via El Salvador, Panama, and the Canary
                Islands; through Europe and Morocco; across the Black Sea and
                through Egypt to South and East Asia; then home across the
                Pacific by way of Honolulu. The itinerary below lists the stops
                in film order.
              </desc>
              <use href={`${assetUrl('blog-world-land.svg')}#basemap`} />
              {routeCurves.map(({ id, paths }, index) => (
                <g key={id} className={`journey-leg-${index + 1}`}>
                  {paths.map((path) => (
                    <path
                      key={path}
                      d={path}
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                </g>
              ))}
            </svg>
            {pins
              .filter(({ minZoom }) => minZoom <= view.zoom)
              .map((pin) => (
                <button
                  key={pin.label}
                  type="button"
                  className="journey-map-pin"
                  aria-label={pin.label}
                  aria-controls="journey-map-details"
                  aria-pressed={selected === pin}
                  onClick={() => setSelected(pin)}
                  style={{
                    left: `${pin.position[0] * 100}%`,
                    top: `${pin.position[1] * 100}%`,
                  }}
                >
                  <span aria-hidden="true">{pin.label}</span>
                </button>
              ))}
          </div>
        </div>
      </div>
      <p className="journey-note" id="journey-map-help">
        Zoom in or pinch with two fingers for more stops. Drag, scroll, or swipe
        with one or two fingers to pan the zoomed map. Select a pin or choose a
        place to see its film entries.
      </p>
      <div
        id="journey-map-details"
        className="journey-map-details"
        aria-live="polite"
      >
        {selected ? (
          <>
            <h3>{selected.label}</h3>
            {selected.visits.map(({ seconds, place, note, dates }) => (
              <div className="journey-map-visit" key={seconds}>
                <p className="journey-note">{dates}</p>
                <p>{note}</p>
                <a
                  href={journeyFilmUrl(seconds)}
                  aria-label={`Watch ${place} at ${filmTimestamp(seconds)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch at {filmTimestamp(seconds)}
                </a>
              </div>
            ))}
          </>
        ) : (
          <p>
            Select a stop to read about it and jump to that moment in the film.
          </p>
        )}
      </div>
      <figcaption>
        <ol className="journey-map-key" aria-label="Route legs">
          {route.map(({ id, label }, index) => (
            <li key={id} className={`journey-leg-${index + 1}`}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ol>
        <p>
          Curves connect selected stops and approximate crossings, not exact
          tracks. The Pacific leg continues across the two edges of the map at
          the date line. Modern borders are shown for reference. Basemap made
          with Natural Earth.
        </p>
      </figcaption>
    </figure>
  );
}
