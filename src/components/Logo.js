import { SHARDS, EDGES, VIEWBOX, points } from '@/lib/shards';

export function LogoMark({ className = '', ...rest }) {
  return (
    <svg viewBox={VIEWBOX} className={`mark ${className}`} aria-hidden="true" {...rest}>
      {SHARDS.map((shard, i) => (
        <g key={i} className="mark-shard">
          {EDGES[i].map((edge, k) => (
            <polygon key={k} className="mark-edge" points={points(edge)} />
          ))}
          <polygon className="mark-face" points={points(shard)} />
        </g>
      ))}
    </svg>
  );
}
