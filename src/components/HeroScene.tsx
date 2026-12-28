import {useEffect, useRef} from 'react';
import {HERO_SCENE} from '../data/assets';

const VERTEX = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Coordinates are fractions of the photo, measured from its top left corner.
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D picture;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
    mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float layers(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 9.0) * 0.3 + noise(p * 4.3 + 21.0) * 0.15;
}

void main() {
  vec3 still = texture2D(picture, uv).rgb;

  // The lake is the only turquoise area below the ridge.
  float lake = smoothstep(0.56, 0.60, uv.y) * smoothstep(0.10, 0.20, still.g - still.r);
  float near = clamp((uv.y - 0.57) / 0.43, 0.0, 1.0);

  // Waves get larger towards the viewer.
  vec2 scale = vec2(150.0, 430.0) / (0.5 + near * 1.1);
  vec2 water = uv * scale;
  float a = noise(water + vec2(time * 0.55, time * 0.9));
  float b = noise(water * 1.7 + vec2(-time * 0.7, time * 0.6));
  float ripple = a + b - 1.0;

  vec2 p = uv;
  p += lake * ripple * vec2(0.0012, 0.0018) * (0.4 + near);

  // Clouds drift above the highest peak.
  float clouds = 1.0 - smoothstep(0.03, 0.115, uv.y);
  p.x += clouds * sin(time * 0.05) * 0.03;
  p += clouds * (layers(uv * 7.0 + time * 0.05) - 0.5) * 0.02;

  vec3 color = texture2D(picture, clamp(p, 0.001, 0.999)).rgb;

  // Cloud shadows travel across the slopes and the water.
  float shadow = smoothstep(0.46, 0.68, layers(uv * vec2(3.2, 4.2) + vec2(-time * 0.045, time * 0.012)));
  color *= 1.0 - shadow * 0.24 * smoothstep(0.14, 0.34, uv.y);

  // Light on the waves.
  color += lake * ripple * 0.055;
  // Glints gather in slowly moving patches of sunlight.
  float sunlit = smoothstep(0.45, 0.75, layers(uv * vec2(5.0, 9.0) + vec2(time * 0.05, 3.0)));
  float glint = smoothstep(0.62, 0.95, a * b * 1.6) * (0.15 + sunlit) * (1.0 - shadow * 0.8);
  color += lake * glint * vec3(0.34, 0.38, 0.36);

  gl_FragColor = vec4(color, 1.0);
}`;

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Hero photo with moving water, clouds and cloud shadows. Without WebGL it stays a plain photo. */
export function HeroScene({alt}: {alt: string}) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let visibility: IntersectionObserver | undefined;

    const start = () => {
      const gl = canvas.getContext('webgl', {alpha: false});
      const program = gl && createProgram(gl);
      if (!gl || !program) return;

      const shrink = Math.min(1, 1600 / image.naturalWidth);
      canvas.width = Math.round(image.naturalWidth * shrink);
      canvas.height = Math.round(image.naturalHeight * shrink);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);

      const time = gl.getUniformLocation(program, 'time');
      const began = performance.now();
      const draw = (now: number) => {
        gl.uniform1f(time, (now - began) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.style.opacity = '1';
        frame = requestAnimationFrame(draw);
      };
      visibility = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(draw);
      });
      visibility.observe(canvas);
    };

    const hideCanvas = () => {
      cancelAnimationFrame(frame);
      visibility?.disconnect();
      canvas.style.opacity = '0';
    };

    if (image.complete && image.naturalWidth) start();
    else image.addEventListener('load', start, {once: true});
    canvas.addEventListener('webglcontextlost', hideCanvas);

    return () => {
      image.removeEventListener('load', start);
      canvas.removeEventListener('webglcontextlost', hideCanvas);
      cancelAnimationFrame(frame);
      visibility?.disconnect();
    };
  }, []);

  const layer = 'absolute inset-0 w-full h-full object-cover object-[28%_50%] sm:object-center';

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 asyl-hero-zoom">
        <img ref={imageRef} src={HERO_SCENE} alt={alt} className={layer} />
        <canvas ref={canvasRef} className={`${layer} opacity-0`} aria-hidden="true" />
      </div>
    </div>
  );
}
