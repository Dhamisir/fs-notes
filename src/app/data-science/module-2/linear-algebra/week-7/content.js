export const weekPath = "/data-science/module-2/linear-algebra/week-7";

export const topics = [
  {
    id: "singular-value-decomposition",
    title: "Singular value decomposition",
    theory: [
      "SVD factors any real m × n matrix. This includes rectangular datasets and square matrices with too few independent real eigenvectors for an eigendecomposition.",
      "The columns of V are perpendicular unit directions in the input space. The columns of U are perpendicular unit directions in the output space. Σ holds nonnegative scales in decreasing order. A sends vᵢ to σᵢuᵢ.",
      "Full SVD has U of size m × m, Σ of size m × n, and V of size n × n. Compact SVD keeps all r nonzero singular values, giving sizes m × r, r × r, and n × r. Keeping only the first k < r gives an approximation.",
      "Each product σᵢuᵢvᵢᵀ is a rank-one matrix for σᵢ > 0. Add these layers to recover A. For compression, the share of squared matrix energy retained is the sum of the retained σᵢ² divided by the total sum of σᵢ².",
    ],
    formula: "A = UΣVᵀ = ∑ᵢ σᵢuᵢvᵢᵀ\nAᵀA = VΣᵀΣVᵀ\nσᵢ = √λᵢ(AᵀA), uᵢ = Avᵢ/σᵢ for σᵢ > 0\nRetained energy = (∑ retained σᵢ²)/(∑ all σᵢ²)",
    example: [
      "Use the Week 7 matrix A = [[1, 1], [0, 1], [1, 0]]. Its columns are (1, 0, 1) and (1, 1, 0). Their squared lengths are 1 + 0 + 1 = 2 and 1 + 1 + 0 = 2. Their dot product is 1 + 0 + 0 = 1. Therefore AᵀA = [[2, 1], [1, 2]].",
      "The characteristic determinant is (2 − λ)² − 1 = λ² − 4λ + 3 = (λ − 3)(λ − 1). Take square roots to get σ₁ = √3 and σ₂ = 1. Full Σ = [[√3, 0], [0, 1], [0, 0]].",
      "For λ = 3 the first row gives −x + y = 0. For λ = 1 it gives x + y = 0. Choose (1, 1) and (1, −1), then divide each by √2. This gives V = (1/√2)[[1, 1], [1, −1]].",
      "Compute Av₁ = (2, 1, 1)/√2 and divide by √3, so u₁ = (2, 1, 1)/√6. Compute Av₂ = (0, −1, 1)/√2 and divide by 1, so u₂ = (0, −1, 1)/√2.",
      "Complete full U with u₃ = (1, −1, −1)/√3. Its dot product numerators with u₁ and u₂ are 2 − 1 − 1 = 0 and 0 + 1 − 1 = 0. The first two u columns also have dot product 0. All three have length 1.",
      "The two nonzero layers are (1/2)[[2, 2], [1, 1], [1, 1]] and (1/2)[[0, 0], [−1, 1], [1, −1]]. Their sum is [[1, 1], [0, 1], [1, 0]], so the factors reconstruct A.",
      "In the thread’s compression example, σ = (10, 4, 1, 0.5). The squared energies are (100, 16, 1, 0.25), for a total of 117.25. The first two retain 116/117.25 × 100 ≈ 98.93%.",
    ],
    question: "A 4 × 3 matrix has eigenvalues 25, 9, and 0 in AᵀA. Find its singular values and rank, give the full and compact SVD sizes, and calculate the energy retained by the first layer.",
    answer: [
      "Take the nonnegative square roots. The singular values are 5, 3, and 0. Two values are nonzero, so rank = 2.",
      "Full U is 4 × 4, Σ is 4 × 3, and Vᵀ is 3 × 3. Compact U₂ is 4 × 2, Σ₂ is 2 × 2, and V₂ᵀ is 2 × 3.",
      "The first layer contributes 5² = 25 out of 25 + 9 + 0 = 34 squared energy. It retains 25/34 × 100 ≈ 73.53%.",
    ],
  },
  {
    id: "geometry-of-svd",
    title: "SVD geometry, rank, and conditioning",
    theory: [
      "Read Ax = UΣVᵀx right to left. Vᵀ rotates or reflects the input coordinates. Σ scales the perpendicular directions. U rotates or reflects the result. A unit circle becomes an ellipse in the full-rank 2 × 2 case.",
      "Singular values give the lengths from the ellipse center to the ends of its axes, called semiaxis lengths. A zero scale collapses its input direction into the null space. The number of nonzero scales gives the rank.",
      "For a square matrix, the product of singular values is |det(A)|, the factor by which area or volume scales.",
      "The 2-norm condition number compares the largest and smallest singular values. A zero smallest singular value makes the ratio unbounded for a singular square matrix. A large finite ratio warns that solving can amplify small changes. The thread discusses dropping or merging redundant features, regularization, and truncating tiny singular values.",
      "Eigenvalues of a square matrix can be negative or complex. Singular values are real and nonnegative for every real matrix. For a real symmetric matrix they are the absolute eigenvalues, ordered by magnitude. For a symmetric positive semidefinite matrix you can use the same eigenvectors for both U and V.",
    ],
    formula: "Avᵢ = σᵢuᵢ\nrank(A) = number of nonzero σᵢ\n|det(A)| = ∏ᵢ σᵢ for square A\nκ₂(A) = σₘₐₓ/σₘᵢₙ",
    example: [
      "Take the Week 7 example A = [[3, 0], [4, 5]]. Its column products give AᵀA = [[3² + 4², 3 × 0 + 4 × 5], [20, 0² + 5²]] = [[25, 20], [20, 25]].",
      "Set (25 − λ)² − 400 = 0. This gives 25 − λ = ±20, so λ = 45 or 5. The singular values are √45 = 3√5 ≈ 6.71 and √5 ≈ 2.24.",
      "The input direction for 45 is (1, 1)/√2 because the row equation is −20x + 20y = 0. Applying A gives (3, 9)/√2, the end of the longer semiaxis. For 5 the row gives 20x + 20y = 0. Applying A to (1, −1)/√2 gives (3, −1)/√2, the end of the shorter semiaxis.",
      "The rank is 2. The area factor is (3√5)(√5) = 15, matching |3 × 5 − 0 × 4|. The condition number is (3√5)/√5 = 3.",
    ],
    question: "Apply diag(5, 2) to the unit circle. Give the semiaxis lengths, the full axis lengths, the area factor, and the condition number. What changes if the 2 becomes 0?",
    answer: [
      "The two unit directions (1, 0) and (0, 1) become (5, 0) and (0, 2). These are endpoints measured from the center, so the semiaxis lengths are 5 and 2 and the full axis lengths are 10 and 4.",
      "Area scales by 5 × 2 = 10. The condition number is 5/2 = 2.5.",
      "With zero in place of 2, every input on the vertical axis maps to zero. The circle maps to the horizontal segment from (−5, 0) to (5, 0), area becomes zero, rank drops to 1, and the condition number is unbounded.",
    ],
  },
  {
    id: "orthogonal-matrices",
    title: "Orthogonal matrices, rotations, and reflections",
    theory: [
      "A real square matrix Q is orthogonal when its columns are perpendicular unit vectors. The entry in row i, column j of QᵀQ is the dot product of columns i and j. Unit lengths and perpendicularity make this product I, so Q⁻¹ = Qᵀ.",
      "Because (Qx)ᵀ(Qy) = xᵀQᵀQy = xᵀy, dot products, lengths and angles are preserved. Taking determinants of QᵀQ = I gives det(Q)² = 1. Products of orthogonal matrices remain orthogonal, and every eigenvalue has magnitude 1.",
      "In the plane a rotation has determinant +1. A reflection has determinant −1 and reverses orientation. In SVD the orthogonal factors reorient coordinates and Σ handles stretching. Their condition number is 1, so these factors preserve the size of perturbations.",
      "If x has coefficients cᵢ in the orthonormal right-singular basis, its squared length is ∑cᵢ². After A acts, the squared length is ∑σᵢ²cᵢ². The squared Frobenius norm, the sum of squared matrix entries, equals ∑σᵢ².",
      "Orthogonality helps rotate features while preserving distances, supplies perpendicular PCA directions, makes the inverse a transpose, and can preserve signal length through a linear weight layer.",
    ],
    formula: "QᵀQ = QQᵀ = I, Q⁻¹ = Qᵀ\n(Qx)ᵀ(Qy) = xᵀy, ‖Qx‖ = ‖x‖\nRθ = [[cos θ, −sin θ], [sin θ, cos θ]]\n‖Ax‖² = ∑ᵢ σᵢ²cᵢ², ‖A‖_F² = ∑ᵢ σᵢ²",
    example: [
      "For Q = (1/5)[[3, −4], [4, 3]], transpose to get Qᵀ = (1/5)[[3, 4], [−4, 3]].",
      "The product QᵀQ is (1/25)[[3² + 4², −12 + 12], [−12 + 12, 4² + 3²]] = (1/25)[[25, 0], [0, 25]] = I. Thus Q is orthogonal. Its determinant is (9 + 16)/25 = 1.",
      "A 90° counterclockwise rotation uses [[0, −1], [1, 0]] and sends (1, 0) to (0, 1). Reflection across the x-axis uses diag(1, −1) and sends (2, 3) to (2, −3). Both preserve length.",
    ],
    question: "Rotate (2, 3) counterclockwise by 90°, then compare with reflecting (2, 3) across the x-axis. Show the two results and verify the lengths and determinant signs.",
    answer: [
      "Use R = [[0, −1], [1, 0]]. Its product with (2, 3) is (0 × 2 − 3, 2 + 0 × 3) = (−3, 2). The determinant is 0 × 0 − (−1) × 1 = +1.",
      "Use F = [[1, 0], [0, −1]]. Its product with (2, 3) is (2, −3). The determinant is 1 × (−1) − 0 = −1.",
      "The input length is √(4 + 9) = √13. The rotated vector has length √(9 + 4) = √13, and the reflected vector has length √(4 + 9) = √13.",
    ],
  },
  {
    id: "gram-schmidt-and-qr",
    title: "Gram–Schmidt orthogonalization and QR",
    theory: [
      "Gram–Schmidt turns independent input vectors into perpendicular vectors spanning the same space. From each new input, subtract its projection onto every previous perpendicular direction.",
      "To project v onto a nonzero u, multiply u by (vᵀu)/(uᵀu). The denominator is the squared length of u. Normalize the resulting perpendicular vectors separately to make them orthonormal.",
      "Apply the process to the independent columns of A to get Q. In thin QR, Q has orthonormal columns and R = QᵀA is upper triangular because each input column uses only the directions built up to that column.",
    ],
    formula: "projᵤ(v) = (vᵀu)/(uᵀu) · u\nuₖ = vₖ − ∑ⱼ<ₖ projᵤⱼ(vₖ)\nqₖ = uₖ/‖uₖ‖\nA = QR, R = QᵀA",
    example: [
      "Start with v₁ = (3, 1) and v₂ = (2, 3). Keep u₁ = v₁. Compute v₂ᵀu₁ = 2 × 3 + 3 × 1 = 9 and u₁ᵀu₁ = 3² + 1² = 10. The projection is (9/10)(3, 1) = (2.7, 0.9).",
      "Subtract it to get u₂ = (2 − 2.7, 3 − 0.9) = (−0.7, 2.1). Verify u₁ᵀu₂ = −2.1 + 2.1 = 0. Their lengths are √10 and 0.7√10, so q₁ = (3, 1)/√10 and q₂ = (−1, 3)/√10.",
      "For A with those two original columns, R = QᵀA = (1/√10)[[10, 9], [0, 7]]. Its entries come from numerators 9 + 1, 6 + 3, −3 + 3, and −2 + 9. The zero below the diagonal means v₁ has no component in the new q₂ direction.",
      "For the thread’s three-vector example, start with u₁ = (1, 1, 0), v₂ = (1, 0, 1), and v₃ = (0, 1, 1). The second projection coefficient is (v₂ᵀu₁)/(u₁ᵀu₁) = 1/2, so u₂ = (1/2, −1/2, 1).",
      "For v₃ the two projection coefficients are 1/2 and (−1/2 + 1)/(1/4 + 1/4 + 1) = 1/3. Subtract (1/2, 1/2, 0) and (1/6, −1/6, 1/3) from v₃ to get u₃ = (−2/3, 2/3, 2/3).",
      "The three lengths are √2, √6/2, and 2/√3. Divide to get q₁ = (1, 1, 0)/√2, q₂ = (1, −1, 2)/√6, and q₃ = (−1, 1, 1)/√3. The three pairwise dot product numerators are 1 − 1, −1 + 1, and −1 − 1 + 2, all zero.",
    ],
    question: "Apply Gram–Schmidt to v₁ = (1, 1, 0) and v₂ = (1, 0, 1). Find the projection, the perpendicular remainder, and both unit vectors.",
    answer: [
      "Use u₁ = (1, 1, 0). The dot product v₂ᵀu₁ is 1 + 0 + 0 = 1 and u₁ᵀu₁ = 2. So the projection is (1/2, 1/2, 0).",
      "Subtract it from v₂ to get u₂ = (1/2, −1/2, 1). Its dot product with u₁ is 1/2 − 1/2 + 0 = 0.",
      "The lengths are √2 and √(1/4 + 1/4 + 1) = √6/2. Divide by those lengths to get q₁ = (1, 1, 0)/√2 and q₂ = (1, −1, 2)/√6.",
    ],
  },
  {
    id: "pca-with-svd",
    title: "PCA with SVD, explained variance, and reconstruction",
    theory: [
      "PCA finds perpendicular directions that capture spread in a point cloud. PC1 captures the most variance. PC2 captures the most remaining variance under the constraint that it is perpendicular to PC1.",
      "Subtract each feature’s mean so PCA measures variation around the center. If the features use very different scales or units, scaling before PCA can prevent a large numerical scale from dominating.",
      "The sample covariance of centered Xc is XcᵀXc/(m − 1). Diagonal entries are feature variances. Positive covariance means features tend to move together, negative means they tend to move in opposite directions, and zero means there is no linear association measured by covariance.",
      "Taking SVD of centered Xc gives XcᵀXc = VΣᵀUᵀUΣVᵀ = VΣᵀΣVᵀ. The columns of V are the covariance eigenvectors, and the corresponding variances are σᵢ²/(m − 1). Keeping k directions makes a dataset with k score columns.",
      "Compute scores with XcVₖ = UₖΣₖ. To reconstruct centered data, multiply scores by Vₖᵀ. This is the best rank-k approximation in squared matrix error. Add the original means back to reconstruct in the original units if you only centered the features.",
    ],
    formula: "C = XcᵀXc/(m − 1)\nVariance along PCᵢ = σᵢ²/(m − 1)\nExplained share of PCᵢ = σᵢ²/(∑ⱼ σⱼ²)\nScores = XcVₖ = UₖΣₖ\nCentered reconstruction = UₖΣₖVₖᵀ",
    example: [
      "For rows (10, 20), (12, 22), and (14, 24), the means are (10 + 12 + 14)/3 = 12 and (20 + 22 + 24)/3 = 22. Subtract to get rows (−2, −2), (0, 0), and (2, 2).",
      "For the thread’s four already-centered rows (7, 1), (1, 3), (−3, 1), and (−5, −5), compute XcᵀXc. The squared sums are 49 + 1 + 9 + 25 = 84 and 1 + 9 + 1 + 25 = 36. The mixed sum is 7 + 3 − 3 + 25 = 32. So XcᵀXc = [[84, 32], [32, 36]].",
      "The characteristic determinant is (84 − λ)(36 − λ) − 32² = λ² − 120λ + 2000 = (λ − 100)(λ − 20). Thus σ₁ = √100 = 10 and σ₂ = √20 = 2√5.",
      "For λ = 100, solve −16x + 32y = 0 and normalize (2, 1) to v₁ = (2, 1)/√5. For λ = 20, solve 64x + 32y = 0 and normalize (1, −2) to v₂ = (1, −2)/√5.",
      "With m = 4, the variances are 100/3 and 20/3. Their shares are 100/120 × 100 ≈ 83.33% and 20/120 × 100 ≈ 16.67%.",
      "The four PC1 score numerators are 7 × 2 + 1 = 15, 1 × 2 + 3 = 5, −3 × 2 + 1 = −5, and −5 × 2 − 5 = −15. Divide by √5 to get approximately (6.71, 2.24, −2.24, −6.71).",
      "The rank-one reconstruction takes the outer product of these exact scores and v₁ᵀ. For the first row, (15/√5)(2, 1)/√5 = (30, 15)/5 = (6, 3). The approximation moves (7, 1) onto the PC1 line.",
    ],
    question: "For the Week 7 centered data, find the PC2 score of the first row (7, 1). Use it to reconstruct that row from its PC1 and PC2 scores.",
    answer: [
      "The second direction is v₂ = (1, −2)/√5. Project (7, 1) onto it by taking the dot product (7 × 1 + 1 × (−2))/√5 = 5/√5.",
      "The PC1 score is 15/√5. Its contribution is (15/√5)(2, 1)/√5 = (6, 3). The PC2 contribution is (5/√5)(1, −2)/√5 = (1, −2).",
      "Add the two contributions to get (6 + 1, 3 − 2) = (7, 1). Keeping both directions recovers the original centered row.",
    ],
  },
  {
    id: "machine-learning-applications",
    title: "Machine-learning applications and revision",
    theory: [
      "For compression, store only the leading SVD layers. Truncation can also remove weak noise components, but small singular values can carry useful details. Retained energy helps quantify how much squared matrix information remains.",
      "SVD measures maximum amplification through the spectral norm, the largest singular value. Conditioning compares that maximum with the smallest singular value. A matrix can have substantial maximum amplification while remaining well conditioned if all directions scale similarly.",
      "An orthogonal square weight matrix has every singular value equal to 1. It preserves lengths through that linear step, which can help control growing or shrinking signals and gradients in a network.",
      "QR helps solve least squares and regression. For a full-column-rank A = QR, solve the triangular system Rx = Qᵀb for the best approximate fit to Ax = b. Using QR avoids explicitly forming the normal-equation matrix AᵀA.",
      "SVD also supports PCA for compressing feature representations and recommender systems for finding low-rank patterns in user–item matrices.",
    ],
    formula: "Aₖ = UₖΣₖVₖᵀ\n‖A‖₂ = σₘₐₓ, κ₂(A) = σₘₐₓ/σₘᵢₙ\nWᵀW = I ⇒ ‖Wx‖ = ‖x‖\nRx = Qᵀb for full-column-rank least squares",
    example: [
      "For singular values 10, 4, and 2, a unit input in the first right-singular direction stretches to length 10, the spectral norm. The smallest scale is 2, so the condition number is 10/2 = 5.",
      "In a simplified QR regression example, take A with independent columns (1, 0, 1) and (0, 1, 0), and b = (1, 2, 3). The columns already have dot product 0. Their lengths are √2 and 1, so set q₁ = (1, 0, 1)/√2 and q₂ = (0, 1, 0).",
      "Then R = diag(√2, 1). Compute the right-hand side Qᵀb = ((1 + 3)/√2, 2) = (4/√2, 2). Solve √2x₁ = 4/√2 and x₂ = 2 to get x = (2, 2).",
      "The fitted values are Ax = (2, 2, 2). The residual b − Ax = (−1, 0, 1) has dot product 0 with each column of A, confirming that it is perpendicular to the fitted space.",
    ],
    question: "An image matrix has singular values 10, 5, 2, and 1. Find its spectral norm and the energy retained by its first two layers. Why might truncation help, and what might it remove?",
    answer: [
      "The largest singular value is 10, so ‖A‖₂ = 10. This is the maximum output length for a unit input.",
      "The squared energies are 100, 25, 4, and 1. The first two retain (100 + 25)/(100 + 25 + 4 + 1) × 100 = 125/130 × 100 ≈ 96.15%.",
      "Storing two layers uses fewer factors and can remove weak noise. It can also remove subtle image details carried by the last two layers.",
    ],
  },
];

