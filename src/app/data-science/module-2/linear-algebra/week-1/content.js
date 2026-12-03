export const weekPath = "/data-science/module-2/linear-algebra/week-1";

export const topics = [
  {
    id: "vector-basics",
    title: "Vectors and scalars",
    theory: [
      "A scalar is a single number. A vector is an ordered list of numbers called components. A geometric vector can describe both magnitude and direction.",
      "For example, speed is a scalar. Velocity is a vector because it includes the direction of motion as well as the speed.",
    ],
    example: "A car travelling at 50 km/h has a speed of 50 km/h. If it is travelling east, its velocity can be written as (50, 0) using east and north as the axes.",
    question: "Classify a temperature of 25 °C and a velocity of 50 km/h east as scalars or vectors. Explain why.",
    answer: "Temperature is a scalar because it is one number. Velocity is a vector because its magnitude is 50 km/h and its direction is east.",
  },
  {
    id: "vector-notation",
    title: "Vector notation and dimensions",
    theory: [
      "A vector in ℝⁿ has n real components. A vector with two components belongs to ℝ², and one with three belongs to ℝ³.",
      "Each position has a meaning. In data science, a feature vector stores measurements in a fixed order so the same position describes the same feature for every record.",
    ],
    example: "The feature vector (25, 70, 180) can represent age in years, weight in kilograms, and height in centimetres. It belongs to ℝ³. Swapping the first two positions changes the record it describes.",
    question: "What is the dimension of (3, 8, 1, 9)? Explain why swapping 3 and 8 matters.",
    answer: "It belongs to ℝ⁴ because it has four components. Swapping 3 and 8 changes the first and second components, so it produces a different vector.",
  },
  {
    id: "magnitude",
    title: "Vector magnitude",
    theory: [
      "Magnitude is the length of a vector. Square its components, add the squares, and take the square root.",
      "A negative component contributes a positive square. The zero vector is the only vector with magnitude zero.",
    ],
    formula: "‖v‖ = √(v₁² + ⋯ + vₙ²)",
    example: "For v = (3, −4), the magnitude is √(9 + 16) = 5.",
    question: "Find the magnitude of (2, −3, 6).",
    answer: "The magnitude is √(4 + 9 + 36) = 7.",
  },
  {
    id: "magnitude-and-normalization",
    title: "Unit vectors and normalization",
    theory: [
      "A unit vector has length 1. To normalize a nonzero vector, calculate its magnitude and divide every component by that same value. The length changes to 1 and the direction stays the same.",
      "The zero vector has no direction and cannot be normalized because its magnitude is zero.",
    ],
    formula: "Unit vector = v / ‖v‖, for v ≠ 0",
    example: "For v = (3, 4), the magnitude is 5. Dividing each component by 5 gives (3/5, 4/5), whose length is √(9/25 + 16/25) = 1.",
    question: "Find the unit vector in the direction of (2, 2, 1).",
    answer: "The magnitude is √(4 + 4 + 1) = 3. Divide each component by 3 to get (2/3, 2/3, 1/3).",
  },
  {
    id: "vector-arithmetic",
    title: "Vector addition and subtraction",
    theory: [
      "Add or subtract matching components of vectors with the same dimension. Adding the zero vector leaves each component unchanged.",
      "Keep track of signs in subtraction. Subtracting a negative component adds its absolute value.",
    ],
    example: "For u = (3, −2) and v = (1, 4), u + v = (4, 2) and u − v = (2, −6).",
    question: "For u = (4, −1) and v = (−2, 3), calculate u + v and u − v.",
    answer: "u + v = (2, 2) and u − v = (6, −4).",
  },
  {
    id: "scalar-multiplication",
    title: "Scalar multiplication",
    theory: [
      "Multiply each component by the same scalar. For a nonzero vector, a positive scalar keeps its direction and a negative scalar reverses it. Multiplying by zero gives the zero vector.",
      "The absolute value of the scalar tells you how much the vector’s length changes.",
    ],
    example: "If u = (3, −2), then −2u = (−6, 4). The vector points in the opposite direction and is twice as long.",
    question: "For v = (8, −4), find −v/2 and describe how its direction and length compare with v.",
    answer: "The result is (−4, 2). It points in the opposite direction and has half the length.",
  },
  {
    id: "dot-product",
    title: "Dot product and angles",
    theory: [
      "Multiply matching components and add the results. The dot product is a scalar. For two nonzero vectors, a positive result means an acute angle, zero means a right angle, and a negative result means an obtuse angle.",
      "The component formula is useful when you know the coordinates. The angle formula is useful when you know the lengths and the angle.",
    ],
    formula: "u · v = u₁v₁ + ⋯ + uₙvₙ = ‖u‖ ‖v‖ cos θ",
    example: "For u = (2, 1) and v = (1, −2), u · v = 2 − 2 = 0. The vectors are perpendicular.",
    question: "Calculate (3, 1) · (−2, 4). Is the angle acute, right, or obtuse?",
    answer: "The dot product is −6 + 4 = −2. The angle is obtuse.",
  },
  {
    id: "cosine-similarity",
    title: "Cosine similarity",
    theory: [
      "Cosine similarity compares the directions of two nonzero vectors. Divide the dot product by the product of their lengths. The result is 1 for the same direction, 0 for perpendicular directions, and −1 for opposite directions.",
      "It is undefined if either vector has length zero. One application is comparing document or recommendation feature vectors by direction.",
    ],
    formula: "cos θ = (u · v) / (‖u‖ ‖v‖)",
    example: "For (1, 1) and (2, 2), the dot product is 4 and the lengths multiply to √2 × 2√2 = 4, so cosine similarity is 1.",
    question: "Find the cosine similarity between (1, 0) and (1, 1).",
    answer: "The dot product is 1. The lengths are 1 and √2, so the cosine similarity is 1/√2.",
  },
  {
    id: "orthogonality",
    title: "Orthogonality",
    theory: [
      "Two nonzero vectors are orthogonal when they meet at a right angle. Their dot product is zero because cos 90° is zero.",
      "To check a pair from coordinates, multiply matching components and add. A zero result confirms orthogonality without finding the angle.",
    ],
    example: "The dot product of (2, 3) and (3, −2) is 6 − 6 = 0, so they are perpendicular.",
    question: "Are (1, 2, 3) and (2, −1, 0) orthogonal? Show your calculation.",
    answer: "Yes. The dot product is 2 − 2 + 0 = 0 and both vectors are nonzero.",
  },
  {
    id: "projection",
    title: "Vector projection",
    theory: [
      "Projecting u onto a nonzero v gives the part of u in the direction of v. Think of the result as the shadow of u along v. The difference between u and its projection is perpendicular to v.",
      "In least-squares regression, fitted values can be understood as projecting the observations onto the space generated by the predictors.",
    ],
    formula: "Projection of u onto v = [(u · v) / (v · v)]v",
    example: "Project (3, 2) onto (1, 1). The dot products are 5 and 2, so the projection is (5/2, 5/2).",
    question: "Project (5, 3) onto (2, 0).",
    answer: "The multiplier is 10/4, so the projection is (10/4)(2, 0) = (5, 0).",
  },
  {
    id: "cross-product",
    title: "Cross product, geometry, and applications",
    theory: [
      "The cross product of two 3D vectors is a vector perpendicular to both inputs when it is nonzero. Curl your right-hand fingers from u toward v. Your thumb points in the direction of u × v.",
      "Its magnitude is the area of the parallelogram formed by the two inputs. Reversing their order reverses the result. Parallel vectors, including two copies of the same vector, have a zero cross product.",
      "Applications in the thread include finding surface normals in computer graphics, determining a robot gripper’s orientation, and reasoning about heading and tilt in navigation. The thread also connects orthogonality to PCA and feature analysis.",
    ],
    formula: "u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁); ‖u × v‖ = ‖u‖ ‖v‖ sin θ",
    example: "For u = (2, 0, 0) and v = (0, 3, 0), u × v = (0, 0, 6). The parallelogram area is 6 square units.",
    question: "Find (1, 2, 0) × (0, 0, 3). What happens if you reverse the order?",
    answer: "The cross product is (6, −3, 0). Reversing the order gives (−6, 3, 0).",
  },
  {
    id: "linear-combinations",
    title: "Linear combinations",
    theory: [
      "A linear combination multiplies each vector by a weight and then adds the results. Changing a weight changes how much that vector contributes.",
      "The thread uses weighted combinations to describe RGB colors, investment portfolios, neural-network inputs, and word embeddings.",
    ],
    formula: "Linear combination of u and v = au + bv, where a and b are scalars.",
    example: "With u = (1, 2) and v = (3, 1), 2u + 3v = (2, 4) + (9, 3) = (11, 7).",
    question: "For u = (3, 1) and v = (1, 3), calculate 2u − 2v.",
    answer: "2u − 2v = (6, 2) − (2, 6) = (4, −4).",
  },
  {
    id: "linear-combinations-and-span",
    title: "Span",
    theory: [
      "The span is the set of all vectors you can produce by varying the weights in a linear combination.",
      "Two nonparallel vectors in ℝ² span the plane. Two parallel vectors with at least one nonzero vector span a line through the origin.",
    ],
    example: "(1, 2) and (2, 4) span the line y = 2x because one is twice the other. Choosing different weights can move you along that line.",
    question: "Can (1, 2) and (2, 4) generate (3, 1) by a linear combination? Explain.",
    answer: "No. Every combination has a second component twice its first component. The vector (3, 1) does not lie on y = 2x.",
  },
  {
    id: "compare-products",
    title: "Dot product versus cross product",
    comparison: [
      ["Result", "Scalar", "3D vector"],
      ["Geometry", "Alignment through the cosine of the angle", "Perpendicular direction and parallelogram area"],
      ["Uses", "Angles, similarity, and projection", "Surface normals and orientation"],
    ],
    example: "For (1, 0, 0) and (0, 1, 0), the dot product is 0 and the cross product is (0, 0, 1).",
    question: "Which operation checks perpendicularity, and which one gives a perpendicular direction for two nonparallel 3D vectors?",
    answer: "Use the dot product to check perpendicularity. The cross product gives a perpendicular direction.",
  },
];

