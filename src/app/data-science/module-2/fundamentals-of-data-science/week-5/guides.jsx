export const guides = {
  "mathematical-representation": {
    opening: "A clinic has age, BMI, and blood pressure in separate columns. If a program needs to score every patient, it helps to arrange those measurements so the same operation can run on every row.",
    definition: "A vector is a list of numbers in a fixed order. A matrix arranges rows of numbers into a grid. Using that shared layout helps numerical libraries work efficiently and lets one instruction express a calculation for many records.",
    worked: {
      title: "Arrange clinic records for a calculation",
      steps: [
        ["Choose a fixed column order", "Use age, BMI, and then blood pressure. The first patient becomes [59, 25.3, 101]."],
        ["Stack observations", "Put the next patient’s numbers in the same order, [48, 31.2, 94]. The table now has two rows and three columns."],
        ["Apply the same operation", "A matrix operation can apply the same scoring rule to every patient. CPUs and GPUs can process matrix operations efficiently, and NumPy, PyTorch, and TensorFlow all use numerical arrays."],
      ],
    },
    takeaway: "The course gives three reasons for representing data this way: speed, compact code, and a format shared across numerical libraries.",
    mistake: "If you switch the column order halfway through the dataset, the program may use a blood pressure value where it expects BMI.",
    practice: [
      ["Give three reasons to represent a dataset as a matrix.", "Matrix operations can run efficiently on CPUs and GPUs.", "They express repeated calculations compactly and use a representation shared by numerical libraries."],
      ["A row uses age, BMI, and blood pressure in that order. What does its second number mean?", "It is the patient’s BMI. The position tells you which measurement the number represents."],
      ["What does a row represent when you stack patients in a matrix?", "It represents one patient observation. Each column represents the same measurement across patients."],
      ["Why can a matrix operation simplify code that scores 100 patients?", "It can apply the same operation to all rows in a single expression instead of writing a loop over patients."],
    ],
  },
  vectors: {
    opening: "Two patient records list the same measurements. To see what changed, compare age with age, BMI with BMI, and blood pressure with blood pressure. To produce a weighted score, give each measurement its own multiplier.",
    definition: "A vector stores measurements in order. Subtraction computes a difference at each position. A dot product multiplies paired entries and adds the products into one number. The weights in a scoring rule control how much each feature contributes.",
    formula: {
      label: "Dot product",
      formula: (
        <math aria-label="a dot b equals a one times b one plus a two times b two, and so on">
          <mi>a</mi><mo>·</mo><mi>b</mi><mo>=</mo>
          <msub><mi>a</mi><mn>1</mn></msub><msub><mi>b</mi><mn>1</mn></msub><mo>+</mo>
          <msub><mi>a</mi><mn>2</mn></msub><msub><mi>b</mi><mn>2</mn></msub><mo>+</mo><mo>⋯</mo>
        </math>
      ),
    },
    worked: {
      title: "Compare two patients, then score the first",
      steps: [
        ["Subtract corresponding entries", "Subtract [48, 31.2, 94] from [59, 25.3, 101]. Age changes by 59 − 48 = 11, BMI by 25.3 − 31.2 = −5.9, and blood pressure by 101 − 94 = 7. The result is [11, −5.9, 7]."],
        ["Multiply by the matching weights", "Use [0.1, 2.5, 0.3] for age, BMI, and blood pressure. The products are 59 × 0.1 = 5.90, 25.3 × 2.5 = 63.25, and 101 × 0.3 = 30.30."],
        ["Add the products", "5.90 + 63.25 = 69.15. Add 30.30 to get 99.45. The notebook gives this value. The theory slide’s 99.05 is an arithmetic error."],
      ],
    },
    takeaway: "Pair entries by position. Subtracting produces a vector. Multiplying and summing produces one number, as in linear regression and neural-network calculations.",
    mistake: "Stopping at [5.90, 63.25, 30.30] gives the individual products. Add them to finish the dot product.",
    practice: [
      ["What is the shape of the patient vector [59, 25.3, 101]?", "It contains three values in one dimension, so its shape is (3,)."],
      ["Calculate [1, 3, 5] minus [2, 4, 6].", "Subtract in the requested order at each position: 1 − 2 = −1, 3 − 4 = −1, and 5 − 6 = −1.", "The result is [−1, −1, −1]."],
      ["Calculate the dot product of [2, 4, 6] and [1, 3, 5].", "Multiply the pairs: 2 × 1 = 2, 4 × 3 = 12, and 6 × 5 = 30.", "Add the products: 2 + 12 = 14, then 14 + 30 = 44."],
      ["If the BMI weight from the patient example is zero, what is the new score?", "The age and blood pressure products remain 5.90 and 30.30. The BMI product is 25.3 × 0 = 0.", "Add 5.90 + 0 + 30.30 = 36.20."],
    ],
  },
  matrices: {
    opening: "If you need everyone’s BMI, reading four patient records one by one is slow. Put every BMI in the same column and you can select all four values together.",
    definition: "A matrix is a two-dimensional grid of numbers. In the patient matrix, rows are patients and columns are measurements. NumPy uses positions to select entries, while a Pandas DataFrame can give the rows and columns meaningful labels.",
    comparison: {
      title: "Two ways to select the same measurement",
      columns: ["Representation", "How to select BMI"],
      rows: [
        ["NumPy array", "Select every row at column index 1 using X[:, 1]."],
        ["Pandas DataFrame", "Select the column named bmi."],
      ],
    },
    worked: {
      title: "Find the BMI column for four patients",
      steps: [
        ["Count the dimensions", "There are four patients and three measurements per patient. The shape is (4, 3), written as rows first, then columns."],
        ["Select the values", "Age is column 0 and BMI is column 1 in NumPy. Select column 1 across all rows to get [25.3, 31.2, 22.8, 29.6]."],
        ["See the same grid as colours", "The notebook uses plt.imshow() to draw a heatmap. Find the first row and the BMI column, then use the colourbar to interpret the cell’s colour. Its underlying value is still 25.3."],
      ],
    },
    takeaway: "Count observations down the rows and features across the columns. A heatmap changes how the values are displayed, while the positions stay the same.",
    mistake: "In NumPy, the second column has index 1. Column index 2 selects blood pressure in this example.",
    practice: [
      ["What is the shape after the lab adds a fifth patient with the same measurements?", "The extra patient adds one row. There are still three feature columns, so the shape is (5, 3)."],
      ["What does X[0, 1] select from the patient matrix?", "Row 0 is the first patient. Column 1 is BMI.", "Their intersection is 25.3."],
      ["Which NumPy selection gets every patient’s age?", "Use X[:, 0]. The colon includes every row and 0 selects the age column."],
      ["How can you read the value represented by a heatmap cell?", "Locate its row and column to identify the observation and feature.", "Read the colour against the chart’s colourbar, then check the number in the data if you need its exact value."],
    ],
  },
  "features-and-target": {
    opening: "Imagine giving a model a worksheet. The measurements are the clues, and the disease-progression score is the answer it learns to predict. Put those two parts in separate objects before training.",
    definition: "The feature matrix X contains the input measurements. The target vector y contains one answer for each observation in this example. The entries in y stay in the same patient order as the rows of X.",
    comparison: {
      title: "Read X and y in the diabetes example",
      columns: ["Object", "Contents", "Shape"],
      rows: [
        ["X", "Ten measurements for each of 442 patients", "(442, 10)"],
        ["y", "One progression score per patient", "(442,)"],
      ],
    },
    worked: {
      title: "Work out the shapes in a 500-student dataset",
      steps: [
        ["Count the rows", "A student is one observation. There are 500 students, so X has 500 rows."],
        ["Count the inputs per row", "Each student has six input features. X therefore has 500 rows and 6 columns, giving shape (500, 6)."],
        ["Count the answers separately", "There is one target score per student. Store 500 scores in a single ordered vector y with shape (500,)."],
      ],
    },
    takeaway: "X has one row per observation and one column per input feature. In this example y has one entry per observation.",
    mistake: "The target is a separate value. Six stated input features means six columns in X, even when the original table also has a target column.",
    practice: [
      ["A dataset has eight patients, three measurements each, and one outcome per patient. What are the shapes?", "X has 8 rows and 3 feature columns, so its shape is (8, 3).", "y has one outcome per row, so its shape is (8,)."],
      ["In the course’s diabetes example, what does an entry in y represent?", "It represents the disease-progression score for the patient in the matching row of X."],
      ["A table has six columns in total, and one column is the score to predict. How many columns are in X?", "Keep the score in y. Subtract the one target column from the six total columns: 6 − 1 = 5 features in X."],
      ["What goes wrong if you reorder the rows of X and leave y in its old order?", "The measurements and the answer may now refer to different patients.", "Reorder the outcomes and features together so each input still has the correct target."],
    ],
  },
  transpose: {
    opening: "You have two patient rows and three measurements. To see all ages together as the first row, turn the Age column into a row. Do the same for the other columns.",
    definition: "A transpose swaps rows and columns. A value in row i and column j moves to row j and column i. NumPy uses .T. The course lists applications in linear regression, PCA, and neural-network backpropagation.",
    formula: {
      label: "Transpose rule",
      formula: (
        <math aria-label="Entry i j of A transpose equals entry j i of A">
          <msub><mrow><mo>(</mo><msup><mi>A</mi><mi mathvariant="normal">T</mi></msup><mo>)</mo></mrow><mrow><mi>i</mi><mi>j</mi></mrow></msub>
          <mo>=</mo><msub><mi>A</mi><mrow><mi>j</mi><mi>i</mi></mrow></msub>
        </math>
      ),
    },
    worked: {
      title: "Turn a two-by-three matrix into a three-by-two matrix",
      steps: [
        ["Start with two rows", "The original rows are [2, 4, 6] and [1, 3, 5], giving shape (2, 3)."],
        ["Read the old columns from top to bottom", "The first column becomes [2, 1]. The second becomes [4, 3]. The third becomes [6, 5]."],
        ["Write those pairs as rows", "The transpose has rows [2, 1], [4, 3], and [6, 5]. Count three rows and two columns to get shape (3, 2)."],
      ],
    },
    takeaway: "Pick one entry and check that its row and column numbers swap. This verifies placement as well as shape.",
    mistake: "A matrix can have the correct new shape and still have misplaced values. The middle row of this transpose is [4, 3] in that order.",
    practice: [
      ["What shape does the five-patient lab matrix (5, 3) have after transposing?", "The three original columns become three rows. The five original rows become five columns, giving (3, 5)."],
      ["Transpose the matrix with rows [8, 3] and [4, 1].", "Read column 1 from top to bottom to get [8, 4].", "Read column 2 to get [3, 1]. These become the two rows."],
      ["Using row and column numbers starting at 1, where does an entry in row 2, column 3 move?", "The row and column numbers swap. It moves to row 3, column 2."],
      ["What do you get if you transpose a matrix twice?", "The first transpose swaps row and column positions.", "The second swaps them back, so you recover the original matrix."],
    ],
  },
  "matrix-vector-product": {
    opening: "A single dot product gives one patient score. If the clinic has hundreds of records, it can keep the same weights and score the entire list in one matrix operation.",
    definition: "Matrix-vector multiplication takes one dot product per row with the same weight vector. Use one weight per feature column. In NumPy, X @ weights returns one result per row.",
    formula: {
      label: "One prediction per row",
      formula: (
        <math aria-label="Prediction i equals row i of X dotted with w">
          <msub><mi>ŷ</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mo>·</mo><mi>w</mi>
        </math>
      ),
    },
    worked: {
      title: "Score three rows with two weights",
      steps: [
        ["Check that the inputs fit", "The three rows are [2, 4], [3, 5], and [6, 2]. Each has two entries, so the two weights [2, 3] fit."],
        ["Multiply and add for each row", "Row 1 gives 2 × 2 + 4 × 3 = 4 + 12 = 16. Row 2 gives 3 × 2 + 5 × 3 = 6 + 15 = 21. Row 3 gives 6 × 2 + 2 × 3 = 12 + 6 = 18."],
        ["Keep the scores in row order", "The result is [16, 21, 18] with shape (3,). The first score belongs to the first row and so on."],
      ],
    },
    takeaway: "For X of shape (m, n), use weights of shape (n,) and expect predictions of shape (m,).",
    mistake: "Matching the weights to the number of rows is backwards. Match weights to columns, then count rows to find the number of predictions.",
    practice: [
      ["Can you multiply an X of shape (4, 3) by a weight vector of shape (4,)?", "No. Each row has three features, so you need three weights.", "With shape (3,) for the weights, the result would have shape (4,)."],
      ["Find the score for row [5, 2] using weights [2, 3].", "Multiply in order: 5 × 2 = 10 and 2 × 3 = 6.", "Add 10 + 6 to get 16."],
      ["Use weights [1, 2] on rows [3, 4] and [5, 1]. Give the result and its shape.", "First row: 3 × 1 + 4 × 2 = 3 + 8 = 11.", "Second row: 5 × 1 + 1 × 2 = 5 + 2 = 7. The result [11, 7] has shape (2,)."],
      ["How could you check that X @ weights matches the slower loop approach?", "Compute one dot product for each row and collect the results in row order.", "Compare that list with the output of X @ weights."],
    ],
  },
  "relational-databases": {
    opening: "A clinic needs to look up a patient by ID and read their measurements. Later it wants to calculate scores for a group of patients. Those tasks use the same data in different forms.",
    definition: "A relational database stores data in named tables. A row is a record and a column is a field. A key identifies records and can help link tables. SQL queries retrieve the fields you need. A matrix arranges selected numerical values for calculation.",
    comparison: {
      title: "Choose the representation for the work",
      columns: ["Representation", "Job", "Clinic example"],
      rows: [
        ["Database table", "Store and query records", "Look up patient 1 using patient_id"],
        ["Matrix", "Calculate with numerical features", "Score rows of age, BMI, and blood pressure"],
      ],
    },
    worked: {
      title: "Turn a query result into a numerical row",
      steps: [
        ["Find the record", "In the patients table, patient_id 1 identifies the row containing age 59, BMI 25.3, and blood pressure 101."],
        ["Choose the measurements", "Query the three measurement fields used for the calculation. The patient ID can stay in the database for lookups."],
        ["Use the numbers in the agreed order", "Arrange the measurement values as [59, 25.3, 101]. Repeat for more patients to build a matrix."],
      ],
    },
    takeaway: "Use the database to store and retrieve patient records. Use selected values from those records for numerical work.",
    mistake: "A numeric patient ID is still an identifier. It does not describe a patient’s age, BMI, or blood pressure.",
    practice: [
      ["What is the difference between a table row and a column?", "A row gives the fields for one record. A column gives the same field for every record in the table."],
      ["Which value would you use to look up patient 1?", "Use patient_id = 1. It identifies the record even if another patient has the same measurements."],
      ["What would you select before calculating the weighted score from the earlier patient example?", "Select age, BMI, and blood pressure in the same order as the weights."],
      ["Which tool does the lab use to store/query records and which does it use for array calculations?", "SQLite stores and queries records. NumPy carries out the array calculations."],
    ],
  },
  "primary-key": {
    opening: "Two patients can have the same name. To find the right chart, give each one an ID that belongs to only one record.",
    definition: "A primary key is a column or a group of columns that uniquely identifies a record. A database enforces that uniqueness. Related tables can use the key to refer to the record.",
    worked: {
      title: "Try inserting an ID that already exists",
      steps: [
        ["Start with the patients table", "ID 1 belongs to Rahul, ID 2 to Amit, and ID 3 to Priya. The primary key is patient_id."],
        ["Try adding a fourth patient with ID 1", "The database checks patient_id. The value 1 is already used, even if the new row has a different name."],
        ["Read the error", "SQLite rejects the insert with a UNIQUE constraint failed error. The existing patient record remains in the table."],
      ],
    },
    takeaway: "The key identifies a record even when another field has the same value in several rows.",
    mistake: "Changing a new patient’s name does not fix a duplicate patient_id. Give the new record an unused ID.",
    practice: [
      ["Can two rows share a name when patient_id is the primary key?", "Yes. The uniqueness rule applies to patient_id. Two patients can have the same name if their IDs differ."],
      ["What happens when you try to insert patient_id 10 and ID 10 already exists?", "SQLite rejects the insert because it would reuse the primary key.", "The original record still has ID 10."],
      ["Why use patient_id to link a visit rather than the patient’s name?", "The ID identifies one patient. A name can match multiple patient records."],
      ["Which column is the better key in the visits table, visit_id or patient_id?", "Choose visit_id to identify a visit.", "A patient can have multiple visits, so patient_id can repeat in that table."],
    ],
  },
  "foreign-key-and-join": {
    opening: "Rahul visits a clinic twice. Keep his name in the patients table once. Both visit records can refer to his patient ID, and a query can match them when you need his visit history.",
    definition: "A foreign key points to a key in another table. In this example, visits.patient_id refers to patients.patient_id. An INNER JOIN returns one row for each matching pair. The Week 5 lab uses matching IDs to demonstrate the relationship, with no declared FOREIGN KEY constraint in visits.",
    comparison: {
      title: "The two IDs have different jobs",
      columns: ["Field", "Job"],
      rows: [
        ["patients.patient_id", "Uniquely identifies a patient"],
        ["visits.patient_id", "Identifies the patient for the visit and can repeat"],
        ["visits.visit_id", "Uniquely identifies a visit"],
      ],
    },
    worked: {
      title: "Join patients and visits by matching IDs",
      steps: [
        ["Match Rahul’s ID", "Patient 1 matches visit 101 at Clinic A and visit 103 at Clinic C. These produce two output rows."],
        ["Check the other patients", "Patient 2, Amit, matches visit 102 at Clinic B. Patient 3, Priya, has no matching visit."],
        ["Count the matches", "Add 2 + 1 + 0 = 3 joined rows. Rahul appears twice, Amit appears once, and Priya is absent from the result."],
      ],
    },
    takeaway: "Count matching pairs to find the number of joined rows. The lab’s join condition compares patient IDs across the two tables.",
    mistake: "Seeing Rahul twice in this result does not mean a duplicate patient was inserted. Each row describes a different matched visit.",
    practice: [
      ["Why can visits.patient_id repeat while patients.patient_id must be unique?", "A patient appears once in the patients table under their primary key.", "Each visit has its own visit_id and can refer to the same patient."],
      ["Which columns should the JOIN condition compare in the clinic example?", "Compare patients.patient_id with visits.patient_id. Both hold the patient identifier."],
      ["What would the row count be if Priya had one matching visit?", "Rahul still contributes 2 rows and Amit contributes 1.", "Add Priya’s new match: 2 + 1 + 1 = 4 rows."],
      ["Does writing a JOIN on patient_id enforce a foreign-key constraint in the lab?", "The JOIN compares values when the query runs.", "A declared and enabled foreign-key constraint is what would enforce valid references when records are written."],
    ],
  },
};
