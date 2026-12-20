// The logo, traced from Logo.png (512 x 512). The SVG mark, the loader and the
// 3D engine all read from here, so they always line up.
export const SHARDS = [
  [[121, 143], [193, 143], [247, 236], [214, 299]],
  [[320, 143], [391, 143], [317, 267], [286, 205]],
  [[276, 222], [308, 285], [256, 372], [224, 317]],
];

// The plum edges behind each shard.
export const EDGES = [
  [[[201, 157], [212, 157], [251, 228], [247, 236]]],
  [[[314, 153], [306, 153], [283, 196], [286, 205]]],
  [
    [[224, 317], [221, 326], [238, 355], [246, 355]],
    [[308, 285], [312, 293], [271, 364], [265, 357]],
  ],
];

export const VIEWBOX = '121 143 270 229';
export const CENTER = [256, 257.5];
export const HEIGHT = 229;
export const points = (poly) => poly.map((p) => p.join(',')).join(' ');
