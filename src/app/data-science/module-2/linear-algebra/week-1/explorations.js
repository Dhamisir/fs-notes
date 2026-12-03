const arrow = (label, to, from) => ({ label, to, from });

export const explorations = {
  "vector-basics": {
    prompt: "Two cars travel at the same speed. Switch between them and watch what changes.",
    options: [
      {
        label: "Driving east",
        vectors: [arrow("Velocity", [3, 0])],
        result: "Speed = 3 km/h\nVelocity = (3, 0) km/h",
        explanation: "Speed gives the size. The arrow also gives direction. The first coordinate is east and the second is north.",
      },
      {
        label: "Driving north",
        vectors: [arrow("Velocity", [0, 3])],
        result: "Speed = 3 km/h\nVelocity = (0, 3) km/h",
        explanation: "The speed stays 3 km/h, but the arrow turns north, so the velocity changes.",
      },
    ],
  },
  "vector-notation": {
    prompt: "Treat the positions as labels. What happens if two entries trade places?",
    options: [
      {
        label: "Original order",
        result: "(25, 70, 180) ∈ ℝ³",
        matrices: [{ label: "Age · weight · height", rows: [[25, 70, 180]], active: [0, 1] }],
        explanation: "Three numbers give a vector in ℝ³. In order, they describe 25 years, 70 kg, and 180 cm.",
      },
      {
        label: "Swap the first two",
        result: "(70, 25, 180) ∈ ℝ³",
        matrices: [{ label: "Age · weight · height", rows: [[70, 25, 180]], active: [0, 1] }],
        explanation: "The positions still mean age, weight, and height. The record now says 70 years and 25 kg, even though the dimension is still 3.",
      },
    ],
  },
  magnitude: {
    prompt: "Flip the vertical component and see what happens to the arrow’s length.",
    options: [
      {
        label: "Above the x-axis",
        vectors: [arrow("v", [3, 4])],
        result: "‖v‖ = √(3² + 4²) = √25 = 5",
        explanation: "The horizontal and vertical moves form the two sides of a right triangle. The arrow is the diagonal.",
      },
      {
        label: "Below the x-axis",
        vectors: [arrow("v", [3, -4])],
        result: "‖v‖ = √(3² + (−4)²) = √25 = 5",
        explanation: "The arrow points down instead of up. Squaring −4 still gives 16, so the length stays 5.",
      },
    ],
  },
  "magnitude-and-normalization": {
    extent: 5,
    prompt: "Compare the same arrow before and after normalization. Both views use the same scale.",
    options: [
      {
        label: "Original vector",
        vectors: [arrow("v", [3, 4])],
        result: "v = (3, 4)   Length = 5",
        explanation: "Square the coordinates, add them, and take the square root: √(9 + 16) = 5.",
      },
      {
        label: "Make it length 1",
        vectors: [arrow("Unit vector", [0.6, 0.8])],
        result: "(3 ÷ 5, 4 ÷ 5) = (0.6, 0.8)",
        explanation: "Dividing both coordinates by the same positive number keeps the direction. The new length is √(0.36 + 0.64) = 1.",
      },
    ],
  },
  "vector-arithmetic": {
    prompt: "Follow the arrows tip to tail. Compare adding v with adding its reverse, −v.",
    options: [
      {
        label: "Add v",
        vectors: [arrow("u", [2, 1]), arrow("v", [3, 3], [2, 1]), arrow("Sum", [3, 3])],
        result: "(2, 1) + (1, 2) = (3, 3)",
        explanation: "Start with u, then travel 1 right and 2 up from its tip. The green arrow goes straight to the same endpoint.",
      },
      {
        label: "Subtract v",
        vectors: [arrow("u", [2, 1]), arrow("−v", [1, -1], [2, 1]), arrow("Difference", [1, -1])],
        result: "(2, 1) − (1, 2) = (1, −1)",
        explanation: "Start with u, then travel 1 left and 2 down. Subtracting v means adding its reverse.",
      },
    ],
  },
  "scalar-multiplication": {
    prompt: "Change the multiplier and watch the same vector stretch, flip, or collapse.",
    options: [
      {
        label: "Multiply by 2",
        vectors: [arrow("2v", [4, 2])],
        result: "2(2, 1) = (4, 2)",
        explanation: "Both coordinates double. The arrow is twice as long and points the same way.",
      },
      {
        label: "Multiply by −1",
        vectors: [arrow("−v", [-2, -1])],
        result: "−1(2, 1) = (−2, −1)",
        explanation: "Both signs reverse. The length stays the same, but the arrow points the opposite way.",
      },
      {
        label: "Multiply by 0",
        vectors: [arrow("0v", [0, 0])],
        result: "0(2, 1) = (0, 0)",
        explanation: "Both coordinates become zero, so the arrow collapses to the origin.",
      },
    ],
  },
  "dot-product": {
    prompt: "Keep the blue vector fixed and turn the purple one. Watch the sign of the dot product.",
    options: [
      {
        label: "Acute angle",
        vectors: [arrow("u", [2, 0]), arrow("v", [2, 2])],
        result: "2 × 2 + 0 × 2 = 4",
        explanation: "The positive dot product goes with an acute angle. Both arrows have a component pointing to the right.",
      },
      {
        label: "Right angle",
        vectors: [arrow("u", [2, 0]), arrow("v", [0, 2])],
        result: "2 × 0 + 0 × 2 = 0",
        explanation: "The arrows meet at 90°. Neither matching pair contributes a nonzero product.",
      },
      {
        label: "Obtuse angle",
        vectors: [arrow("u", [2, 0]), arrow("v", [-2, 2])],
        result: "2 × (−2) + 0 × 2 = −4",
        explanation: "The purple vector now points partly left. The negative product goes with an obtuse angle.",
      },
    ],
  },
  "cosine-similarity": {
    prompt: "Keep the blue arrow fixed. Compare directions even when the two arrows have different lengths.",
    options: [
      {
        label: "Same direction",
        vectors: [arrow("v", [3, 0]), arrow("u", [2, 0])],
        result: "cos θ = 6 ÷ (2 × 3) = 1",
        explanation: "The two arrows lie on top of one another. Dividing by both lengths removes the effect of their different sizes.",
      },
      {
        label: "Perpendicular",
        vectors: [arrow("u", [2, 0]), arrow("v", [0, 3])],
        result: "cos θ = 0 ÷ (2 × 3) = 0",
        explanation: "The arrows make a right angle, so the dot product and cosine similarity are both zero.",
      },
      {
        label: "Opposite directions",
        vectors: [arrow("u", [2, 0]), arrow("v", [-3, 0])],
        result: "cos θ = −6 ÷ (2 × 3) = −1",
        explanation: "The vectors point in opposite directions, giving the smallest possible cosine similarity.",
      },
    ],
  },
  orthogonality: {
    prompt: "Two slanted arrows can still meet at a right angle. Use the dot product to tell.",
    options: [
      {
        label: "Perpendicular pair",
        vectors: [arrow("u", [2, 1]), arrow("v", [-1, 2])],
        result: "2 × (−1) + 1 × 2 = 0",
        explanation: "The two contributions cancel. Both vectors are nonzero, so the zero dot product confirms a right angle.",
      },
      {
        label: "Change one coordinate",
        vectors: [arrow("u", [2, 1]), arrow("v", [0, 2])],
        result: "2 × 0 + 1 × 2 = 2",
        explanation: "The products no longer cancel. The angle is acute, so this pair is not orthogonal.",
      },
    ],
  },
  projection: {
    prompt: "See the same arrow cast a different shadow as you change the direction it is projected onto.",
    options: [
      {
        label: "Project onto the x-axis",
        vectors: [arrow("u", [3, 2]), arrow("Projection", [3, 0]), arrow("Leftover", [3, 2], [3, 0])],
        result: "[(3 × 1 + 2 × 0) ÷ 1](1, 0) = (3, 0)",
        explanation: "The projection keeps the horizontal part. The leftover is vertical, perpendicular to the x-axis.",
      },
      {
        label: "Project onto the diagonal",
        vectors: [arrow("u", [3, 2]), arrow("Projection", [2.5, 2.5]), arrow("Leftover", [3, 2], [2.5, 2.5])],
        result: "[(3 × 1 + 2 × 1) ÷ 2](1, 1) = (2.5, 2.5)",
        explanation: "The projection now lies on the diagonal. The short arrow from its tip to u is perpendicular to that diagonal.",
      },
    ],
  },
  "cross-product": {
    prompt: "Look down at the xy-plane and switch the order of the two 3D vectors.",
    options: [
      {
        label: "u × v",
        vectors: [arrow("u", [2, 0]), arrow("v", [0, 3])],
        result: "u × v = (0, 0, 6)\nArea = 2 × 3 = 6",
        explanation: "The right-hand rule points the result out of the plane, along the positive z-axis. Its length gives the area formed by the two input arrows.",
      },
      {
        label: "v × u",
        vectors: [arrow("v", [0, 3]), arrow("u", [2, 0])],
        result: "v × u = (0, 0, −6)\nArea = 6",
        explanation: "Reversing the order points the result into the plane. The direction flips, but its length and the area stay the same.",
      },
    ],
  },
  "linear-combinations": {
    prompt: "Move along the x- and y-directions. The weights control how far each move goes.",
    options: [
      {
        label: "2u + 3v",
        vectors: [arrow("2u", [2, 0]), arrow("3v", [2, 3], [2, 0]), arrow("Result", [2, 3])],
        result: "2(1, 0) + 3(0, 1) = (2, 3)",
        explanation: "Move two units right along u, then three units up along v.",
      },
      {
        label: "−u + 2v",
        vectors: [arrow("−u", [-1, 0]), arrow("2v", [-1, 2], [-1, 0]), arrow("Result", [-1, 2])],
        result: "−1(1, 0) + 2(0, 1) = (−1, 2)",
        explanation: "The negative weight sends the first move one unit left. The second move goes two units up.",
      },
    ],
  },
  "linear-combinations-and-span": {
    prompt: "Try to reach (2, 3) using a parallel pair and a nonparallel pair.",
    extent: 5,
    options: [
      {
        label: "Parallel vectors",
        vectors: [arrow("v", [2, 4]), arrow("u", [1, 2])],
        result: "a(1, 2) + b(2, 4) = (a + 2b, 2(a + 2b))",
        explanation: "Every reachable point stays on y = 2x. If x = 2, then y must be 4, so this pair cannot reach (2, 3).",
      },
      {
        label: "Nonparallel vectors",
        vectors: [arrow("u", [1, 0]), arrow("v", [0, 1]), arrow("Target", [2, 3])],
        result: "2(1, 0) + 3(0, 1) = (2, 3)",
        explanation: "These two directions let you choose x and y independently, so their span is the whole plane.",
      },
    ],
  },
  "compare-products": {
    prompt: "Use the same pair of 3D vectors and switch what you want to find out.",
    options: [
      {
        label: "Check the angle",
        vectors: [arrow("u", [1, 0]), arrow("v", [0, 1])],
        result: "u · v = 1 × 0 + 0 × 1 + 0 × 0 = 0",
        explanation: "The dot product returns one number. Zero tells you that the two nonzero vectors are perpendicular.",
      },
      {
        label: "Find a perpendicular direction",
        vectors: [arrow("u", [1, 0]), arrow("v", [0, 1])],
        result: "u × v = (0, 0, 1)",
        explanation: "The cross product returns a vector. Its positive z-component points out of the xy-plane, perpendicular to both arrows.",
      },
    ],
  },
};
