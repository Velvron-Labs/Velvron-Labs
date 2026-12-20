import Image from 'next/image';
import { SHARDS, points } from '@/lib/shards';

// A project's screenshot, or a composition of shards in its colour when there
// is no screenshot yet.
export default function ProjectArt({ project, sizes = '100vw', priority = false }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} interface`}
        width={1600}
        height={806}
        sizes={sizes}
        preload={priority}
      />
    );
  }
  const turn = project.slug.length * 37;
  return (
    <svg viewBox="0 0 1600 806" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${project.title}, placeholder artwork`}>
      <rect width="1600" height="806" fill={project.color} />
      {SHARDS.map((shard, i) => (
        <g key={i} transform={`translate(${260 + i * 420} ${-120 + i * 90}) scale(${2.4 - i * 0.35}) rotate(${turn + i * 48} 256 257)`}>
          <polygon points={points(shard)} fill={i === 1 ? '#160d1a' : '#ffe7c4'} opacity={i === 1 ? 0.35 : 0.9 - i * 0.3} />
        </g>
      ))}
    </svg>
  );
}
