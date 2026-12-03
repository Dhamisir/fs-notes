import { flow, grid, line, plot, stages, step, table, vector } from "../answer-diagrams.js";

const energy = step("Compare retained and total energy", "125/130 × 100 ≈ 96.15%",
  grid(table("Squared singular values", [[100, 25, 4, 1]], [0, 1])),
  "The first two layers keep 125 of the 130 squared energy. The other two can contain noise or subtle details.");

const reconstruct = step("Reconstruct using PC1", "(15/√5) × (2, 1)/√5 = (6, 3)",
  flow(["PC1 score", "15/√5"], ["Multiply by v₁", "(2, 1)/√5"], ["PC1 contribution", "(6, 3)"]));

export const answerVisuals = {
  "singular-value-decomposition": stages(
    step("Take square roots", "(25, 9, 0) → (5, 3, 0)",
      grid(table("Singular values", [[5, 3, 0]], [0, 1])),
      "Two entries are nonzero, so the rank is 2."),
    step("Check both decompositions", "Compact SVD keeps exactly two layers",
      flow(["Full U, Σ, Vᵀ", "4×4 · 4×3 · 3×3"], ["Compact U₂, Σ₂, V₂ᵀ", "4×2 · 2×2 · 2×3"])),
    step("Calculate first-layer energy", "25/(25 + 9) ≈ 73.53%",
      grid(table("Squared singular values", [[25, 9, 0]], [0]))),
  ),
  "geometry-of-svd": {
    extent: 6,
    ...stages(
      {
        ...step("Scale the two axes", "Semiaxes 5 and 2; full axes 10 and 4",
          plot(vector("First axis", [5, 0]), vector("Second axis", [0, 2]))),
        ellipse: { radii: [5, 2], angle: 0, label: "Output ellipse" },
      },
      step("Use the two scales", "Area factor = 10; condition number = 2.5",
        flow(["Multiply", "5 × 2 = 10"], ["Divide", "5 ÷ 2 = 2.5"])),
      step("Set the second scale to zero", "Rank = 1, area = 0",
        plot(line("Collapsed ellipse", [-5, 0], [5, 0])),
        "The vertical axis maps to zero, so the smallest singular value is zero and the condition number is unbounded."),
    ),
  },
  "orthogonal-matrices": {
    extent: 4,
    ...stages(
      step("Rotate", "R(2, 3) = (−3, 2)",
        plot(vector("Input", [2, 3]), vector("90° turn", [-3, 2])),
        "The 90° counterclockwise turn moves (x, y) to (−y, x). Its determinant is +1."),
      step("Reflect", "F(2, 3) = (2, −3)",
        plot(vector("Input", [2, 3]), vector("Mirror image", [2, -3])),
        "The x-axis reflection flips the y-coordinate. Its determinant is −1."),
      step("Compare the lengths", "Both outputs have length √13",
        flow(["Input", "√(4 + 9)"], ["Rotation", "√(9 + 4)"], ["Reflection", "√(4 + 9)"])),
    ),
  },
  "gram-schmidt-and-qr": stages(
    step("Find the projection", "(1/2, 1/2, 0)",
      flow(["Dot product", "1"], ["Squared length", "2"], ["Scale u₁", "½(1, 1, 0)"])),
    step("Keep the perpendicular part", "u₂ = (1/2, −1/2, 1)",
      grid(table("v₂, projection, then u₂", [[1, 0, 1], ["1/2", "1/2", 0], ["1/2", "−1/2", 1]], [6, 7, 8])),
      "Its dot product with u₁ is 1/2 − 1/2 = 0."),
    step("Normalize", "q₁ = (1, 1, 0)/√2\nq₂ = (1, −1, 2)/√6",
      flow(["Length of u₁", "√2"], ["Length of u₂", "√6/2"], ["Scale each", "Divide by its length"])),
  ),
  "pca-with-svd": stages(
    step("Find the PC2 score", "(7 − 2)/√5 = 5/√5",
      flow(["First row", "(7, 1)"], ["Dot with v₂", "(1, −2)/√5"], ["PC2 score", "5/√5"])),
    reconstruct,
    step("Add the PC2 contribution", "(6, 3) + (1, −2) = (7, 1)",
      flow(["PC2 contribution", "(5/√5)(1, −2)/√5"], ["Add to PC1", "(6, 3) + (1, −2)"])),
  ),
  "machine-learning-applications": stages(
    step("Find the maximum stretch", "‖A‖₂ = 10",
      grid(table("Singular values", [[10, 5, 2, 1]], [0]))),
    energy,
  ),
  "exam-1": stages(
    step("Multiply the columns", "AᵀA = [[2, 1], [1, 2]]",
      grid(table("Input matrix", [[1, 1], [0, 1], [1, 0]]), table("Column dot products", [[2, 1], [1, 2]]))),
    step("Find the scales", "(2 − λ)² − 1 = 0 gives λ = 3 or 1",
      flow(["Eigenvalues", "3, 1"], ["Singular values", "√3, 1"])),
    step("Normalize the input directions", "v₁ = (1, 1)/√2 and v₂ = (1, −1)/√2",
      grid(table("√2 V", [[1, 1], [1, -1]]))),
    step("Find the output directions", "u₁ = (2, 1, 1)/√6 and u₂ = (0, −1, 1)/√2",
      flow(["Av₁", "(2, 1, 1)/√2"], ["Divide by σ₁", "÷ √3"], ["Av₂", "(0, −1, 1)/√2"], ["Divide by σ₂", "÷ 1"])),
  ),
  "exam-2": stages(
    step("Track the circle", "The semiaxis lengths are 12 and 3",
      flow(["Vᵀ", "Reorient the circle"], ["Σ", "Scale by 12 and 3"], ["U", "Orient the ellipse"])),
    step("Multiply to find area scaling", "|det(A)| = 12 × 3 = 36",
      grid(table("Scales in Σ", [[12, 0], [0, 3]], [0, 3]))),
    step("Divide to compare scales", "κ₂(A) = 12/3 = 4",
      flow(["Strongest stretch", "12"], ["Weakest stretch", "3"], ["Ratio", "4"])),
  ),
  "exam-3": stages(
    step("Multiply QᵀQ", "(1/25)[[25, 0], [0, 25]] = I",
      grid(table("25QᵀQ", [[25, 0], [0, 25]], [0, 3]))),
    step("Read the inverse", "Q⁻¹ = Qᵀ",
      grid(table("5Qᵀ", [[3, 4], [-4, 3]]))),
    step("Check the determinant", "(9 + 16)/25 = 1",
      flow(["Orientation", "Preserved"], ["Transformation", "Rotation"])),
  ),
  "exam-4": stages(
    step("Project v₂", "proj = (9/10)(3, 1) = (2.7, 0.9)",
      plot(vector("u₁", [3, 1]), vector("Projection", [2.7, 0.9]), line("Gap", [2.7, 0.9], [2, 3]))),
    step("Subtract and check", "u₂ = (−0.7, 2.1) and u₁ · u₂ = 0",
      plot(vector("u₁", [3, 1]), vector("u₂", [-0.7, 2.1]))),
    step("Normalize", "Lengths √10 and (7/10)√10",
      grid(table("√10 Q", [[3, -1], [1, 3]]))),
    step("Find R", "R = QᵀA is upper triangular",
      grid(table("√10 R", [[10, 9], [0, 7]], [2]))),
  ),
  "exam-5": stages(
    step("Compute the two variances", "100/3 and 20/3",
      flow(["Square the scales", "100 and 20"], ["Divide by m − 1", "÷ 3"])),
    step("Find the shares", "PC1 ≈ 83.33%; PC2 ≈ 16.67%",
      grid(table("Share numerator over total 120", [[100, 20]], [0]))),
    step("Project the row", "PC1 score = (7 × 2 + 1 × 1)/√5 = 15/√5",
      flow(["First row", "(7, 1)"], ["Dot with v₁", "(2, 1)/√5"])),
    reconstruct,
  ),
  "exam-6": stages(
    step("Select the largest singular value", "‖A‖₂ = 10",
      grid(table("σ values", [[10, 5, 2, 1]], [0]))),
    energy,
  ),
};
