export const weekPath = "/data-science/module-2/linear-algebra/week-6";

export const topics = [
  {
    id: "meaning-of-diagonalization",
    title: "What diagonalization means",
    theory: [
      "Diagonalization expresses a square matrix A as PDP⁻¹. The columns of P are independent eigenvectors. D puts their matching eigenvalues on the main diagonal.",
      "Read the product from right to left when it acts on x. P⁻¹ finds the eigenvector coordinates. D scales each coordinate separately. P converts the result back to standard coordinates.",
      "Check the factorization by comparing AP and PD. Each column of AP applies A to one eigenvector. Each column of PD multiplies that same eigenvector by its eigenvalue.",
    ],
    formula: "A = PDP⁻¹\nAP = PD\nz = P⁻¹x and Ax = P(Dz)",
    example: [
      "In the Week 6 example, A = [[4, 1], [2, 3]]. Use p₁ = (1, 1) for λ₁ = 5 and p₂ = (1, −2) for λ₂ = 2. This gives P = [[1, 1], [1, −2]] and D = diag(5, 2).",
      "Multiply A by each column. Ap₁ = (4 + 1, 2 + 3) = (5, 5) and Ap₂ = (4 − 2, 2 − 6) = (2, −4). PD has columns 5p₁ = (5, 5) and 2p₂ = (2, −4), so AP = PD.",
      "Start with x = (3, 0). If x = ap₁ + bp₂, then a + b = 3 and a − 2b = 0. Substitute a = 2b into the first equation to get b = 1 and a = 2. So z = (2, 1).",
      "Apply D to get Dz = (5 × 2, 2 × 1) = (10, 2). Convert back with P to get 10p₁ + 2p₂ = (10 + 2, 10 − 4) = (12, 6). Direct multiplication also gives A(3, 0) = (4 × 3, 2 × 3) = (12, 6).",
    ],
    question: "For the same A, write x = (2, −1) in the eigenvector basis. Use D and P to calculate Ax, then check it directly.",
    answer: [
      "Set x = ap₁ + bp₂. This gives a + b = 2 and a − 2b = −1. Subtract the second equation from the first to get 3b = 3. Then b = 1 and a = 1, so P⁻¹x = (1, 1).",
      "Multiply the two coordinates by their matching eigenvalues. D(1, 1) = (5 × 1, 2 × 1) = (5, 2).",
      "Convert back with P. The result is 5(1, 1) + 2(1, −2) = (7, 1). Directly, A(2, −1) = (4 × 2 − 1, 2 × 2 − 3) = (7, 1).",
    ],
  },
  {
    id: "how-to-diagonalize",
    title: "How to diagonalize a matrix",
    theory: [
      "Find the eigenvalues from det(A − λI) = 0. For each root, solve (A − λI)v = 0 and keep independent nonzero eigenvectors.",
      "For an n × n matrix, find n independent eigenvectors before assembling P. Pair column i of P with diagonal entry i of D.",
      "You can reorder the eigenpairs if you reorder P and D together. Once P is invertible, AP = PD verifies the result without computing P⁻¹.",
    ],
    formula: "det(A − λI) = 0\n(A − λI)v = 0\nP = [v₁ … vₙ], D = diag(λ₁, …, λₙ)",
    example: [
      "Take A = [[2, 1], [1, 2]]. Subtract λ on the main diagonal. The determinant is (2 − λ)² − 1 = 4 − 4λ + λ² − 1 = λ² − 4λ + 3 = (λ − 3)(λ − 1). The roots are 3 and 1.",
      "For λ = 3 the equations are −x + y = 0 and x − y = 0, so take v₁ = (1, 1). For λ = 1 both rows give x + y = 0, so take v₂ = (1, −1).",
      "The vectors are independent because neither is a multiple of the other. Use P = [[1, 1], [1, −1]] and D = diag(3, 1).",
      "The columns of AP are (2 + 1, 1 + 2) = (3, 3) and (2 − 1, 1 − 2) = (1, −1). PD scales the columns of P by 3 and 1 respectively, giving the same two columns.",
    ],
    question: "For A = [[2, 1], [1, 2]], build P and D with λ = 1 first and verify AP = PD.",
    answer: [
      "Pair λ = 1 with (1, −1) and λ = 3 with (1, 1). In that order, P = [[1, 1], [−1, 1]] and D = diag(1, 3). The determinant of P is 1 × 1 − 1 × (−1) = 2, so P is invertible.",
      "Multiply A by the first column to get (2 − 1, 1 − 2) = (1, −1). Multiply A by the second to get (2 + 1, 1 + 2) = (3, 3). Thus AP = [[1, 3], [−1, 3]].",
      "PD multiplies the first column by 1 and the second by 3. Those columns are also (1, −1) and (3, 3), so AP = PD.",
    ],
  },
  {
    id: "why-diagonalization-helps",
    title: "Powers, inverses, and matrix functions",
    theory: [
      "In (PDP⁻¹)(PDP⁻¹), the middle P⁻¹P equals I. The same cancellation happens at every join, so a power of A only requires powering the diagonal entries of D before converting back.",
      "For A⁻¹, reverse the product and replace every λ in D by 1/λ. All eigenvalues must be nonzero. For the determinant, det(P) and det(P⁻¹) cancel. For the trace, tr(PDP⁻¹) = tr(DP⁻¹P) = tr(D).",
      "The same pattern applies to the matrix exponential and to a square root formed from square roots of the diagonal entries. Over the real numbers, taking those entrywise square roots requires nonnegative diagonal entries.",
      "The Week 6 lesson connects these operations to population and Markov models, vibrations, differential equations, recurrent networks, PCA, and spectral clustering.",
    ],
    formula: "Aᵏ = P diag(λ₁ᵏ, …, λₙᵏ) P⁻¹\nA⁻¹ = PD⁻¹P⁻¹ if every λᵢ ≠ 0\ndet(A) = ∏λᵢ, tr(A) = ∑λᵢ\neᴬ = P exp(D) P⁻¹, √A = P√D P⁻¹",
    example: [
      "Use A = [[4, 1], [2, 3]], P = [[1, 1], [1, −2]], and D = diag(5, 2). Compute det(P) = 1 × (−2) − 1 × 1 = −3. Swap the diagonal entries, negate the off-diagonal entries and divide by −3 to get P⁻¹ = (1/3)[[2, 1], [1, −1]].",
      "Square 5 and 2 to get D² = diag(25, 4). Scale the columns of P to get PD² = [[25, 4], [25, −8]].",
      "Multiply by P⁻¹. The four numerators are 25 × 2 + 4 = 54, 25 − 4 = 21, 25 × 2 − 8 = 42, and 25 + 8 = 33. Divide by 3 to get A² = [[18, 7], [14, 11]].",
      "The determinant is 5 × 2 = 10 and the trace is 5 + 2 = 7. Check in A with 4 × 3 − 1 × 2 = 10 and 4 + 3 = 7.",
      "The diagonal factors for the exponential and square root are diag(e⁵, e²) and diag(√5, √2). For the square root, multiplying P diag(√5, √2) P⁻¹ by itself gives P diag(5, 2) P⁻¹ = A.",
    ],
    question: "Use the same diagonalization to find A⁻¹ and check one column of AA⁻¹.",
    answer: [
      "Invert the diagonal entries to get D⁻¹ = diag(1/5, 1/2). Then PD⁻¹ = [[1/5, 1/2], [1/5, −1]].",
      "Multiplying by P⁻¹ gives (1/3)[[2/5 + 1/2, 1/5 − 1/2], [2/5 − 1, 1/5 + 1]] = (1/3)[[9/10, −3/10], [−3/5, 6/5]] = (1/10)[[3, −1], [−2, 4]].",
      "Apply A to the first column (3/10, −2/10). The entries of the product are (4 × 3 − 2)/10 = 1 and (2 × 3 − 3 × 2)/10 = 0. This is the first column of I.",
    ],
  },
  {
    id: "conditions-and-multiplicity",
    title: "Conditions, algebraic and geometric multiplicity",
    theory: [
      "An n × n matrix is diagonalizable over a field exactly when it has n linearly independent eigenvectors over that field. The columns of P must be independent so P⁻¹ exists.",
      "Algebraic multiplicity (AM) counts how often an eigenvalue occurs as a root of the characteristic polynomial. Geometric multiplicity (GM) counts independent directions in the eigenspace of that eigenvalue.",
      "Once all characteristic roots lie in your number system, compare GM and AM for every eigenvalue. A single shortfall means the matrix cannot be diagonalized.",
    ],
    formula: "GM(λ) = dim null(A − λI) = n − rank(A − λI)\n1 ≤ GM(λ) ≤ AM(λ)",
    example: [
      "The shear [[1, 1], [0, 1]] and the identity I₂ both have characteristic equation (1 − λ)² = 0, so AM(1) = 2 for both.",
      "For the shear, A − I = [[0, 1], [0, 0]] has one independent row. It forces y = 0 and leaves x free, so GM(1) = 2 − 1 = 1. The shear has too few eigenvectors.",
      "For I₂, subtracting I₂ gives the zero matrix. Both x and y are free, so GM(1) = 2 − 0 = 2. The identity is already diagonal.",
      "In the Week 6 3 × 3 comparison, B = [[2, 1, 0], [0, 2, 0], [0, 0, 3]] and E = [[2, 0, 1], [0, 2, 0], [0, 0, 3]]. Both triangular matrices have AM(2) = 2 and AM(3) = 1.",
      "B − 2I forces y = z = 0, giving rank 2 and GM(2) = 1. E − 2I only forces z = 0 because its two nonzero rows are identical. Its rank is 1 and GM(2) = 2. The simple root 3 has GM = AM = 1 in both cases. E is diagonalizable.",
    ],
    question: "Find AM and GM for λ = 2 in [[2, 1], [0, 2]] and decide whether the matrix is diagonalizable.",
    answer: [
      "Its characteristic determinant is (2 − λ)(2 − λ) − 0 = (2 − λ)². Thus λ = 2 is a double root and AM(2) = 2.",
      "Subtract 2I to get [[0, 1], [0, 0]]. This forces y = 0 and leaves x free, so there is just one independent eigenvector direction, (1, 0). GM(2) = 2 − 1 = 1.",
      "The matrix needs two independent eigenvectors. It has only one, so it cannot be diagonalized.",
    ],
  },
  {
    id: "special-cases-and-common-mistakes",
    title: "Special cases, symmetry, and common mistakes",
    theory: [
      "Check for n distinct eigenvalues in the chosen number system, or check whether A is real and symmetric. Either check can establish diagonalizability. Otherwise count independent eigenvectors using GM and AM.",
      "For a 90° rotation A = [[0, −1], [1, 0]], det(A − λI) = (−λ)(−λ) − (−1)(1) = λ² + 1. Its two distinct eigenvalues ±i give a diagonalization over ℂ. Over ℝ it has no real eigenvalues.",
      "A real symmetric matrix satisfies Aᵀ = A. The spectral theorem gives real eigenvalues and an orthonormal eigenvector basis. These perpendicular unit directions can be scaled independently, with Qᵀ serving as Q⁻¹.",
      "Check invertibility and diagonalizability separately. The shear [[1, 1], [0, 1]] has determinant 1 and only one independent eigenvector. The diagonal matrix diag(1, 0) is diagonalizable and has determinant 0. A repeated root calls for an eigenspace check, as the identity shows.",
      "Valid factors can change. Multiplying an eigenvector by a nonzero constant changes its column in P. Reordering eigenpairs changes both P and D.",
    ],
    formula: "Aᵀ = A for a real symmetric matrix\nA = QΛQᵀ, QᵀQ = I, Q⁻¹ = Qᵀ",
    example: [
      "The upper triangular matrix [[1, 2, 3], [0, 4, 5], [0, 0, 6]] has distinct eigenvalues 1, 4 and 6. These give three independent eigenvectors, enough for a diagonalization.",
      "For the symmetric A = [[2, 1], [1, 2]], the eigenvectors for 3 and 1 are (1, 1) and (1, −1). Their dot product is 1 − 1 = 0. Their lengths are both √(1² + 1²) = √2.",
      "Divide both columns by √2 to get Q = (1/√2)[[1, 1], [1, −1]]. Set Λ = diag(3, 1). The product QΛQᵀ is (1/2)[[3 + 1, 3 − 1], [3 − 1, 3 + 1]] = [[2, 1], [1, 2]].",
    ],
    question: "The Week 6 discussion uses A = [[3, 1], [0, 3]]. Is A invertible? Is it diagonalizable? Justify both answers.",
    answer: [
      "The determinant is 3 × 3 − 1 × 0 = 9. It is nonzero, so A is invertible.",
      "The characteristic determinant is (3 − λ)², giving λ = 3 with AM = 2. Subtract 3I to get [[0, 1], [0, 0]]. The first row forces y = 0, leaving one free variable and GM = 1.",
      "Since GM = 1 is less than AM = 2, A has only one independent eigenvector and cannot be diagonalized.",
    ],
  },
  {
    id: "matrix-powers-and-stability",
    title: "Repeated powers and system stability",
    theory: [
      "In xₖ₊₁ = Axₖ, repeated substitution gives x₁ = Ax₀, x₂ = A²x₀ and xₖ = Aᵏx₀. Along an eigenvector, each step multiplies its coefficient by λ, so after k steps its factor is λᵏ.",
      "An eigenvector component grows in magnitude if |λ| > 1, persists in magnitude if |λ| = 1, and decays if |λ| < 1. For λ = −1, the sign alternates on each step.",
      "The spectral radius ρ(A) is the largest eigenvalue magnitude. The system is asymptotically stable when ρ(A) < 1, so every initial state approaches zero. If a dominant direction is present in the initial state, its larger magnitude can eventually outweigh the smaller ones.",
    ],
    formula: "xₖ = Aᵏx₀\nρ(A) = maxᵢ |λᵢ|\nxₖ → 0 for every x₀ exactly when ρ(A) < 1",
    example: [
      "For A = [[4, 1], [2, 3]], start from Dᵏ = diag(5ᵏ, 2ᵏ). Then PDᵏ = [[5ᵏ, 2ᵏ], [5ᵏ, −2 × 2ᵏ]].",
      "Multiply by P⁻¹ = (1/3)[[2, 1], [1, −1]]. Taking row–column products gives Aᵏ = (1/3)[[2 × 5ᵏ + 2ᵏ, 5ᵏ − 2ᵏ], [2 × 5ᵏ − 2 × 2ᵏ, 5ᵏ + 2 × 2ᵏ]].",
      "At k = 2, substitute 25 and 4 to get (1/3)[[54, 21], [42, 33]] = [[18, 7], [14, 11]]. At larger k, the ratio 2ᵏ/5ᵏ = (2/5)ᵏ tends to zero. The leading term is (5ᵏ/3)[[2, 1], [2, 1]], with both columns along (1, 1).",
      "For A = diag(0.5, 0.8), ρ(A) = 0.8 and both directions shrink. For A = diag(1.5, 0.5), ρ(A) = 1.5 and a nonzero component in the first direction grows. For eigenvalues (0.5, 1.2, −0.8), take absolute values (0.5, 1.2, 0.8) before choosing ρ(A) = 1.2.",
    ],
    question: "A system has eigenvalues 1.2 and 0.8. Starting with coefficient 1 in each corresponding direction, find both coefficients at k = 3. State the spectral radius and whether the system is asymptotically stable.",
    answer: [
      "Multiply the first coefficient by 1.2 at each step. After three steps it is 1.2 × 1.2 × 1.2 = 1.44 × 1.2 = 1.728, so the component grows.",
      "Multiply the second coefficient by 0.8 at each step. It becomes 0.8 × 0.8 × 0.8 = 0.64 × 0.8 = 0.512, so this component decays.",
      "The spectral radius is max(1.2, 0.8) = 1.2. The first component grows when it is present, so the system is unstable.",
    ],
  },
  {
    id: "machine-learning-applications",
    title: "Gradient descent, RNNs, PCA, whitening, and SVD",
    theory: [
      "Covariance C measures how features vary together. A Hessian H uses second derivatives to describe curvature, and a Gram matrix G = XᵀX compares feature columns. The Week 6 examples use real symmetric forms, so each has an orthonormal eigenvector basis.",
      "RNN weights, Markov transition matrices, and directed-graph adjacency matrices can be non-symmetric. They can have complex eigenvalues or too few independent eigenvectors. Near that failure point, small matrix changes can move eigenvectors substantially. SVD still provides a factorization.",
      "Gradient descent moves against the gradient. For the quadratic loss L(w) = ½wᵀHw with symmetric H, write the update as wₜ₊₁ = (I − ηH)wₜ. In Hessian eigenvector coordinates, each direction has its own multiplier 1 − ηλᵢ.",
      "An RNN reuses a hidden state across a sequence such as text, speech, or time-series data. In the simplified linear model hₜ₊₁ = Whₜ, powers of W act on the state and appear transposed in gradients sent backward through the steps. Repeated scaling helps explain exploding and vanishing gradients.",
      "PCA finds perpendicular directions from the covariance matrix and orders them by variance. Center a point by subtracting the mean μ, then project with Qᵀ. The coordinates are uncorrelated and have variances λᵢ. Keeping the first k gives k scores per point and a rank-at-most-k covariance approximation.",
      "Whitening also divides each PCA score by its standard deviation √λᵢ. With positive eigenvalues this gives uncorrelated coordinates with unit variance. Very small eigenvalues may need regularization before rescaling. Whitening can help training.",
      "SVD writes any real matrix, including a rectangular one, as UΣVᵀ. U and V hold orthonormal left and right singular vectors, and Σ has nonnegative singular values. Use σᵢ = √λᵢ(AᵀA) for the corresponding values. Applications include compression, dimensionality reduction, recommendations, and noise reduction.",
    ],
    formula: "G = XᵀX = Gᵀ\nzᵢ,ₜ₊₁ = (1 − ηλᵢ)zᵢ,ₜ\nhₜ = Wᵗh₀\nC = QΛQᵀ, z = Qᵀ(x − μ)\nC ≈ ∑ᵢ₌₁ᵏ λᵢqᵢqᵢᵀ\nz′ = Λ⁻¹ᐟ²Qᵀ(x − μ)\nA = UΣVᵀ, σᵢ² = λᵢ(AᵀA)",
    example: [
      "Gram symmetry follows from (XᵀX)ᵀ = Xᵀ(Xᵀ)ᵀ = XᵀX.",
      "The chat’s gradient descent derivation starts with ∇L(w) = Hw. Substitute H = QΛQᵀ into wₜ₊₁ = (I − ηH)wₜ. Multiplying by Qᵀ gives zₜ₊₁ = (I − ηΛ)zₜ because QᵀQ = I and zₜ = Qᵀwₜ.",
      "In the chat’s simplified RNN, substitute h₁ = Wh₀ into h₂ = Wh₁ to get W²h₀. Repeating gives Wᵗh₀. On one eigenvector, the state is multiplied by λᵗ. The backward gradient in this linear model uses (Wᵗ)ᵀ, where t is the step count.",
      "The Week 6 PCA example has variances 9, 4, and 1 along q₁, q₂ and q₃. Keep two coordinates to retain 9 + 4 = 13 of the total 9 + 4 + 1 = 14 variance. The covariance approximation is 9q₁q₁ᵀ + 4q₂q₂ᵀ.",
      "Whitening divides the three scores by 3, 2, and 1. A scale factor c multiplies a variance by c², so the new variances are 9 × (1/3)² = 1, 4 × (1/2)² = 1, and 1 × 1² = 1.",
      "For SVD, if AᵀA has eigenvalues 25, 9, and 4, the corresponding singular values are √25 = 5, √9 = 3, and √4 = 2.",
    ],
    question: "PCA produces uncorrelated scores with variances 9, 4, and 1. If a point has scores (6, −4, 1), what are its two retained PCA scores and its two whitened scores? Give the whitened variances.",
    answer: [
      "Keep the directions with variances 9 and 4 because they have the two largest eigenvalues. For this point the retained scores are (6, −4).",
      "The standard deviations in those directions are √9 = 3 and √4 = 2. Divide the coordinates to get (6/3, −4/2) = (2, −2).",
      "The variances scale by the squares of the coordinate multipliers. They become 9 × (1/3)² = 1 and 4 × (1/2)² = 1. The covariance between the two directions remains zero.",
    ],
  },
];

