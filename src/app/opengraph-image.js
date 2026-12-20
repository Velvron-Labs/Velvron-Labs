import { ImageResponse } from 'next/og';
import { SHARDS, EDGES, VIEWBOX, points } from '@/lib/shards';

export const alt = 'The Velvron Labs logo: three cream shards forming a V';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const shapes = [
    ...EDGES.flat().map((p) => `<polygon points="${points(p)}" fill="#7d5788"/>`),
    ...SHARDS.map((p) => `<polygon points="${points(p)}" fill="#ffe7c4"/>`),
  ].join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="448" height="380">${shapes}</svg>`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#070509' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={448} height={380} src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
      </div>
    ),
    size
  );
}
