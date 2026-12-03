import { stages, step, flow, grid, table, plot, vector, line } from "../answer-diagrams.js";

export const answerVisuals = {
  "vector-basics": stages(
    step("Temperature", "25 °C is a scalar", flow(["Measurement", "25 °C"], ["Direction", "None"])),
    step("Velocity", "50 km/h east is a vector", flow(["Magnitude", "50 km/h"], ["Direction", "East →"])),
  ),
  "vector-notation": stages(
    step("Count the slots", "Four components → ℝ⁴", grid(table("Positions 1–4", [[3, 8, 1, 9]]))),
    step("Swap slots 1 and 2", "The dimension stays 4, but the vector changes", grid(
      table("Original", [[3, 8, 1, 9]], [0, 1]), table("Swapped", [[8, 3, 1, 9]], [0, 1]),
    )),
  ),
  magnitude: stages(
    step("Square each entry", "2² = 4, (−3)² = 9, 6² = 36", grid(
      table("Components", [[2, -3, 6]]), table("Corresponding squares", [[4, 9, 36]]),
    )),
    step("Add and take the root", "‖v‖ = 7", flow(["Add the squares", "4 + 9 + 36"], ["Total", "49"], ["Length", "√49 = 7"])),
  ),
  "magnitude-and-normalization": stages(
    step("Find the length", "‖v‖ = √9 = 3", flow(["Square", "4, 4, 1"], ["Add", "9"], ["Root", "3"])),
    step("Scale all components", "Unit vector = (2/3, 2/3, 1/3)", grid(
      table("Before dividing by 3", [[2, 2, 1]]), table("After dividing by 3", [["2/3", "2/3", "1/3"]]),
    )),
    step("Check the result", "The new length is 1", flow(["Squared sum", "4/9 + 4/9 + 1/9"], ["Total", "1"], ["Length", "√1 = 1"])),
  ),
  "vector-arithmetic": stages(
    step("Add", "u + v = (2, 2)", grid(
      table("Match x with x and y with y", [[4, -1], [-2, 3], [2, 2]], [4, 5]),
    )),
    step("Subtract", "u − v = (6, −4)", flow(["x-coordinate", "4 − (−2) = 6"], ["y-coordinate", "−1 − 3 = −4"])),
  ),
  "scalar-multiplication": {
    extent: 8,
    ...stages(
      step("Scale", "(−1/2)v = (−4, 2)", flow(["Original", "(8, −4)"], ["Multiply by", "−1/2"], ["Result", "(−4, 2)"])),
      step("Compare arrows", "Opposite direction, half the length", plot(vector("v", [8, -4]), vector("Scaled v", [-4, 2]))),
    ),
  },
  "dot-product": stages(
    step("Pair the entries", "3 × (−2) + 1 × 4 = −2", grid(
      table("Matching coordinates and their products", [[3, 1], [-2, 4], [-6, 4]], [4, 5]),
    )),
    step("Read the angle", "A negative dot product here means an obtuse angle", plot(vector("u", [3, 1]), vector("v", [-2, 4]))),
  ),
  "cosine-similarity": stages(
    step("Dot and lengths", "The dot product is 1", flow(["u · v", "1"], ["Length of u", "1"], ["Length of v", "√2"])),
    step("Divide by both lengths", "cos θ = 1/(1 × √2) = 1/√2", plot(vector("u", [1, 0]), vector("v", [1, 1]))),
  ),
  orthogonality: stages(
    step("Multiply coordinates", "The products are 2, −2, and 0", grid(
      table("u, v, then the matching products", [[1, 2, 3], [2, -1, 0], [2, -2, 0]], [6, 7, 8]),
    )),
    step("Look for cancellation", "u · v = 0 → orthogonal", flow(["Products", "2 − 2 + 0"], ["Sum", "0"], ["Angle", "90°"])),
  ),
  projection: {
    extent: 5,
    ...stages(
      step("Find the multiplier", "(u · v)/(v · v) = 10/4 = 5/2", flow(["u · v", "10"], ["v · v", "4"], ["Scale", "5/2"])),
      step("See the shadow", "Projection onto v = (5, 0)", plot(
        vector("u", [5, 3]), vector("Projection", [5, 0]), line("Perpendicular leftover", [5, 0], [5, 3]),
      )),
    ),
  },
  "cross-product": stages(
    step("Build the components", "u × v = (6, −3, 0)", flow(["x", "2 × 3 = 6"], ["y", "−1 × 3 = −3"], ["z", "0"])),
    step("Switch the order", "v × u = (−6, 3, 0)", grid(
      table("Original cross product", [[6, -3, 0]]), table("Negate every entry", [[-6, 3, 0]]),
    )),
  ),
  "linear-combinations": stages(
    step("Scale both vectors", "2u = (6, 2), 2v = (2, 6)", grid(table("Scaled u and v", [[6, 2], [2, 6]]))),
    step("Subtract matched coordinates", "(6 − 2, 2 − 6) = (4, −4)", grid(
      table("2u, 2v, then the difference", [[6, 2], [2, 6], [4, -4]], [4, 5]),
    )),
  ),
  "linear-combinations-and-span": {
    extent: 6,
    ...stages(
      step("Follow the span", "Both generators lie on y = 2x", plot(
        vector("u", [1, 2]), vector("v", [2, 4]), line("Span", [-3, -6], [3, 6]),
      )),
      step("Check the target", "(3, 1) is outside the span", plot(
        line("Span", [-3, -6], [3, 6]), vector("On the line", [3, 6]), vector("Target", [3, 1]),
      ), "Once x is 3, the line requires y = 6."),
    ),
  },
  "compare-products": stages(
    step("Check perpendicularity", "Use the dot product", flow(["Operation", "u · v"], ["Output", "One number"], ["Test", "0 → perpendicular"])),
    step("Find a perpendicular vector", "Use the cross product", flow(["Operation", "u × v"], ["Output", "A vector"], ["Direction", "Perpendicular to u and v"])),
  ),
  "exam-2": {
    extent: 12,
    ...stages(
      step("Subtract", "u − v = (5, −5)", grid(table("u, v, then u − v", [[3, -1], [-2, 4], [5, -5]], [4, 5]))),
      step("Scale and add", "2u + 3v = (0, 10)", plot(
        vector("2u", [6, -2]), vector("3v added at the tip", [0, 10], [6, -2]), vector("Sum", [0, 10]),
      )),
      step("Test the span", "Two nonparallel vectors span the plane", plot(vector("u", [3, -1]), vector("v", [-2, 4])),
        "Matching the first coordinate would scale u by −2/3, which gives 2/3 in the second coordinate instead of 4."),
    ),
  },
  "exam-3": stages(
    step("Dot product", "3 × 1 + 1 × 2 = 5", grid(table("u, v, then the products", [[3, 1], [1, 2], [3, 2]], [4, 5]))),
    step("Lengths and ratio", "cos θ = 5/(√10 × √5) = 1/√2", flow(["u length", "√10"], ["v length", "√5"], ["Product", "√50"])),
    step("Classify the angle", "0 < cos θ < 1 → acute", plot(vector("u", [3, 1]), vector("v", [1, 2]))),
  ),
  "exam-4": {
    extent: 5,
    ...stages(
      step("Find the scale", "(u · v)/(v · v) = 5/2", flow(["u · v", "5"], ["v · v", "2"], ["Multiply v by", "5/2"])),
      step("See the projection", "Projection = (5/2, 5/2)", plot(vector("u", [4, 1]), vector("Projection", [2.5, 2.5]))),
      step("Check the leftover", "The leftover dot v equals 0", plot(
        vector("Projection", [2.5, 2.5]), vector("Leftover", [4, 1], [2.5, 2.5]),
      ), "(3/2) × 1 + (−3/2) × 1 = 0."),
    ),
  },
  "exam-5": stages(
    step("Find the cross product", "u × v = (0, 0, 6)", flow(["x", "0"], ["y", "0"], ["z", "2 × 3 − 0 × 1 = 6"])),
    step("See the base and height", "Parallelogram area = 2 × 3 = 6", plot(
      vector("u (base)", [2, 0]), vector("v", [1, 3]), line("Height", [1, 0], [1, 3]),
    )),
    step("Reverse the order", "v × u = (0, 0, −6)", grid(
      table("u × v", [[0, 0, 6]], [2]), table("v × u", [[0, 0, -6]], [2]),
    )),
  ),
};
