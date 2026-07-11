const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFEBE4" />
      <stop offset="50%" stop-color="#E4DCD1" />
      <stop offset="100%" stop-color="#EFEBE4" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)" />
</svg>`;

const toBase64 = (str: string) =>
  typeof window === "undefined"
    ? Buffer.from(str).toString("base64")
    : window.btoa(str);

export function blurDataURL(w = 20, h = 14): string {
  return `data:image/svg+xml;base64,${toBase64(shimmer(w, h))}`;
}
