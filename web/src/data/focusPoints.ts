// Timeline focus anchors: names of `focus-*` empties in GLB corresponding to Resume.tsx entries.
// Camera animation frame convention:
//   Frame 0          -> Hero camera (`focus-start` or `focus-0`)
//   Frame 50*k       -> k-th timeline node (k = 1...M, corresponding to FOCUS_POINTS[k-1])
//   Last frame       -> Works section camera (`focus-works`)
export const FOCUS_POINTS = ['focus-1', 'focus-2', 'focus-3', 'focus-4'] as const

// Number of frames per timeline node in camera animation.
export const FRAMES_PER_NODE = 50
