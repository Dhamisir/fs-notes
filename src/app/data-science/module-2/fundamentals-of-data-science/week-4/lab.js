export const lab = [
  ["Create, load, and inspect data", "Use the Week 4 practice dataset below. The commented lines show the notebook’s optional CSV workflow in Google Colab. head() previews five rows, shape counts rows and columns, columns lists their names, and info() summarises data types and non-null counts.", `import pandas as pd

# Optional Colab workflow for the original bank dataset:
# from google.colab import files
# files.upload()  # Select bank-full.csv.
# bank = pd.read_csv("bank-full.csv", sep=";")

data = {
    "Age": [22, 25, 28, 30, 32, 35, 38, 40, 43, 45],
    "Experience": [1, 3, 5, 6, 8, 10, 12, 15, 18, 20],
    "Experience_Months": [12, 36, 60, 72, 96, 120, 144, 180, 216, 240],
    "Skill_Score": [45, 60, 55, 75, 70, 85, 80, 90, 85, 95],
    "Salary": [20000, 30000, 35000, 45000, 50000,
               65000, 70000, 85000, 95000, 110000],
}
df = pd.DataFrame(data)

print(df.head().to_string(index=False))
# Age  Experience  Experience_Months  Skill_Score  Salary
#  22           1                 12           45   20000
#  25           3                 36           60   30000
#  28           5                 60           55   35000
#  30           6                 72           75   45000
#  32           8                 96           70   50000
print(df.shape, df.columns.tolist())
# (10, 5) ['Age', 'Experience', 'Experience_Months', 'Skill_Score', 'Salary']
df.info()
# 10 entries, 5 integer columns, and 10 non-null values per column.`],
  ["Split features and target, then view the matrix", "Salary is last in this dataset, so columns[-1] selects it. drop() removes Salary from the input columns. Selecting df[target] gives a one-dimensional Series. .values gives arrays.", `target = df.columns[-1]
X = df.drop(columns=[target])
y = df[target]

X_matrix = X.values
y_array = y.values
print(X_matrix.shape, y_array.shape)
# (10, 4) (10,)
print(X_matrix[:3])
# [[22  1 12 45]
#  [25  3 36 60]
#  [28  5 60 55]]
print(y_array[:3])
# [20000 30000 35000]`],
  ["Calculate covariance and correlation", "A Series method compares two columns. The DataFrame methods compare every column pair. Read the Salary column of the correlation matrix to compare linear relationships with the target.", `print(round(df["Experience"].cov(y), 2))
# 189000.0
covariances = df.cov()
print(covariances.shape, round(covariances.loc["Age", "Salary"], 2))
# (5, 5) 226777.78

correlations = df.corr()
print(round(df["Experience"].corr(y), 3))
# 0.997
print(correlations["Salary"].round(3).to_dict())
# {'Age': 0.991, 'Experience': 0.997, 'Experience_Months': 0.997,
#  'Skill_Score': 0.926, 'Salary': 1.0}`],
  ["Visualise and check feature overlap", "The heatmap shows feature-to-feature correlation. Experience_Months is Experience multiplied by 12, so the two columns have perfect positive correlation.", `import matplotlib.pyplot as plt
import seaborn as sns

feature_corr = X.corr()
print(round(feature_corr.loc["Experience", "Experience_Months"], 3))
# 1.0
sns.heatmap(feature_corr, annot=True, fmt=".2f", cmap="coolwarm",
            vmin=-1, vmax=1)
plt.tight_layout()
plt.show()
# The Experience and Experience_Months cells read 1.00.`],
  ["Calculate VIF and remove a redundant feature", "add_constant() adds an intercept. VIF uses each feature column in turn and excludes the intercept from the reported scores. For the two perfectly dependent columns, VIF is infinite in theory. Software may report a very large value or warn about the exact dependence because of floating-point rounding.", `from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.tools.tools import add_constant

X_vif = add_constant(X)
for index in range(1, X_vif.shape[1]):
    vif = variance_inflation_factor(X_vif.values, index)
    print(X_vif.columns[index], f"{vif:.3g}")
# Example output:
# Age 121
# Experience 1e+15
# Experience_Months 1e+15
# Skill_Score 9.36

X_clean = X.drop(columns=["Experience_Months"])
print(X_clean.columns.tolist())
# ['Age', 'Experience', 'Skill_Score']`],
  ["Rank features with Random Forest", "fit() trains on X and y. feature_importances_ provides a score for each feature in X order. Sort the scores to see which ones the model used most.", `from sklearn.ensemble import RandomForestRegressor

model = RandomForestRegressor(random_state=42).fit(X, y)
importance = pd.Series(model.feature_importances_, index=X.columns)
print(importance.sort_values(ascending=False).round(3).to_string())
# Experience           0.295
# Age                  0.272
# Experience_Months    0.241
# Skill_Score          0.193
importance.sort_values().plot(kind="barh")
plt.tight_layout()
plt.show()
# Experience has the longest bar in this run.`],
  ["Compare training R² before and after removal", "score() gives R² for a regressor. Reuse the model trained on the original features and train another with the same settings on X_clean. The exercise compares training scores. Evaluating performance on future data requires an unseen test set.", `clean_model = RandomForestRegressor(random_state=42).fit(X_clean, y)
print("Before removal:", round(model.score(X, y), 3))
print("After removal:", round(clean_model.score(X_clean, y), 3))
# Before removal: 0.985
# After removal: 0.985`],
];
