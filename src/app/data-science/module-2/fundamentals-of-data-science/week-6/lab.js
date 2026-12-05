export const lab = [
  ["Set up and create the visitor dataset", "Predict purchased using age, time, pages viewed, traffic source, and device type. NumPy generates repeatable synthetic records with a seed. randint() samples integers, normal() generates time values, poisson() generates counts, choice() selects categories, and clip() gives time and pages a minimum of 1.", `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

np.random.seed(42)
n_rows = 80
ages = np.random.randint(18, 60, size=n_rows)
time_on_site = np.random.normal(8, 3, size=n_rows).clip(1, None)
pages_viewed = np.random.poisson(5, size=n_rows).clip(1, None)
traffic_sources = np.random.choice(
    ["Ads", "Search", "Email", "Direct"], size=n_rows
)
device_types = np.random.choice(["Mobile", "Desktop", "Tablet"], size=n_rows)

score = (
    0.3 + 0.01 * (ages - 30)
    + 0.03 * (time_on_site - 8)
    + 0.04 * (pages_viewed - 5)
)
purchase_prob = 1 / (1 + np.exp(-score))
data = pd.DataFrame({
    "age": ages,
    "time_on_site_minutes": time_on_site.round(1),
    "pages_viewed": pages_viewed,
    "traffic_source": traffic_sources,
    "device_type": device_types,
    "purchased": (np.random.rand(n_rows) < purchase_prob).astype(int),
})
data.loc[3, "age"] = np.nan
data.loc[10, "time_on_site_minutes"] = np.nan
data.loc[20, "traffic_source"] = np.nan
print(data.shape)
# (80, 6)`],
  ["Round-trip the CSV and check the data", "to_csv(index=False) saves rows without writing a separate index column. read_csv() loads them back. info() shows data types and non-null counts, describe() summarises numeric values, and value_counts() shows frequency. dropna=False includes missing entries.", `from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    csv_path = Path(directory) / "visitors.csv"
    data.to_csv(csv_path, index=False)
    data = pd.read_csv(csv_path)

print(data.shape)
# (80, 6)
data.info()
# 80 rows, six columns. Age, time, and traffic source each have 79 values.
print(data.describe().loc["count"].astype(int).to_dict())
# {'age': 79, 'time_on_site_minutes': 79, 'pages_viewed': 80, 'purchased': 80}
print(data.isna().sum().to_dict())
# {'age': 1, 'time_on_site_minutes': 1, 'pages_viewed': 0,
#  'traffic_source': 1, 'device_type': 0, 'purchased': 0}
print(data["traffic_source"].value_counts(dropna=False))
# Search 23, Email 20, Direct 19, Ads 17, missing 1
print(data["purchased"].value_counts())
# Purchased 49, did not purchase 31`],
  ["Explore distributions and purchase rates", "Study one variable using a histogram or category counts. Use groupby().mean() to compare buyers and non-buyers and compute group purchase rates. When the target is binary, a group with three purchases in five visits has mean 3 ÷ 5 = 0.60.", `numeric_cols = ["age", "time_on_site_minutes", "pages_viewed"]
categorical_cols = ["traffic_source", "device_type"]

fig, axes = plt.subplots(1, len(numeric_cols), figsize=(15, 4))
for ax, column in zip(axes, numeric_cols):
    ax.hist(data[column].dropna(), bins=10)
    ax.set(xlabel=column, ylabel="Count", title=column)
plt.tight_layout()
plt.show()
# Three histograms show age, time, and pages viewed.

for column in categorical_cols:
    print(data[column].value_counts(dropna=False))
# Traffic counts as above. Device: Mobile 29, Desktop 28, Tablet 23.
print(data.groupby("purchased")[numeric_cols].mean().round(2))
# purchased    age   time_on_site_minutes   pages_viewed
# 0          38.52                   7.45           4.32
# 1          38.17                   8.37           5.47
print(data.groupby("device_type")["purchased"].mean().sort_values(
    ascending=False
).round(2))
# Mobile 0.69, Desktop 0.68, Tablet 0.43
print(data.groupby("traffic_source")["purchased"].mean().round(2))
# Ads 0.59, Direct 0.58, Email 0.70, Search 0.61`],
  ["Clean data and engineer features", "Check duplicated() before removing confirmed duplicates. Keep the original with copy(), fill missing numerical entries with the median, and use the mode for the missing category. The three indicator features convert conditions into 0 or 1 with astype(int).", `print(data.duplicated().sum())
# 0
clean_data = data.copy()

for column in ["age", "time_on_site_minutes"]:
    clean_data[column] = clean_data[column].fillna(clean_data[column].median())
clean_data["traffic_source"] = clean_data["traffic_source"].fillna(
    clean_data["traffic_source"].mode().iloc[0]
)
print(clean_data.isna().sum().sum())
# 0 missing entries

fe_data = clean_data.copy()
fe_data["is_heavy_reader"] = (fe_data["pages_viewed"] >= 6).astype(int)
fe_data["is_mobile"] = (fe_data["device_type"] == "Mobile").astype(int)
fe_data["long_visit"] = (fe_data["time_on_site_minutes"] >= 10).astype(int)
print(fe_data[["is_heavy_reader", "is_mobile", "long_visit"]].head(3).values.tolist())
# [[1, 0, 0], [1, 0, 0], [1, 0, 0]]`],
  ["Encode categories and split the dataset", "get_dummies() creates numeric indicators. drop_first=True uses an all-zero pattern for the omitted category. random_state repeats the split and stratify preserves similar class proportions. This block follows the Week 6 notebook order. For an unbiased production evaluation, fit imputation and encoding on the training data only.", `from sklearn.model_selection import train_test_split

X = fe_data.drop(columns="purchased")
y = fe_data["purchased"]
X_encoded = pd.get_dummies(X, columns=categorical_cols, drop_first=True)

X_train, X_test, y_train, y_test = train_test_split(
    X_encoded, y, test_size=0.2, random_state=42, stratify=y
)
print(X_train.shape, X_test.shape)
# (64, 11) (16, 11)`],
  ["Train Logistic Regression and predict", "Logistic Regression is a classifier here. fit() learns from X_train and y_train, predict() returns classes, and predict_proba()[:, 1] selects the probability of purchase. max_iter sets the maximum optimiser iterations.", `from sklearn.linear_model import LogisticRegression

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)
y_pred = model.predict(X_test)
y_proba = model.predict_proba(X_test)[:, 1]

print(y_pred[:4].tolist())
# [1, 0, 1, 0]
print(y_proba[:4].round(2).tolist())
# [0.57, 0.38, 0.83, 0.25]`],
  ["Evaluate the predictions and record findings", "Accuracy is correct predictions divided by total predictions. Precision asks how many positive predictions were correct. Recall asks how many actual positives were found. F1 balances precision and recall, and support counts actual rows per class. The confusion matrix has actual classes down the rows and predicted classes across the columns. Its rows are [true negatives, false positives] and [false negatives, true positives]. Record patterns, test results, and possible improvements in Markdown.", `from sklearn.metrics import accuracy_score, classification_report, ConfusionMatrixDisplay

print(round(accuracy_score(y_test, y_pred), 3))
# 0.375
print(classification_report(y_test, y_pred, zero_division=0))
# Class 1: precision 0.50, recall 0.40, F1 0.44, support 10
display = ConfusionMatrixDisplay.from_predictions(y_test, y_pred)
print(display.confusion_matrix)
# [[2 4]
#  [6 4]]
# Accuracy = (2 + 4) / 16 = 0.375
plt.title("Confusion Matrix — Logistic Regression")
plt.show()
# Report the test results and which features appear related to purchase.
# Record next steps, such as improved cleaning or additional features.`],
];