export const theoryTest = [
  {
    marks: 4,
    question: "Explain why component order matters. Then find the magnitude and unit vector of v = (2, −3, 6).",
    answer: "Positions identify the components. The magnitude is √(4 + 9 + 36) = 7, so the unit vector is (2/7, −3/7, 6/7).",
  },
  {
    marks: 4,
    question: "For u = (3, −1) and v = (−2, 4), calculate u − v and 2u + 3v. Does the span of u and v form a line or the full plane? Explain.",
    answer: "u − v = (5, −5) and 2u + 3v = (0, 10). The span is the full plane because the two vectors are not scalar multiples.",
  },
  {
    marks: 4,
    question: "For u = (3, 1) and v = (1, 2), calculate the dot product and cosine similarity. Classify the angle.",
    answer: "The dot product is 5. The lengths are √10 and √5, so cosine similarity is 5/√50 = 1/√2. The angle is acute.",
  },
  {
    marks: 4,
    question: "Project u = (4, 1) onto v = (1, 1). Verify that the difference between u and its projection is perpendicular to v.",
    answer: "The multiplier is 5/2, so the projection is (5/2, 5/2). The difference is (3/2, −3/2), whose dot product with v is 0.",
  },
  {
    marks: 4,
    question: "Find u × v and the area of the parallelogram for u = (2, 0, 0) and v = (1, 3, 0). What is v × u?",
    answer: "u × v = (0, 0, 6) and its magnitude is 6, so the area is 6 square units. Reversing the order gives v × u = (0, 0, −6).",
  },
];
