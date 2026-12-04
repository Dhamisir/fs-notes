export const lab = [
  ["Create vectors, subtract, and compute a dot product", "np.array() creates a numerical array. .shape reports its dimensions, subtraction pairs entries by position, and np.dot() multiplies paired values and adds the products.", `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import sqlite3

pd.set_option("display.precision", 3)
patient_1 = np.array([59, 25.3, 101])
patient_2 = np.array([48, 31.2, 94])
weights = np.array([0.1, 2.5, 0.3])

print(patient_1)
# [ 59.   25.3 101. ]
print(patient_1.shape)
# (3,)
print(patient_1 - patient_2)
# [11.  -5.9  7. ]
print(round(float(np.dot(patient_1, weights)), 2))
# 99.45`],
  ["Index a matrix, label it, and draw a heatmap", "Read X[row, column] with zero-based indexes. A colon selects every row or column. pd.DataFrame() adds column names, and imshow() maps values to colours using the scale shown by colorbar().", `X = np.array([
    [59, 25.3, 101],
    [48, 31.2, 94],
    [72, 22.8, 118],
    [61, 29.6, 109],
    [34, 20.1, 88],
])
print(X.shape)
# (5, 3)
print(X[0])
# [ 59.   25.3 101. ]
print(X[:, 0])
# [59. 48. 72. 61. 34.]
print(X[:, 1])
# [25.3 31.2 22.8 29.6 20.1]
print(X[0, 1])
# 25.3

columns = ["age", "bmi", "blood_pressure"]
df = pd.DataFrame(X, columns=columns)
print(df.head(2).to_string(index=False))
#  age  bmi  blood_pressure
# 59.0 25.3           101.0
# 48.0 31.2            94.0

plt.imshow(X, aspect="auto")
plt.colorbar()
plt.xticks(range(len(columns)), columns)
plt.xlabel("Features")
plt.ylabel("Patients")
plt.show()
# A 5 × 3 heatmap with a colour scale for the measurement values.`],
  ["Transpose and predict for every row", ".T swaps rows and columns. X @ weights applies the same weights to every row. The loop verifies the vector of predictions with one np.dot() at a time.", `print(X.T)
# [[ 59.   48.   72.   61.   34. ]
#  [ 25.3  31.2  22.8  29.6  20.1]
#  [101.   94.  118.  109.   88. ]]
print(X.T.shape)
# (3, 5)

predictions = X @ weights
print(predictions.round(2))
# [ 99.45 111.    99.6  112.8   80.05]
print(predictions.shape)
# (5,)
for patient in X:
    print(round(float(np.dot(patient, weights)), 2))
# 99.45, 111.0, 99.6, 112.8, 80.05 (one per line)`],
  ["Create an SQLite table and read it with Pandas", "sqlite3.connect() opens the temporary lab database in memory. cursor() provides execute() and executemany() for SQL. Placeholders bind values safely. commit() saves the changes within the connection, and read_sql_query() returns a DataFrame.", `conn = sqlite3.connect(":memory:")
cur = conn.cursor()
cur.execute("""
    CREATE TABLE patients (
        patient_id INTEGER PRIMARY KEY,
        age INTEGER,
        bmi REAL,
        blood_pressure INTEGER
    )
""")
patients_data = [(index, *row) for index, row in enumerate(X.tolist(), start=1)]
cur.executemany("INSERT INTO patients VALUES (?, ?, ?, ?)", patients_data)
conn.commit()

patients = pd.read_sql_query("SELECT * FROM patients ORDER BY patient_id", conn)
print(patients.to_string(index=False))
# patient_id  age  bmi  blood_pressure
#          1   59 25.3             101
#          2   48 31.2              94
#          3   72 22.8             118
#          4   61 29.6             109
#          5   34 20.1              88`],
  ["Test primary-key uniqueness", "Catch sqlite3.IntegrityError when the primary key is already present. The existing patient remains in the table.", `try:
    cur.execute("INSERT INTO patients VALUES (?, ?, ?, ?)", (1, 45, 24.0, 99))
    conn.commit()
except sqlite3.IntegrityError as error:
    print(error)
    conn.rollback()
# UNIQUE constraint failed: patients.patient_id`],
  ["Join patients to visits", "The matching patient_id values link the records. This table follows the notebook’s definition and leaves the foreign-key constraint undeclared. INNER JOIN keeps the four matches. close() releases the connection and clears this in-memory database.", `cur.execute("""
    CREATE TABLE visits (
        visit_id INTEGER PRIMARY KEY,
        patient_id INTEGER,
        clinic_name TEXT,
        visit_date TEXT
    )
""")
visits_data = [
    (1, 1, "Northside Clinic", "2026-01-10"),
    (2, 2, "Downtown Health", "2026-01-12"),
    (3, 1, "Northside Clinic", "2026-03-02"),
    (4, 4, "Downtown Health", "2026-02-20"),
]
cur.executemany("INSERT INTO visits VALUES (?, ?, ?, ?)", visits_data)
conn.commit()

query = """
    SELECT p.patient_id, p.age, p.bmi, v.clinic_name, v.visit_date
    FROM patients AS p
    INNER JOIN visits AS v ON p.patient_id = v.patient_id
    ORDER BY p.patient_id, v.visit_id
"""
print(pd.read_sql_query(query, conn).to_string(index=False))
# patient_id  age  bmi      clinic_name visit_date
#          1   59 25.3 Northside Clinic 2026-01-10
#          1   59 25.3 Northside Clinic 2026-03-02
#          2   48 31.2  Downtown Health 2026-01-12
#          4   61 29.6  Downtown Health 2026-02-20
conn.close()`],
];
