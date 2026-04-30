const PALETTE = [
  '#15140f', // ink
  '#8d2a2a', // oxblood
  '#b35422', // terracotta
  '#1e5e3a', // emerald
  '#2c3e6b', // indigo
  '#6b6a2a', // olive
  '#6e3552', // plum
];

export function colorForCategory(category, allCategories) {
  const idx = allCategories.indexOf(category);
  return PALETTE[(idx >= 0 ? idx : 0) % PALETTE.length];
}