export const theoryTest = [
  {
    id: "exam-1",
    marks: 4,
    question: "Diagonalize A = [[4, 1], [2, 3]]. Show the characteristic equation, an eigenvector for each root, and your matching P and D. Verify AP = PD.",
    answer: [
      "Compute (4 − λ)(3 − λ) − 1 × 2 = 12 − 7λ + λ² − 2 = λ² − 7λ + 10. Set (λ − 5)(λ − 2) = 0 to find 5 and 2. [1 mark]",
      "For λ = 5, the first row of A − 5I gives −x + y = 0 and the second gives 2x − 2y = 0. Choose (1, 1). For λ = 2, both rows give 2x + y = 0. Choose (1, −2). [1 mark]",
      "Place the vectors in P = [[1, 1], [1, −2]] and use D = diag(5, 2). Since det(P) = −2 − 1 = −3, P is invertible. [1 mark]",
      "AP has columns (4 + 1, 2 + 3) = (5, 5) and (4 − 2, 2 − 6) = (2, −4). PD has columns 5(1, 1) and 2(1, −2), giving the same result. [1 mark]",
    ],
  },
  {
    id: "exam-2",
    marks: 4,
    question: "For B = [[2, 1], [0, 2]], find AM and GM for λ = 2 and decide diagonalizability. For A = [[2, 1], [1, 2]], show why it is symmetric and give Q and Λ for its spectral decomposition.",
    answer: [
      "For B, the determinant of B − λI is (2 − λ)², so AM(2) = 2. B − 2I has rows (0, 1) and (0, 0), hence rank 1 and GM(2) = 2 − 1 = 1. [1 mark]",
      "B has one independent eigenvector direction, along (1, 0). It needs two to be diagonalizable, so it fails the test. [1 mark]",
      "Aᵀ = A because the off-diagonal entries are both 1. The characteristic determinant is (2 − λ)² − 1 = (λ − 3)(λ − 1). Directions for 3 and 1 are (1, 1) and (1, −1) from y = x and y = −x. [1 mark]",
      "The directions have dot product 0 and length √2 each. Divide by √2 to get Q = (1/√2)[[1, 1], [1, −1]]. With Λ = diag(3, 1), A = QΛQᵀ. [1 mark]",
    ],
  },
  {
    id: "exam-3",
    marks: 4,
    question: "If A = PDP⁻¹ with D = diag(3, 1), explain the cancellation that gives A², and find D², D³, det(A), and tr(A). In a separate system with eigenvalues 1.2 and 0.8, find the spectral radius and explain whether both directions approach zero.",
    answer: [
      "Write A² = (PDP⁻¹)(PDP⁻¹) = PD(P⁻¹P)DP⁻¹ = PD²P⁻¹. [1 mark]",
      "Raise each diagonal entry to each power. D² = diag(3², 1²) = diag(9, 1) and D³ = diag(3³, 1³) = diag(27, 1). [1 mark]",
      "Multiply the eigenvalues for det(A) = 3 × 1 = 3. Add them for tr(A) = 3 + 1 = 4. [1 mark]",
      "The spectral radius of the separate system is max(|1.2|, |0.8|) = 1.2. The 1.2 direction grows while the 0.8 direction decays, so the system is unstable. [1 mark]",
    ],
  },
  {
    id: "exam-4",
    marks: 4,
    question: "For quadratic loss with H = QΛQᵀ, derive the gradient descent update for one eigenvector coordinate and explain what its multiplier means. In a simplified linear RNN, explain why repeated steps can grow or shrink a component.",
    answer: [
      "The quadratic loss has gradient Hw, so wₜ₊₁ = wₜ − ηHwₜ = (I − ηH)wₜ. [1 mark]",
      "With zₜ = Qᵀwₜ, multiplying the update by Qᵀ yields zₜ₊₁ = (I − ηΛ)zₜ. Row i then gives zᵢ,ₜ₊₁ = (1 − ηλᵢ)zᵢ,ₜ. [1 mark]",
      "The size of that coordinate is multiplied by |1 − ηλᵢ| each step. It shrinks whenever this magnitude is below 1. [1 mark]",
      "In hₜ₊₁ = Whₜ, repeated substitution gives hₜ = Wᵗh₀. This scales an eigenvector component by λᵗ, so a magnitude above 1 grows and a magnitude below 1 shrinks. Powers of the transposed weight matrix carry the corresponding backward gradients. [1 mark]",
    ],
  },
  {
    id: "exam-5",
    marks: 4,
    question: "A covariance matrix has eigenvalues 9, 4, and 1. Explain what PCA keeps when reducing from three dimensions to two. Give the whitening formula and verify the two retained variances. Then find the singular values for a separate matrix A whose AᵀA has eigenvalues 25, 9, and 4.",
    answer: [
      "PCA projects centered points onto covariance eigenvectors. The eigenvalues give variance along the directions, so keep q₁ and q₂ for 9 and 4. This keeps 13 out of 14 variance in two coordinates. [1 mark]",
      "Use z′ = Λ⁻¹ᐟ²Qᵀ(x − μ), with only the retained columns of Q and their two eigenvalues. This centers x, rotates into PCA coordinates, then divides the scores by √9 = 3 and √4 = 2. [1 mark]",
      "Variance scales by the square of the score multiplier. The retained variances become 9 × (1/3)² = 1 and 4 × (1/2)² = 1. They remain uncorrelated. [1 mark]",
      "In A = UΣVᵀ, Σ contains the nonnegative singular values. Since σᵢ² equals the corresponding eigenvalue of AᵀA, take √25 = 5, √9 = 3, and √4 = 2. [1 mark]",
    ],
  },
];
