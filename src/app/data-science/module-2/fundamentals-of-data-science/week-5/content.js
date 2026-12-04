export { lab } from "./lab.js";
export { questions, examVisuals, exercise, tasks } from "./assessment.js";

const patients = [[59, 25.3, 101], [48, 31.2, 94], [72, 22.8, 118], [61, 29.6, 109]];

const lessons = [
  {
    id: "mathematical-representation",
    title: "Mathematical representation of data",
    theory: ["Machine learning represents numerical observations as vectors and datasets as matrices. This supports efficient operations, concise code, and a common representation across libraries."],
    options: [
      { label: "Speed", result: "Process groups of numbers efficiently", flow: [["Input", "Numerical rows"], ["Compute", "Matrix operations on CPUs or GPUs"]] },
      { label: "Compactness", result: "One operation can process many observations", flow: [["Manual loop", "Calculate a prediction for each row"], ["Matrix operation", "X @ weights"]] },
      { label: "Universality", result: "Vectors and matrices are common across libraries", flow: [["Examples", "NumPy · PyTorch · TensorFlow"]] },
    ],
    question: "Why do machine learning libraries arrange multiple observations in a matrix? Give three reasons.",
    solution: [["Speed", "CPUs and GPUs can process matrix operations efficiently."], ["Compactness", "One matrix operation can replace a loop over observations."], ["Universality", "Vectors and matrices are common across numerical libraries."]],
  },
  {
    id: "vectors",
    title: "Vectors and dot products",
    theory: ["A vector is an ordered list of numbers. In the patient example, each position represents one feature, and the vector has shape (3,). Subtraction works position by position. The dot product pairs each feature with its weight and adds the products, as in linear regression and neural networks."],
    formula: "a · b = a₁b₁ + a₂b₂ + … + aₙbₙ",
    options: [
      { label: "One patient", result: "Vector shape (3,)", matrices: [{ label: "Age · BMI · Blood pressure", rows: [patients[0]] }] },
      { label: "Subtract two patients", result: "[11, −5.9, 7]", flow: [["Age", "59 − 48 = 11"], ["BMI", "25.3 − 31.2 = −5.9"], ["Blood pressure", "101 − 94 = 7"]] },
      { label: "Apply weights", result: "5.90 + 63.25 + 30.30 = 99.45", flow: [["Age × 0.1", "59 × 0.1 = 5.90"], ["BMI × 2.5", "25.3 × 2.5 = 63.25"], ["BP × 0.3", "101 × 0.3 = 30.30"]], explanation: "The Week 5 notebook and the calculation give 99.45. The theory slide prints 99.05." },
    ],
    question: "Using [2, 4, 6] and [1, 3, 5], find the difference and dot product.",
    solution: [["Subtract", "(2 − 1, 4 − 3, 6 − 5) = (1, 1, 1).", { flow: [["First", "2 − 1 = 1"], ["Second", "4 − 3 = 1"], ["Third", "6 − 5 = 1"]] }], ["Multiply and sum", "(2 × 1) + (4 × 3) + (6 × 5) = 2 + 12 + 30 = 44.", { flow: [["Pair products", "2, 12, 30"], ["Add", "2 + 12 + 30 = 44"]] }]],
  },
  {
    id: "matrices",
    title: "Matrices and labelled tables",
    theory: ["A matrix arranges numbers in two dimensions. For this dataset, a row is an observation and a column is a feature. A NumPy array uses positional indexing for computation. A Pandas DataFrame can label rows and columns for analysis. A heatmap maps a cell’s numerical value to a colour."],
    options: [
      { label: "Four patients", result: "4 observations × 3 features = shape (4, 3)", matrices: [{ label: "Age · BMI · Blood pressure", rows: patients }] },
      { label: "Select the BMI column", result: "One value from each patient", matrices: [{ label: "BMI highlighted", rows: patients, active: [1, 4, 7, 10] }], flow: [["NumPy", "X[:, 1]"], ["Pandas", 'df["bmi"]']] },
      { label: "Read a heatmap", result: "Each cell keeps its row and column", flow: [["Pick a cell", "Patient 1, BMI = 25.3"], ["Read the scale", "The colourbar maps 25.3 to a colour"]] },
    ],
    question: "What is the shape of the four-patient matrix, and what does the second column represent?",
    solution: [["Count rows", "There are four patients, so there are four rows."], ["Count columns", "There are three measurements per patient, so the shape is (4, 3). The second column contains BMI for each patient."]],
  },
  {
    id: "features-and-target",
    title: "Feature matrix X and target vector y",
    theory: ["X holds the independent variables used as inputs and is generally two-dimensional. y holds the dependent variable the model should predict, with one target per observation in this course example."],
    options: [
      { label: "Diabetes dataset", result: "442 patients", flow: [["X · patient measurements", "(442, 10)"], ["y · disease progression", "(442,)"]] },
      { label: "Student example", result: "Count samples first and input columns second", flow: [["X · 500 students and 6 features", "(500, 6)"], ["y · one score per student", "(500,)"]] },
    ],
    question: "If 500 students each have six input features and one target, what are the shapes of X and y?",
    solution: [["Build X", "500 rows for students × 6 columns for input features gives (500, 6)."], ["Build y", "There is one target value per student in a 1D vector of shape (500,)."]],
  },
  {
    id: "transpose",
    title: "Matrix transpose",
    theory: ["A transpose switches each row into a column, preserving the order inside each row. The shape changes from (rows, columns) to (columns, rows). The course mentions applications in linear regression, PCA, and neural network backpropagation."],
    formula: "(Aᵀ)ᵢⱼ = Aⱼᵢ",
    options: [
      { label: "Follow row 1", result: "[2, 4, 6] becomes column 1", matrices: [{ label: "A · (2, 3)", rows: [[2, 4, 6], [1, 3, 5]], active: [0, 1, 2] }, { label: "Aᵀ · (3, 2)", rows: [[2, 1], [4, 3], [6, 5]], active: [0, 2, 4] }] },
      { label: "Follow row 2", result: "[1, 3, 5] becomes column 2", matrices: [{ label: "A · (2, 3)", rows: [[2, 4, 6], [1, 3, 5]], active: [3, 4, 5] }, { label: "Aᵀ · (3, 2)", rows: [[2, 1], [4, 3], [6, 5]], active: [1, 3, 5] }] },
    ],
    question: "Transpose the matrix with rows [2, 4, 6] and [1, 3, 5]. Give the new rows and shape.",
    solution: [["Pair the columns", "The original columns are [2, 1], [4, 3], and [6, 5]. They become the rows of the transpose."], ["Count dimensions", "There are now three rows with two entries each, so the shape is (3, 2)."]],
  },
  {
    id: "matrix-vector-product",
    title: "Matrix-vector multiplication",
    theory: ["Matrix-vector multiplication applies a dot product to each row using the same weights. The weights vector needs one entry for each feature column. The result has one prediction per observation. In NumPy, use X @ weights."],
    formula: "X (m, n) @ weights (n,) → predictions (m,)",
    options: [
      { label: "Row 1", result: "Prediction 1 = 16", flow: [["Row and weights", "[2, 4] · [2, 3]"], ["Multiply and add", "2 × 2 + 4 × 3 = 4 + 12 = 16"]] },
      { label: "Row 2", result: "Prediction 2 = 21", flow: [["Row and weights", "[3, 5] · [2, 3]"], ["Multiply and add", "3 × 2 + 5 × 3 = 6 + 15 = 21"]] },
      { label: "Row 3", result: "Prediction 3 = 18", flow: [["Row and weights", "[6, 2] · [2, 3]"], ["Multiply and add", "6 × 2 + 2 × 3 = 12 + 6 = 18"]] },
      { label: "Collect predictions", result: "[16, 21, 18]", flow: [["X", "(3, 2)"], ["Weights", "(2,)"], ["Predictions", "(3,)"]] },
    ],
    question: "X has 1,000 rows and five columns. Give the shapes of the weights and predictions, and explain why.",
    solution: [["Match the features", "Five features require five weights, so the shape is (5,)."], ["Count the predictions", "Each of the 1,000 rows produces one dot product, so the result has shape (1000,)."]],
  },
  {
    id: "relational-databases",
    title: "Relational databases",
    theory: ["A relational database stores structured data in named tables. A row is a record and a column is a field. A key can identify records and link tables. SQL selects and combines records, and numerical matrices are useful for mathematical computations on the resulting values."],
    options: [
      { label: "Store and query", result: "patients table", matrices: [{ label: "ID · Age · BMI · Blood pressure", rows: patients.slice(0, 3).map((row, index) => [index + 1, ...row]) }], explanation: "ID identifies the record. Age, BMI, and blood pressure are fields." },
      { label: "Compute", result: "Turn selected measurements into a numerical matrix", flow: [["SQLite", "Store and query records with SQL"], ["NumPy", "Calculate with rows of measurements"]] },
    ],
    question: "In the patients table, what does a row represent and what does the BMI column represent?",
    solution: [["Row", "A row represents one patient record."], ["Column", "BMI is one field with a value for each patient."]],
  },
  {
    id: "primary-key",
    title: "Primary keys",
    theory: ["A primary key is a column or combination of columns that uniquely identifies each record. The database enforces uniqueness, and other tables can refer to records through the key."],
    options: [
      { label: "Unique records", result: "Each patient has a distinct identifier", flow: [["ID 1", "Rahul"], ["ID 2", "Amit"], ["ID 3", "Priya"]] },
      { label: "Try a duplicate", result: "UNIQUE constraint failed", flow: [["Existing ID", "1"], ["New ID", "1"], ["Database", "Rejects the insert"]] },
    ],
    question: "The patients table already contains patient_id 10. What happens if a new record uses ID 10?",
    solution: [["Check the key", "The existing row already uses ID 10."], ["Apply uniqueness", "SQLite rejects the insert because the primary key must uniquely identify a record."]],
  },
  {
    id: "foreign-key-and-join",
    title: "Foreign keys and INNER JOIN",
    theory: ["A foreign key references a key in another table. In this example, each visit can refer to the same patient ID. An INNER JOIN returns one row for each matching pair. The Week 5 lab joins on patient_id. Its table definition illustrates the relationship without declaring a FOREIGN KEY constraint."],
    options: [
      { label: "Follow ID 1", result: "Rahul appears twice", flow: [["Parent record", "patients.patient_id = 1"], ["Matching visits", "Visit 101 · Clinic A, Visit 103 · Clinic C"]] },
      { label: "Follow ID 2", result: "Amit appears once", flow: [["Parent record", "patients.patient_id = 2"], ["Matching visit", "Visit 102 · Clinic B"]] },
      { label: "Follow ID 3", result: "Priya has no joined row", flow: [["Parent record", "patients.patient_id = 3"], ["Matching visits", "None"]], explanation: "An INNER JOIN keeps matching pairs." },
    ],
    question: "Rahul has two visits, Amit has one, and Priya has none. How many rows does an INNER JOIN return?",
    solution: [["Match the IDs", "Rahul contributes two rows and Amit contributes one. Priya has no matching visit.", { flow: [["Rahul", "2 matches"], ["Amit", "1 match"], ["Priya", "0 matches"]] }], ["Total the rows", "2 + 1 + 0 = 3 joined rows."]],
  },
];

export const topics = lessons.map(({ id, title, theory, formula, options, question, solution }) => ({
  id, title, theory, formula, question,
  example: options.map(({ result, flow, explanation }) =>
    [flow?.map(([label, value]) => `${label} — ${value}`).join(" → "), result, explanation].filter(Boolean).join(". ")
  ),
  answer: solution.map(([, explanation]) => explanation),
}));

export const explorations = Object.fromEntries(lessons.map(({ id, options }) => [
  id, { prompt: "Choose an example to see how the idea works.", options },
]));

export const answerVisuals = Object.fromEntries(lessons.map(({ id, solution }) => [
  id, { options: solution.map(([label, explanation, visual]) => ({ label, result: label, explanation, ...visual })) },
]));
