type Coordinate = readonly [longitude: number, latitude: number];
type Point3D = { x: number; y: number; z: number };
type Light = Point3D & {
  radius: number;
  opacity: number;
  phase: number;
  speed: number;
  city: boolean;
};

/* Natural Earth country geometry, public domain; simplified to the three major
 * polygons. Coordinates retain the entire northern border and both main islands.
 * Source: github.com/johan/world.geo.json/blob/master/countries/ITA.geo.json */
const ITALY: readonly (readonly Coordinate[])[] = [
  [
    [15.520376, 38.231155],
    [15.160243, 37.444046],
    [15.309898, 37.134219],
    [15.099988, 36.619987],
    [14.335229, 36.996631],
    [13.826733, 37.104531],
    [12.431004, 37.61295],
    [12.570944, 38.126381],
    [13.741156, 38.034966],
    [14.761249, 38.143874],
    [15.520376, 38.231155],
  ],
  [
    [9.210012, 41.209991],
    [9.809975, 40.500009],
    [9.669519, 39.177376],
    [9.214818, 39.240473],
    [8.806936, 38.906618],
    [8.428302, 39.171847],
    [8.388253, 40.378311],
    [8.159998, 40.950007],
    [8.709991, 40.899984],
    [9.210012, 41.209991],
  ],
  [
    [12.376485, 46.767559],
    [13.806475, 46.509306],
    [13.69811, 46.016778],
    [13.93763, 45.591016],
    [13.141606, 45.736692],
    [12.328581, 45.381778],
    [12.383875, 44.885374],
    [12.261453, 44.600482],
    [12.589237, 44.091366],
    [13.526906, 43.587727],
    [14.029821, 42.761008],
    [15.14257, 41.95514],
    [15.926191, 41.961315],
    [16.169897, 41.740295],
    [15.889346, 41.541082],
    [16.785002, 41.179606],
    [17.519169, 40.877143],
    [18.376687, 40.355625],
    [18.480247, 40.168866],
    [18.293385, 39.810774],
    [17.73838, 40.277671],
    [16.869596, 40.442235],
    [16.448743, 39.795401],
    [17.17149, 39.4247],
    [17.052841, 38.902871],
    [16.635088, 38.843572],
    [16.100961, 37.985899],
    [15.684087, 37.908849],
    [15.687963, 38.214593],
    [15.891981, 38.750942],
    [16.109332, 38.964547],
    [15.718814, 39.544072],
    [15.413613, 40.048357],
    [14.998496, 40.172949],
    [14.703268, 40.60455],
    [14.060672, 40.786348],
    [13.627985, 41.188287],
    [12.888082, 41.25309],
    [12.106683, 41.704535],
    [11.191906, 42.355425],
    [10.511948, 42.931463],
    [10.200029, 43.920007],
    [9.702488, 44.036279],
    [8.888946, 44.366336],
    [8.428561, 44.231228],
    [7.850767, 43.767148],
    [7.435185, 43.693845],
    [7.549596, 44.127901],
    [7.007562, 44.254767],
    [6.749955, 45.028518],
    [7.096652, 45.333099],
    [6.802355, 45.70858],
    [6.843593, 45.991147],
    [7.273851, 45.776948],
    [7.755992, 45.82449],
    [8.31663, 46.163642],
    [8.489952, 46.005151],
    [8.966306, 46.036932],
    [9.182882, 46.440215],
    [9.922837, 46.314899],
    [10.363378, 46.483571],
    [10.442701, 46.893546],
    [11.048556, 46.751359],
    [11.164828, 46.941579],
    [12.153088, 47.115393],
    [12.376485, 46.767559],
  ],
];

// Positions express geography only. The particles do not represent customer data.
const CITIES: readonly Coordinate[] = [
  [7.6869, 45.0703],
  [9.19, 45.4642],
  [9.67, 45.694],
  [10.2118, 45.5416],
  [11.8768, 45.4064],
  [12.3155, 45.4408],
  [13.235, 46.071],
  [8.9463, 44.4056],
  [11.3426, 44.4949],
  [11.2558, 43.7696],
  [12.388, 43.11],
  [13.5189, 43.6158],
  [12.4964, 41.9028],
  [14.2681, 40.8518],
  [14.214, 42.4618],
  [16.8719, 41.1171],
  [17.232, 40.464],
  [18.172, 40.352],
  [16.587, 38.91],
  [15.65, 38.111],
  [13.3615, 38.1157],
  [15.0873, 37.5027],
  [9.1217, 39.2238],
  [8.5555, 40.7259],
];

const TAU = Math.PI * 2;
const GEO_WIDTH = (18.480247 - 6.749955) * Math.cos((42 * Math.PI) / 180);
const GEO_HEIGHT = 47.115393 - 36.619987;
const CENTER_LONGITUDE = (18.480247 + 6.749955) / 2;
const CENTER_LATITUDE = (47.115393 + 36.619987) / 2;

