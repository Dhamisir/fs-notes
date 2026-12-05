export const lab = [
  ["1. Create the employee dataset", "The seeded simulation creates 200 employee records, then adds missing values, extreme values, copied rows and inconsistent country codes. The random assignments of missing ages do not depend on another observed variable.", `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy import stats

np.random.seed(42)
n = 200
departments = ["Engineering", "Marketing", "Sales", "HR", "Finance"]
countries = ["US", "UK", "IN", "DE", "CA"]

raw = pd.DataFrame({
    "emp_id": range(1001, 1001 + n),
    "name": [f"Employee_{i}" for i in range(n)],
    "age": np.random.randint(22, 60, n).astype(float),
    "salary": np.random.normal(70000, 15000, n).round(2),
    "department": np.random.choice(departments, n),
    "country": np.random.choice(countries, n),
    "join_date": pd.date_range("2015-01-01", periods=n, freq="7D"),
    "rating": np.random.choice(
        ["Low", "Medium", "High"], n, p=[0.2, 0.5, 0.3]
    ),
})

for column, count in [("salary", 20), ("age", 12), ("rating", 8)]:
    raw.loc[np.random.choice(n, count, replace=False), column] = np.nan
raw.loc[5, "age"] = 195
raw.loc[42, "salary"] = 950000
raw.loc[78, "salary"] = -3000
raw = pd.concat([raw, raw.iloc[[10, 25, 60]]], ignore_index=True)
raw.loc[np.random.choice(n, 10, replace=False), "country"] = np.random.choice(
    ["usa", "united states", "U.S.", "u.k.", "GBR"], 10
)
raw.loc[15, "join_date"] = pd.NaT
print(raw.shape)
# (203, 8)
print(raw.head()[["emp_id", "age"]])
# First row: emp_id 1001, age 50.0`],
  ["2. Audit quality", "A Boolean mean is the proportion of True values. With axis=1, any() checks each row across columns. isin() tests membership and ~ reverses the mask. A plausible range alone cannot establish accuracy.", `missing = raw.isna()
report = pd.DataFrame({
    "missing_count": missing.sum(),
    "missing_pct": missing.mean() * 100,
    "complete_pct": (1 - missing.mean()) * 100,
})
print(report.round(2))
# Salary: 20 missing, 9.85% missing, 90.15% complete.
# Age: 13 missing, 6.40% missing, 93.60% complete.
print("Rows with a missing value:", missing.any(axis=1).sum())
# Rows with a missing value: 38

age = raw["age"]
salary = raw["salary"]
print("Invalid ages:", raw.loc[(age < 18) | (age > 120), "age"].tolist())
print("Negative salaries:", salary[salary < 0].tolist())
print("Extreme salaries:", salary[salary > 500000].tolist())
print("Missing joining dates:", missing["join_date"].sum())
# Invalid ages: [195.0]
# Negative salaries: [-3000.0]
# Extreme salaries: [950000.0]
# Missing joining dates: 1

country_map = {
    "usa": "US", "united states": "US", "U.S.": "US",
    "u.k.": "UK", "GBR": "UK",
}
print(raw["country"].value_counts())
print(raw.loc[~raw["country"].isin(countries), "country"].unique())
print(sorted(raw["country"].replace(country_map).unique()))
# Standardized codes: ['CA', 'DE', 'IN', 'UK', 'US']

valid_ratings = ["Low", "Medium", "High"]
rating = raw["rating"]
print("Invalid ratings:", (rating.notna() & ~rating.isin(valid_ratings)).sum())
print("Invalid departments:", (~raw["department"].isin(departments)).sum())
print("Duplicate employee IDs:", raw["emp_id"].duplicated().sum())
# Invalid ratings: 0
# Invalid departments: 0
# Duplicate employee IDs: 3

missing_pct = report["missing_pct"]
missing_pct[missing_pct > 0].plot(kind="bar")
plt.axhline(5, linestyle="--", label="5%")
plt.axhline(30, linestyle="--", label="30%")
plt.ylabel("Missing percentage")
plt.legend()
plt.show()
# Output: one bar per column with missing data.
# Dashed lines show the 5% and 30% course guidelines.`],
  ["3. Compare duplicates and noise", "Compare repeated IDs with repeated full records. Use keep=False to see all occurrences and reset the index after removal. The noise experiment fits a line before and after corrupting three values.", `print("Exact duplicate rows:", raw.duplicated().sum())
print(raw.loc[raw.duplicated(keep=False), ["emp_id", "country"]])
df_deduped = raw.drop_duplicates().reset_index(drop=True)
print("Remaining rows:", len(df_deduped))
# Exact duplicate rows: 3. Remaining rows: 200.

np.random.seed(7)
x = np.linspace(0, 10, 100)
y_true = 3 * x + 5
y_noisy = y_true + np.random.normal(0, 8, 100)
y_corrupt = y_noisy.copy()
y_corrupt[[10, 35, 70]] = [200, -50, 180]

for observed, title in [(y_noisy, "Noise"), (y_corrupt, "Corrupted values")]:
    plt.figure()
    plt.scatter(x, observed)
    plt.plot(x, y_true, label="True relationship")
    fitted = np.poly1d(np.polyfit(x, observed, 1))
    plt.plot(x, fitted(x), label="Fitted line")
    plt.title(title)
    plt.legend()
    plt.show()
# Output: noisy points scatter around the true line.
# The three corrupted values can pull the fitted line.`],
  ["4. Flag salary outliers", "Drop missing salaries from the input series before computing SciPy Z-scores. The masks flag observations. The plots show separate visual views of the same data.", `salary = df_deduped["salary"].dropna()
z = np.abs(stats.zscore(salary))
print("Z-score flags:", salary[z > 3].tolist())
# Z-score flags: [950000.0]

q1, q3 = salary.quantile([0.25, 0.75])
iqr = q3 - q1
lower = q1 - 1.5 * iqr
upper = q3 + 1.5 * iqr
print("Fences:", round(lower, 2), round(upper, 2))
print("IQR flags:", salary[(salary < lower) | (salary > upper)].tolist())
# Fences: 25437.01 and 116008.52
# Flags: 950000.0, -3000.0, 117805.5, 19538.57

plt.figure()
plt.boxplot(salary)
plt.title("Salary box plot")
plt.show()

plt.figure()
plt.hist(salary, bins=30)
for fence in (lower, upper):
    plt.axvline(fence, linestyle="--")
plt.title("Salary distribution")
plt.show()

plt.figure()
plt.scatter(range(len(salary)), salary)
plt.title("Salary by position")
plt.show()
# Output: box plot shows extreme points, histogram shows
# the spread, scatter plot reveals isolated salaries.`],
  ["5. Compare missing-data treatments", "Use the course’s working-data filters while retaining missing values for comparison. transform() aligns each department’s imputed salaries with the original rows. Create the flag before filling salaries.", `age = df_deduped["age"]
salary = df_deduped["salary"]
df_base = df_deduped.loc[
    (age.isna() | age.between(18, 80))
    & (salary.isna() | ((salary > 0) & (salary < 300000)))
].reset_index(drop=True)

df_deletion = df_base.dropna(subset=["salary"])
salary = df_base["salary"]
df_mean = df_base.assign(salary=salary.fillna(salary.mean()))
df_median = df_base.assign(salary=salary.fillna(salary.median()))
df_group = df_base.assign(salary=df_base.groupby("department")["salary"].transform(
    lambda group: group.fillna(group.median())
))
df_flagged = df_mean.assign(salary_missing=salary.isna().astype(int))
print("Rows before and after deletion:", len(df_base), len(df_deletion))
# Rows before and after deletion: 197 177
print("Missing salaries after group median:", df_group["salary"].isna().sum())
# Missing salaries after group median: 0
# A flag of 1 identifies a salary that was missing before filling.`],
  ["6. Build a cleaning pipeline and audit log", "Copy the original data, remove exact duplicates, turn invalid values into missing values, standardize country codes, flag missing salaries, and fill them by department. The course pipeline uses different age and salary boundaries from the earlier comparison.", `def clean_pipeline(df_raw):
    df = df_raw.copy()
    audit = {"initial_shape": df.shape, "missing_before": df.isna().sum().to_dict()}
    audit["exact_duplicates"] = int(df.duplicated().sum())
    df = df.drop_duplicates().reset_index(drop=True)

    bad_age = (df["age"] < 18) | (df["age"] > 100)
    bad_salary = (df["salary"] < 0) | (df["salary"] > 500000)
    audit["invalid_ages"] = int(bad_age.sum())
    audit["flagged_salaries"] = int(bad_salary.sum())
    df.loc[bad_age, "age"] = np.nan
    df.loc[bad_salary, "salary"] = np.nan
    df["country"] = df["country"].replace(country_map)
    df["salary_was_missing"] = df["salary"].isna().astype(int)
    df["salary"] = df.groupby("department")["salary"].transform(
        lambda group: group.fillna(group.median())
    )
    df["age"] = df["age"].fillna(df["age"].median())
    df["rating"] = df["rating"].fillna(df["rating"].mode()[0])

    audit["final_shape"] = df.shape
    audit["missing_after"] = df.isna().sum().to_dict()
    return df, audit

cleaned, audit = clean_pipeline(raw)
print(audit["initial_shape"], audit["final_shape"])
print(audit["missing_after"])
# Shape: (203, 8) → (200, 9)
# Missing age, salary and rating are filled.
# join_date still has 1 missing value.`],
];
