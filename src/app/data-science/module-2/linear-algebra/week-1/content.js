export const weekPath = "/data-science/module-2/linear-algebra/week-1";

export const topics = [
  {
    id: "vector-basics",
    title: "Vectors and scalars",
    theory: [
      "A scalar is a single number. A vector is an ordered list of numbers called components. A geometric vector can describe both magnitude and direction.",
      "For example, speed is a scalar. Velocity is a vector because it includes the direction of motion as well as the speed.",
    ],
    example: [
      "A car’s speed is 50 km/h. Speed gives a size, so it is a scalar.",
      "Now suppose the car is travelling east. Take east as the first axis and north as the second axis.",
      "The east component is 50 km/h and the north component is 0 km/h, so the velocity is (50, 0) km/h.",
    ],
    question: "Classify a temperature of 25 °C and a velocity of 50 km/h east as scalars or vectors. Explain why.",
    answer: [
      "25 °C describes temperature with a single value, so it is a scalar.",
      "50 km/h east includes a magnitude, 50 km/h, and a direction, east. It is a vector.",
    ],
  },
  {
    id: "vector-notation",
    title: "Vector notation and dimensions",
    theory: [
      "A vector in ℝⁿ has n real components. A vector with two components belongs to ℝ², and one with three belongs to ℝ³.",
      "Each position has a meaning. In data science, a feature vector stores measurements in a fixed order so the same position describes the same feature for every record.",
    ],
    example: [
      "Suppose the positions in a feature vector stand for (age, weight, height).",
      "In (25, 70, 180), the first number means 25 years, the second means 70 kg, and the third means 180 cm. There are three real components, so the vector is in ℝ³.",
      "Swapping the first two entries gives (70, 25, 180). With the same position labels, that now describes a 70-year-old who weighs 25 kg.",
    ],
    question: "What is the dimension of (3, 8, 1, 9)? Explain why swapping 3 and 8 matters.",
    answer: [
      "Count 3, 8, 1, and 9. There are four components, so the vector belongs to ℝ⁴.",
      "Swapping the first two produces (8, 3, 1, 9). The first entry now has value 8 where it used to have value 3, so the ordered vector has changed.",
    ],
  },
  {
    id: "magnitude",
    title: "Vector magnitude",
    theory: [
      "Magnitude is the length of a vector. Square its components, add the squares, and take the square root.",
      "A negative component contributes a positive square. The zero vector is the only vector with magnitude zero.",
    ],
    formula: "‖v‖ = √(v₁² + ⋯ + vₙ²)",
    example: [
      "Start with v = (3, −4). In two dimensions, use ‖v‖ = √(v₁² + v₂²).",
      "Substitute both components, keeping the negative sign inside brackets: ‖v‖ = √(3² + (−4)²).",
      "Square first and then add: 3² = 9 and (−4)² = 16, so ‖v‖ = √(9 + 16) = √25 = 5.",
    ],
    question: "Find the magnitude of (2, −3, 6).",
    answer: [
      "Use the magnitude formula: ‖v‖ = √(2² + (−3)² + 6²).",
      "Square each value and add: √(4 + 9 + 36) = √49.",
      "Since 7² = 49, the magnitude is 7.",
    ],
  },
  {
    id: "magnitude-and-normalization",
    title: "Unit vectors and normalization",
    theory: [
      "A unit vector has length 1. To normalize a nonzero vector, calculate its magnitude and divide every component by that same value. The length changes to 1 and the direction stays the same.",
      "The zero vector has no direction and cannot be normalized because its magnitude is zero.",
    ],
    formula: "Unit vector = v / ‖v‖, for v ≠ 0",
    example: [
      "Find the length of v = (3, 4): ‖v‖ = √(3² + 4²) = √(9 + 16) = 5.",
      "Divide both components by that same length: v / ‖v‖ = (3 ÷ 5, 4 ÷ 5) = (3/5, 4/5).",
      "Check the new length: √((3/5)² + (4/5)²) = √(9/25 + 16/25) = √1 = 1.",
    ],
    question: "Find the unit vector in the direction of (2, 2, 1).",
    answer: [
      "Calculate the length: √(2² + 2² + 1²) = √(4 + 4 + 1) = √9 = 3.",
      "Divide every component by 3: (2 ÷ 3, 2 ÷ 3, 1 ÷ 3) = (2/3, 2/3, 1/3).",
      "Check the length: √(4/9 + 4/9 + 1/9) = 1.",
    ],
  },
  {
    id: "vector-arithmetic",
    title: "Vector addition and subtraction",
    theory: [
      "Add or subtract matching components of vectors with the same dimension. Adding the zero vector leaves each component unchanged.",
      "Keep track of signs in subtraction. Subtracting a negative component adds its absolute value.",
    ],
    example: [
      "Let u = (3, −2) and v = (1, 4). Match first component with first and second with second.",
      "For addition, u + v = (3 + 1, −2 + 4) = (4, 2).",
      "For subtraction, u − v = (3 − 1, −2 − 4) = (2, −6). The second component starts at −2, then decreases by 4.",
    ],
    question: "For u = (4, −1) and v = (−2, 3), calculate u + v and u − v.",
    answer: [
      "Add matching components: u + v = (4 + (−2), −1 + 3) = (2, 2).",
      "Subtract matching components: u − v = (4 − (−2), −1 − 3).",
      "The first component is 4 + 2 = 6 and the second is −4, so u − v = (6, −4).",
    ],
  },
  {
    id: "scalar-multiplication",
    title: "Scalar multiplication",
    theory: [
      "Multiply each component by the same scalar. For a nonzero vector, a positive scalar keeps its direction and a negative scalar reverses it. Multiplying by zero gives the zero vector.",
      "The absolute value of the scalar tells you how much the vector’s length changes.",
    ],
    example: [
      "Let u = (3, −2) and multiply each component by −2.",
      "The first component is (−2)(3) = −6. The second is (−2)(−2) = 4.",
      "Thus −2u = (−6, 4). The negative sign reverses direction and |−2| = 2 doubles the length.",
    ],
    question: "For v = (8, −4), find −v/2 and describe how its direction and length compare with v.",
    answer: [
      "Rewrite −v/2 as (−1/2)v and multiply both entries.",
      "(−1/2)(8, −4) = ((−1/2) × 8, (−1/2) × (−4)) = (−4, 2).",
      "The negative scale reverses direction. Its absolute value is 1/2, so the new length is half the old length.",
    ],
  },
  {
    id: "dot-product",
    title: "Dot product and angles",
    theory: [
      "Multiply matching components and add the results. The dot product is a scalar. For two nonzero vectors, a positive result means an angle below 90°, zero means a right angle, and a negative result means an angle above 90°.",
      "The component formula is useful when you know the coordinates. The angle formula is useful when you know the lengths and the angle.",
    ],
    formula: "u · v = u₁v₁ + ⋯ + uₙvₙ = ‖u‖ ‖v‖ cos θ",
    example: [
      "Take u = (2, 1) and v = (1, −2). Multiply the first components, 2 × 1 = 2, and the second components, 1 × (−2) = −2.",
      "Add the products: u · v = 2 + (−2) = 0.",
      "In u · v = ‖u‖‖v‖ cos θ, both lengths are positive, so cos θ = 0. The angle θ is 90°.",
    ],
    question: "Calculate (3, 1) · (−2, 4). Is the angle acute, right, or obtuse?",
    answer: [
      "Multiply corresponding entries: 3 × (−2) = −6 and 1 × 4 = 4.",
      "Add them: (3, 1) · (−2, 4) = −6 + 4 = −2.",
      "The product is negative and both vectors are nonzero, so the angle is obtuse.",
    ],
  },
  {
    id: "cosine-similarity",
    title: "Cosine similarity",
    theory: [
      "Cosine similarity compares the directions of two nonzero vectors. Divide the dot product by the product of their lengths. The result is 1 for the same direction, 0 for perpendicular directions, and −1 for opposite directions.",
      "It is undefined if either vector has length zero. One application is comparing document or recommendation feature vectors by direction.",
    ],
    formula: "cos θ = (u · v) / (‖u‖ ‖v‖)",
    example: [
      "Let u = (1, 1) and v = (2, 2). First find the dot product: u · v = 1 × 2 + 1 × 2 = 4.",
      "Find both lengths: ‖u‖ = √(1² + 1²) = √2 and ‖v‖ = √(2² + 2²) = √8 = 2√2.",
      "Substitute into the ratio: cos θ = 4 / (√2 × 2√2) = 4 / 4 = 1. The vectors point in the same direction.",
    ],
    question: "Find the cosine similarity between (1, 0) and (1, 1).",
    answer: [
      "The dot product is 1 × 1 + 0 × 1 = 1.",
      "The lengths are √(1² + 0²) = 1 and √(1² + 1²) = √2.",
      "Divide the dot product by the product of the lengths: 1 / (1 × √2) = 1/√2.",
    ],
  },
  {
    id: "orthogonality",
    title: "Orthogonality",
    theory: [
      "Two nonzero vectors are orthogonal when they meet at a right angle. Their dot product is zero because cos 90° is zero.",
      "To check a pair from coordinates, multiply matching components and add. A zero result confirms orthogonality without finding the angle.",
    ],
    example: [
      "Take u = (2, 3) and v = (3, −2). Both vectors have at least one nonzero component.",
      "Calculate u · v = 2 × 3 + 3 × (−2) = 6 − 6 = 0.",
      "A zero dot product for these nonzero vectors means they meet at 90°, so they are orthogonal.",
    ],
    question: "Are (1, 2, 3) and (2, −1, 0) orthogonal? Show your calculation.",
    answer: [
      "Multiply matching components: 1 × 2 = 2, 2 × (−1) = −2, and 3 × 0 = 0.",
      "Add the products: u · v = 2 − 2 + 0 = 0.",
      "Both vectors are nonzero, so the zero dot product confirms that they are orthogonal.",
    ],
  },
  {
    id: "projection",
    title: "Vector projection",
    theory: [
      "Projecting u onto a nonzero v gives the part of u in the direction of v. Think of the result as the shadow of u along v. The difference between u and its projection is perpendicular to v.",
      "In least-squares regression, fitted values can be understood as projecting the observations onto the space generated by the predictors.",
    ],
    formula: "Projection of u onto v = [(u · v) / (v · v)]v",
    example: [
      "Project u = (3, 2) onto v = (1, 1). Use v in both places in the denominator because v is the direction we project onto.",
      "Calculate u · v = 3 × 1 + 2 × 1 = 5 and v · v = 1 × 1 + 1 × 1 = 2.",
      "The scale factor is 5/2. Multiply each component of v by it: (5/2)(1, 1) = (5/2, 5/2).",
      "Check the leftover: u − (5/2, 5/2) = (1/2, −1/2). Its dot product with v is 1/2 − 1/2 = 0.",
    ],
    question: "Project (5, 3) onto (2, 0).",
    answer: [
      "Let u = (5, 3) and v = (2, 0). Calculate u · v = 5 × 2 + 3 × 0 = 10.",
      "Calculate v · v = 2 × 2 + 0 × 0 = 4, so the scale factor is 10/4 = 5/2.",
      "Scale v by this factor: (5/2)(2, 0) = ((5/2) × 2, (5/2) × 0) = (5, 0).",
    ],
  },
  {
    id: "cross-product",
    title: "Cross product, geometry, and applications",
    theory: [
      "The cross product of two 3D vectors is a vector perpendicular to both inputs when it is nonzero. Curl your right-hand fingers from u toward v. Your thumb points in the direction of u × v.",
      "Its magnitude is the area of the parallelogram formed by the two inputs. Reversing their order reverses the result. Parallel vectors, including two copies of the same vector, have a zero cross product.",
      "Applications in the thread include finding surface normals in computer graphics, determining a robot gripper’s orientation, and reasoning about heading and tilt in navigation. The thread also connects orthogonality to PCA and feature analysis.",
    ],
    formula: "u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁)\n‖u × v‖ = ‖u‖ ‖v‖ sin θ",
    example: [
      "Take u = (2, 0, 0) and v = (0, 3, 0). Find each component using the subtraction order in the formula.",
      "First component: u₂v₃ − u₃v₂ = 0 × 0 − 0 × 3 = 0.",
      "Second component: u₃v₁ − u₁v₃ = 0 × 0 − 2 × 0 = 0.",
      "Third component: u₁v₂ − u₂v₁ = 2 × 3 − 0 × 0 = 6.",
      "So u × v = (0, 0, 6). Its length is √(0² + 0² + 6²) = 6, giving an area of 6 square units.",
    ],
    question: "Find (1, 2, 0) × (0, 0, 3). What happens if you reverse the order?",
    answer: [
      "Calculate the three components in order: 2 × 3 − 0 × 0 = 6, 0 × 0 − 1 × 3 = −3, and 1 × 0 − 2 × 0 = 0.",
      "The cross product is (6, −3, 0).",
      "Reversing the order negates each component, giving (−6, 3, 0).",
    ],
  },
  {
    id: "linear-combinations",
    title: "Linear combinations",
    theory: [
      "A linear combination multiplies each vector by a weight and then adds the results. Changing a weight changes how much that vector contributes.",
      "The thread uses weighted combinations to describe RGB colors, investment portfolios, neural-network inputs, and word embeddings.",
    ],
    formula: "Linear combination of u and v = au + bv, where a and b are scalars.",
    example: [
      "Take u = (1, 2), v = (3, 1), and weights 2 and 3.",
      "Scale each vector: 2u = (2 × 1, 2 × 2) = (2, 4) and 3v = (3 × 3, 3 × 1) = (9, 3).",
      "Add matching components: 2u + 3v = (2 + 9, 4 + 3) = (11, 7).",
    ],
    question: "For u = (3, 1) and v = (1, 3), calculate 2u − 2v.",
    answer: [
      "Scale u by 2 to get (6, 2), and scale v by 2 to get (2, 6).",
      "Subtract matching components: 2u − 2v = (6 − 2, 2 − 6) = (4, −4).",
    ],
  },
  {
    id: "linear-combinations-and-span",
    title: "Span",
    theory: [
      "The span is the set of all vectors you can produce by varying the weights in a linear combination.",
      "Two nonparallel vectors in ℝ² span the plane. Two parallel vectors with at least one nonzero vector span a line through the origin.",
    ],
    example: [
      "Use u = (1, 2) and v = (2, 4). Since v = 2u, a combination au + bv equals (a + 2b)(1, 2).",
      "Put t = a + 2b. Every result is (t, 2t), so its second coordinate is twice its first.",
      "Every real t is possible by choosing a = t and b = 0. The span is the full line y = 2x through the origin.",
    ],
    question: "Can (1, 2) and (2, 4) generate (3, 1) by a linear combination? Explain.",
    answer: [
      "Write a general combination: a(1, 2) + b(2, 4) = (a + 2b, 2a + 4b).",
      "Its second component is 2(a + 2b), so a first component of 3 would require a second component of 6.",
      "The target has second component 1, so (3, 1) cannot be generated.",
    ],
  },
  {
    id: "compare-products",
    title: "Dot product versus cross product",
    comparison: [
      ["Result", "Scalar", "3D vector"],
      ["Geometry", "Alignment through the cosine of the angle", "Perpendicular direction and parallelogram area"],
      ["Uses", "Angles, similarity, and projection", "Surface normals and orientation"],
    ],
    example: [
      "Take u = (1, 0, 0) and v = (0, 1, 0).",
      "The dot product is 1 × 0 + 0 × 1 + 0 × 0 = 0. This scalar tells us the two vectors are perpendicular.",
      "The cross product is (0 × 0 − 0 × 1, 0 × 0 − 1 × 0, 1 × 1 − 0 × 0) = (0, 0, 1).",
      "That result is a vector along the positive third axis, perpendicular to both inputs.",
    ],
    question: "Which operation checks perpendicularity, and which one gives a perpendicular direction for two nonparallel 3D vectors?",
    answer: [
      "To check whether two nonzero vectors are perpendicular, calculate their dot product. A result of zero means the vectors meet at 90°.",
      "To get a direction perpendicular to both nonparallel 3D vectors, calculate their cross product. Its result is a nonzero vector pointing along that perpendicular direction.",
    ],
  },
];