function geoPoint(longitude: number, latitude: number): Point3D {
  const x = ((longitude - CENTER_LONGITUDE) * Math.cos((42 * Math.PI) / 180)) / GEO_HEIGHT;
  const y = (CENTER_LATITUDE - latitude) / GEO_HEIGHT;
  return { x, y, z: (0.25 - x * x - y * y) * 0.22 };
}

function insidePolygon(
  longitude: number,
  latitude: number,
  polygon: readonly Coordinate[],
): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (
      yi > latitude !== yj > latitude &&
      longitude < ((xj - xi) * (latitude - yi)) / (yj - yi) + xi
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function onLand(longitude: number, latitude: number): boolean {
  return ITALY.some((polygon) => insidePolygon(longitude, latitude, polygon));
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function makeLights(): Light[] {
  const random = seededRandom(2026);
  const lights: Light[] = [];
  const add = (longitude: number, latitude: number, city = false, edge = false) => {
    lights.push({
      ...geoPoint(longitude, latitude),
      radius: city ? 0.58 + random() * 0.55 : 0.35 + random() * 0.44,
      opacity: edge ? 0.48 + random() * 0.4 : city ? 0.5 + random() * 0.5 : 0.24 + random() * 0.5,
      phase: random() * TAU,
      speed: 0.35 + random() * 0.6,
      city,
    });
  };

  // A nonuniform, jittered distribution keeps this a field of lights rather than
  // a dot-matrix silhouette. Coastal samples preserve the recognizable outline.
  for (let latitude = 36.62; latitude <= 47.12; latitude += 0.105) {
    for (let longitude = 6.75; longitude <= 18.49; longitude += 0.14) {
      const lon = longitude + (random() - 0.5) * 0.11;
      const lat = latitude + (random() - 0.5) * 0.08;
      if (onLand(lon, lat) && random() > 0.19) add(lon, lat);
    }
  }

  ITALY.forEach((polygon) => {
    for (let index = 1; index < polygon.length; index += 1) {
      const start = polygon[index - 1];
      const end = polygon[index];
      const distance = Math.hypot((end[0] - start[0]) * 0.74, end[1] - start[1]);
      const segments = Math.ceil(distance / 0.055);
      for (let part = 0; part < segments; part += 1) {
        const progress = part / segments;
        add(
          start[0] + (end[0] - start[0]) * progress,
          start[1] + (end[1] - start[1]) * progress,
          false,
          true,
        );
      }
    }
  });

  CITIES.forEach(([longitude, latitude], index) => {
    const count = index < 3 || index === 12 || index === 13 ? 55 : 29;
    for (let n = 0; n < count; n += 1) {
      const angle = random() * TAU;
      const distance = Math.pow(random(), 1.65) * 0.28;
      const lon = longitude + Math.cos(angle) * distance;
      const lat = latitude + Math.sin(angle) * distance * 0.74;
      if (onLand(lon, lat)) add(lon, lat, true);
    }
  });
  return lights;
}

/** Atmospheric geographic illustration. No pinning, scroll capture or runtime requests. */
export function initItalyLights(): () => void {
  const disposers: (() => void)[] = [];

  document.querySelectorAll<HTMLCanvasElement>('.italy-lights-canvas').forEach((canvas) => {
    if (canvas.dataset.italyLightsReady) return;
    const context = canvas.getContext('2d', { alpha: true });
    if (!context) return;
    canvas.dataset.italyLightsReady = 'true';

    const section = canvas.closest<HTMLElement>('.italy-impact');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lights = makeLights();
    const outline = ITALY.map((polygon) =>
      polygon.map(([longitude, latitude]) => geoPoint(longitude, latitude)),
    );
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let inView = false;
    let disposed = false;
    let enteredAt = 0;
    let reveal = 1;

    const project = (point: Point3D, time: number): [number, number, number] => {
      // The shallow yaw has the depth of a moving globe but never turns the boot
      // away, crops the Alps, or rotates the country out of its upright position.
      const yaw = reducedMotion.matches ? -0.035 : Math.sin(time * 0.12) * 0.11 - 0.035;
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      const x = point.x * cos + point.z * sin;
      const z = -point.x * sin + point.z * cos;
      const perspective = 1 + z * 0.14;
      const scale = Math.min(height * 0.88, width / (GEO_WIDTH / GEO_HEIGHT + 0.18));
      return [
        width * 0.5 + x * scale * perspective,
        height * 0.5 + point.y * scale * perspective,
        perspective,
      ];
    };

    const draw = (time: number) => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      const unit = Math.min(width / 480, 1.13);
      const opacity = reducedMotion.matches ? 1 : reveal;

      // Atmospheric light is kept under the geometry, never over the metric copy.
      const atmosphere = context.createRadialGradient(
        width * 0.53,
        height * 0.46,
        0,
        width * 0.53,
        height * 0.46,
        width * 0.53,
      );
      atmosphere.addColorStop(0, `rgba(93, 92, 178, ${0.13 * opacity})`);
      atmosphere.addColorStop(0.55, `rgba(72, 76, 148, ${0.07 * opacity})`);
      atmosphere.addColorStop(1, 'rgba(42, 44, 80, 0)');
      context.fillStyle = atmosphere;
      context.fillRect(0, 0, width, height);

      outline.forEach((polygon) => {
        context.beginPath();
        polygon.forEach((point, index) => {
          const [x, y] = project(point, time);
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.closePath();
        context.fillStyle = `rgba(102, 111, 172, ${0.035 * opacity})`;
        context.fill();
        context.strokeStyle = `rgba(170, 183, 230, ${0.13 * opacity})`;
        context.lineWidth = 0.6;
        context.stroke();
      });

      // Three discontinuous orbital arcs frame the country without drawing a
      // competing globe. Tiny travelling lights make the perimeter feel alive.
      const orbitScale = Math.min(width * 0.47, height * 0.43);
      for (let orbit = 0; orbit < 2; orbit += 1) {
        context.save();
        context.translate(width * 0.5, height * 0.5);
        context.rotate(orbit === 0 ? -0.39 : 0.27);
        context.scale(1, 0.79 + orbit * 0.05);
        const offset = orbit === 0 ? 0.35 : 3.8;
        context.beginPath();
        context.ellipse(0, 0, orbitScale, orbitScale * 1.05, 0, offset, offset + 1.4);
        context.strokeStyle = `rgba(144, 160, 222, ${0.13 * opacity})`;
        context.lineWidth = 0.7;
        context.stroke();
        for (let n = 0; n < 34; n += 1) {
          const angle = offset + ((time * 0.06 + n / 120) % 1.4);
          const trailOpacity = (1 - n / 34) * 0.52 * opacity;
          context.fillStyle = `rgba(204, 213, 255, ${trailOpacity})`;
          context.beginPath();
          context.arc(
            Math.cos(angle) * orbitScale,
            Math.sin(angle) * orbitScale * 1.05,
            (1 - n / 48) * 0.9 * unit,
            0,
            TAU,
          );
          context.fill();
        }
        context.restore();
      }

      lights.forEach((light) => {
        const [x, y, perspective] = project(light, time);
        const wave = reducedMotion.matches
          ? 0.8
          : 0.7 + Math.sin(time * light.speed + light.phase) * 0.3;
        const sweep = reducedMotion.matches
          ? 1
          : Math.min(1, Math.max(0, (reveal * 1.7 - (light.y + 0.5)) * 2.4));
        const alpha = light.opacity * wave * sweep;
        const radius = light.radius * unit * perspective;
        context.fillStyle = light.city
          ? `rgba(234, 237, 255, ${alpha})`
          : `rgba(176, 191, 238, ${alpha})`;
        context.beginPath();
        context.arc(x, y, radius, 0, TAU);
        context.fill();
      });

      CITIES.forEach(([longitude, latitude], index) => {
        const [x, y] = project(geoPoint(longitude, latitude), time);
        const pulse = reducedMotion.matches
          ? 0.75
          : 0.65 + Math.sin(time * 0.7 + index * 1.9) * 0.22;
        const radius = (index === 1 || index === 12 ? 13 : 8) * unit;
        const glow = context.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, `rgba(231, 234, 255, ${0.28 * pulse * opacity})`);
        glow.addColorStop(0.2, `rgba(173, 186, 248, ${0.12 * pulse * opacity})`);
        glow.addColorStop(1, 'rgba(131, 147, 220, 0)');
        context.fillStyle = glow;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      });
      context.globalAlpha = 1;
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    };
    const tick = (timestamp: number) => {
      if (disposed || !canvas.isConnected || !inView || document.hidden || reducedMotion.matches) {
        stop();
        return;
      }
      frame = window.requestAnimationFrame(tick);
      if (lastFrame && timestamp - lastFrame < 32) return;
      const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
      lastFrame = timestamp;
      elapsed += delta;
      if (enteredAt) {
        const progress = Math.min((timestamp - enteredAt) / 1600, 1);
        reveal = 1 - Math.pow(1 - progress, 3);
      }
      draw(elapsed);
    };
    const sync = () => {
      stop();
      if (disposed) return;
      if (reducedMotion.matches) {
        reveal = 1;
        draw(0);
      } else if (inView && !document.hidden) {
        frame = window.requestAnimationFrame(tick);
      }
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(elapsed);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          section?.classList.add('italy-impact-visible');
          if (!enteredAt && !reducedMotion.matches) {
            enteredAt = performance.now();
            reveal = 0.18;
          }
        }
        sync();
      },
      { rootMargin: '60px 0px', threshold: 0.08 },
    );
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    resize();

    const dispose = () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
      delete canvas.dataset.italyLightsReady;
    };
    disposers.push(dispose);
  });

  return () => disposers.forEach((dispose) => dispose());
}