export const theoryTest = [
  {
    id: "exam-1",
    marks: 4,
    question: "For A = [[1, 1], [0, 1], [1, 0]], find AᵀA, the singular values, the two right singular vectors, and the two compact left singular vectors.",
    answer: [
      "The original columns are (1, 0, 1) and (1, 1, 0). The squared lengths are 2 and 2 and their dot product is 1, giving AᵀA = [[2, 1], [1, 2]]. [1 mark]",
      "The determinant of AᵀA − λI is (2 − λ)² − 1 = (λ − 3)(λ − 1). The eigenvalues are 3 and 1, giving singular values √3 and 1. [1 mark]",
      "The first row equation for λ = 3 is −x + y = 0, and for λ = 1 it is x + y = 0. Choose (1, 1) and (1, −1), each divided by √2 to give v₁ and v₂. [1 mark]",
      "Compute Av₁ = (2, 1, 1)/√2 and Av₂ = (0, −1, 1)/√2. Dividing by their respective σ gives u₁ = (2, 1, 1)/√6 and u₂ = (0, −1, 1)/√2. [1 mark]",
    ],
  },
  {
    id: "exam-2",
    marks: 3,
    question: "A square 2 × 2 matrix has singular values 12 and 3. Describe how its SVD transforms a unit circle, then find the semiaxis lengths, absolute determinant, and condition number.",
    answer: [
      "Vᵀ first reorients the input circle without changing its size. Σ stretches the two perpendicular directions by 12 and 3. U reorients the ellipse, preserving the semiaxis lengths 12 and 3. [1 mark]",
      "The absolute determinant is the product 12 × 3 = 36. This is the factor by which area scales. [1 mark]",
      "The condition number is 12/3 = 4. The largest singular scale is four times the smallest. [1 mark]",
    ],
  },
  {
    id: "exam-3",
    marks: 3,
    question: "For Q = (1/5)[[3, −4], [4, 3]], show QᵀQ, give Q⁻¹, and decide whether Q rotates or reflects in the plane.",
    answer: [
      "Multiply the transpose by Q. This gives (1/25)[[9 + 16, −12 + 12], [−12 + 12, 16 + 9]] = I, so Q is orthogonal. [1 mark]",
      "QᵀQ = I shows that the transpose undoes Q. Thus Q⁻¹ = Qᵀ = (1/5)[[3, 4], [−4, 3]]. [1 mark]",
      "Compute det(Q) = (3 × 3 − (−4) × 4)/25 = (9 + 16)/25 = +1. In the plane it preserves orientation, so it is a rotation. [1 mark]",
    ],
  },
  {
    id: "exam-4",
    marks: 4,
    question: "Find a QR decomposition for A with columns (3, 1) and (2, 3). Show the projection, the perpendicular remainder, and both matrices.",
    answer: [
      "Keep u₁ = (3, 1). The projection coefficient for v₂ is (2 × 3 + 3 × 1)/(3² + 1²) = 9/10. The projection is (27/10, 9/10). [1 mark]",
      "Subtract the projection from (2, 3) to get u₂ = (−7/10, 21/10). The dot product with u₁ is −21/10 + 21/10 = 0. [1 mark]",
      "The lengths are √10 and (7/10)√10. Divide the columns by their lengths to get Q = (1/√10)[[3, −1], [1, 3]]. [1 mark]",
      "Multiply Qᵀ by A. It gives R = (1/√10)[[9 + 1, 6 + 3], [−3 + 3, −2 + 9]] = (1/√10)[[10, 9], [0, 7]]. This is upper triangular. [1 mark]",
    ],
  },
  {
    id: "exam-5",
    marks: 4,
    question: "The centered data have four samples, singular values 10 and 2√5, and first right singular vector (2, 1)/√5. Find both sample variances and explained shares. Compute the first PC1 score for row (7, 1), and reconstruct that row using PC1 alone.",
    answer: [
      "Square the singular values to get 100 and 20. Divide by m − 1 = 3 to get sample variances 100/3 and 20/3. [1 mark]",
      "The common denominator 3 cancels in the explained shares, so PC1 gives 100/120 ≈ 83.33% and PC2 gives 20/120 ≈ 16.67%. One score per sample keeps the PC1 share. [1 mark]",
      "Project the first row onto v₁. Its score is (7 × 2 + 1 × 1)/√5 = 15/√5 ≈ 6.71. [1 mark]",
      "Multiply the score by v₁ to reconstruct the centered row: (15/√5)(2, 1)/√5 = (30/5, 15/5) = (6, 3). [1 mark]",
    ],
  },
  {
    id: "exam-6",
    marks: 2,
    question: "An image has singular values 10, 5, 2, and 1. Find the spectral norm and the percentage of energy kept by a rank-two approximation. Explain one trade-off.",
    answer: [
      "The spectral norm is the largest singular value, so ‖A‖₂ = 10. That is the maximum stretch of a unit input direction. [1 mark]",
      "The energy share is (10² + 5²)/(10² + 5² + 2² + 1²) = 125/130 ≈ 96.15%. Keeping two layers reduces storage and may reduce noise, but small layers can also contain useful detail. [1 mark]",
    ],
  },
];
