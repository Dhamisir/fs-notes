const exam = [
  ["Why do machine learning algorithms use vectors and matrices? Give three reasons.", [
    ["Speed and compactness", "CPUs and GPUs can perform matrix operations efficiently. One operation can also replace a loop over individual observations."],
    ["Universality", "Libraries such as NumPy, PyTorch, and TensorFlow share this numerical representation."],
  ]],
  ["Explain the difference between a vector and a matrix using the patient dataset.", [
    ["Vector", "One patient is represented by a vector such as [59, 25.3, 101]. Each position is one measurement."],
    ["Matrix", "Stack patient vectors as rows. Four patients with three measurements each produce a (4, 3) matrix."],
  ]],
  ["For a = [2, 4, 6] and b = [1, 3, 5], calculate a − b and a · b.", [
    ["Subtract", "[2 − 1, 4 − 3, 6 − 5] = [1, 1, 1]."],
    ["Dot product", "2 × 1 + 4 × 3 + 6 × 5 = 2 + 12 + 30 = 44.", { flow: [["Pair products", "2, 12, 30"], ["Sum", "2 + 12 + 30 = 44"]] }],
  ]],
  ["A dataset has 500 students, six inputs, and one target per student. Give the shapes of X and y and describe the rows and columns of X.", [
    ["Feature matrix", "X has shape (500, 6). Each row represents one student and each column represents one input feature."],
    ["Target vector", "y has 500 target values in one dimension, giving shape (500,)."],
  ]],
  ["Transpose the matrix with rows [2, 4, 6] and [1, 3, 5]. What is the new shape?", [
    ["Move columns into rows", "The transpose has rows [2, 1], [4, 3], and [6, 5].", { matrices: [{ label: "A", rows: [[2, 4, 6], [1, 3, 5]] }, { label: "Aᵀ", rows: [[2, 1], [4, 3], [6, 5]] }] }],
    ["Read the shape", "There are three rows with two entries each, so the transpose has shape (3, 2)."],
  ]],
  ["Calculate Xw for rows [2, 4], [3, 5], [6, 2] and weights w = [2, 3].", [
    ["Work row by row", "The first two dot products are 2 × 2 + 4 × 3 = 16 and 3 × 2 + 5 × 3 = 21.", { flow: [["Row 1", "4 + 12 = 16"], ["Row 2", "6 + 15 = 21"]] }],
    ["Finish the vector", "The third row gives 6 × 2 + 2 × 3 = 18. The predictions are [16, 21, 18].", { flow: [["Row 3", "12 + 6 = 18"], ["Stack predictions", "[16, 21, 18]"]] }],
  ]],
  ["X has shape (1000, 5). What are the shapes of the weights and the predictions? Why is this operation useful?", [
    ["Match columns", "The weights have shape (5,) because each of the five input features needs one weight."],
    ["Get predictions", "The result has shape (1000,). One matrix operation calculates one prediction per row."],
  ]],
  ["Explain primary and foreign keys using the patients and visits tables.", [
    ["Primary key", "patients.patient_id uniquely identifies a single patient record."],
    ["Foreign key", "visits.patient_id refers to the patient for that visit. Its value can repeat if a patient has multiple visits."],
  ]],
  ["The patients table already has patient_id 10. What happens if you insert another record with that ID? Why?", [
    ["Result", "SQLite rejects the insert with a uniqueness error."],
    ["Reason", "The primary key value 10 belongs to an existing patient and must remain unique."],
  ]],
  ["Students are Rahul (ID 1), Amit (ID 2), and Priya (ID 3). The enrollments list Python and SQL for ID 1 and Mathematics for ID 2. How many rows does the INNER JOIN return, who appears twice, and who is absent? Explain.", [
    ["Match by ID", "Rahul joins to Python and SQL. Amit joins to Mathematics, so the join returns three rows.", { flow: [["ID 1", "2 matches"], ["ID 2", "1 match"], ["Total", "3 rows"]] }],
    ["Check the unmatched ID", "Priya has no enrollment with ID 3, so an INNER JOIN produces no row for her."],
  ]],
];

export const questions = exam.map(([question, steps]) => [
  2, question, steps.map(([, explanation]) => `${explanation} [1 mark]`),
]);

export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation, visual]) => ({ label, result: label, explanation, ...visual })),
}));

export const exercise = `# Student     Hours studied   Practice tests
# Rahul       4               2
# Amit        6               3
# Priya       8               5
# Sneha       3               1`;

export const tasks = [
  [5, "Create the NumPy feature matrix X from the student data. Print its shape, its transpose, and the transpose shape."],
  [5, "Choose two weights. Use matrix-vector multiplication to predict a score for every student and print the predictions and their shape."],
  [5, "Create an in-memory SQLite database with students(student_id INTEGER PRIMARY KEY, name TEXT, major TEXT). Insert four students, display the table with Pandas, and catch the error caused by inserting a duplicate student ID."],
  [5, "Create enrollments(enrollment_id INTEGER PRIMARY KEY, student_id INTEGER, course TEXT). Insert multiple enrollments. Join by student_id to display student names, majors, and courses, then close the connection."],
];
