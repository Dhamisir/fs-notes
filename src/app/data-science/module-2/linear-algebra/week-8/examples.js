export const hillKey = [[3, 3], [2, 5]];
export const inverseHillKey = [[15, 17], [20, 9]];

export const featureMap = [
  [1, 3, 2, 1],
  [4, 6, 5, 2],
  [7, 2, 1, 0],
  [3, 8, 4, 9],
];

export const poolingWindows = [
  { label: "Top left", indices: [0, 1, 4, 5] },
  { label: "Top right", indices: [2, 3, 6, 7] },
  { label: "Bottom left", indices: [8, 9, 12, 13] },
  { label: "Bottom right", indices: [10, 11, 14, 15] },
];

export const linkMatrix = [
  [0, 0, 1, 0],
  ["1/2", 0, 0, 0],
  ["1/2", 1, 0, 1],
  [0, 0, 0, 0],
];

export const imageAtRank = (label, rank) => ({
  label,
  white: 8,
  rows: Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 8 }, (_, column) => {
      if (row < 4 && column < 4) return 8;
      if (rank === 2 && row >= 4 && column >= 4) return 4;
      return 0;
    }),
  ),
});