export const theoryTest = [
  {
    marks: 4,
    id: "vector-magnitude-and-unit-vector",
    question: "Explain why component order matters. Then find the magnitude and unit vector of v = (2, −3, 6).",
    answer: [
      "Component order matters because each position represents a particular axis or feature. For example, (2, −3, 6) has x = 2, whereas (−3, 2, 6) has x = −3. [1 mark]",
      "Write the magnitude formula and substitute: ‖v‖ = √(v₁² + v₂² + v₃²) = √(2² + (−3)² + 6²). [1 mark]",
      "Evaluate the squares and take the root: √(4 + 9 + 36) = √49 = 7. [1 mark]",
      "Normalize by dividing each component by 7: v / ‖v‖ = (2 ÷ 7, −3 ÷ 7, 6 ÷ 7) = (2/7, −3/7, 6/7). [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-2",
    question: "For u = (3, −1) and v = (−2, 4), calculate u − v and 2u + 3v. Does the span of u and v form a line or the full plane? Explain.",
    answer: [
      "Subtract matching entries: u − v = (3 − (−2), −1 − 4) = (5, −5). [1 mark]",
      "Scale each vector: 2u = (6, −2) and 3v = (−6, 12). Then 2u + 3v = (6 − 6, −2 + 12) = (0, 10). [1 mark]",
      "Test whether v is a multiple of u. The first coordinate would require a multiplier of −2/3. That would give a second coordinate of (−2/3)(−1) = 2/3, which differs from 4. [1 mark]",
      "The vectors are nonparallel in ℝ², so their span is the full plane. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-3",
    question: "For u = (3, 1) and v = (1, 2), calculate the dot product and cosine similarity. Classify the angle.",
    answer: [
      "Find the dot product: u · v = 3 × 1 + 1 × 2 = 5. [1 mark]",
      "Find the two lengths: ‖u‖ = √(3² + 1²) = √10 and ‖v‖ = √(1² + 2²) = √5. [1 mark]",
      "Substitute into the cosine formula: cos θ = 5 / (√10 × √5) = 5/√50 = 5/(5√2) = 1/√2. [1 mark]",
      "The cosine is positive and less than 1, so θ is between 0° and 90°. The angle is acute. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-4",
    question: "Project u = (4, 1) onto v = (1, 1). Verify that the difference between u and its projection is perpendicular to v.",
    answer: [
      "Compute both dot products: u · v = 4 × 1 + 1 × 1 = 5, and v · v = 1 × 1 + 1 × 1 = 2. [1 mark]",
      "Use the projection formula: ((u · v)/(v · v))v = (5/2)(1, 1) = (5/2, 5/2). [1 mark]",
      "Subtract the projection from u: (4, 1) − (5/2, 5/2) = (8/2 − 5/2, 2/2 − 5/2) = (3/2, −3/2). [1 mark]",
      "Dot the difference with v: (3/2) × 1 + (−3/2) × 1 = 0. The difference is perpendicular to v. [1 mark]",
    ],
  },
  {
    marks: 4,
    id: "exam-5",
    question: "Find u × v and the area of the parallelogram for u = (2, 0, 0) and v = (1, 3, 0). What is v × u?",
    answer: [
      "Substitute into the component formula: u × v = (0 × 0 − 0 × 3, 0 × 1 − 2 × 0, 2 × 3 − 0 × 1). [1 mark]",
      "Evaluate the components to get u × v = (0, 0, 6). [1 mark]",
      "The parallelogram area is the magnitude of that vector: √(0² + 0² + 6²) = 6 square units. [1 mark]",
      "Reverse the order by negating the cross product: v × u = −(u × v) = (0, 0, −6). [1 mark]",
    ],
  },
];
