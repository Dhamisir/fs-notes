export const lab = [
  ["Prepare the customer records", "Keep the target separate from the input features. train_test_split() holds back one example before any preprocessing is fitted. The tiny dataset illustrates the workflow.", `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split

customers = pd.DataFrame({
    "Age": [25, 32, 47, 51],
    "Monthly Spend": [500, 800, 1200, np.nan],
    "City": ["Mumbai", "Delhi", "Bengaluru", "Mumbai"],
    "Plan Type": ["Basic", "Premium", "Basic", "Premium"],
    "Churned": [0, 1, 0, 1],
})
X = customers.drop(columns="Churned")
y = customers["Churned"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)
print(X_train.shape, X_test.shape)
# (3, 4) (1, 4)
print(y_train.tolist(), y_test.tolist())
# [1, 0, 0] [1]`],
  ["Build the branch pipelines", "Each Pipeline runs its steps in order. The numerical branch fills missing values with the training median before scaling. The categorical branch fills missing values with the most frequent entry before encoding. handle_unknown lets the encoder accept the new categories in the lesson example.", `from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

numeric = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
])
categorical = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("encoder", OneHotEncoder(handle_unknown="ignore")),
])
print(list(numeric.named_steps), list(categorical.named_steps))
# ['imputer', 'scaler'] ['imputer', 'encoder']`],
  ["Combine features and fit on training data", "ColumnTransformer sends the selected columns to the two pipelines. The outer Pipeline sends the combined features to LogisticRegression. fit() learns from the training set, and predict() applies the learned steps without refitting them.", `from sklearn.compose import ColumnTransformer
from sklearn.linear_model import LogisticRegression

preprocessor = ColumnTransformer([
    ("numeric", numeric, ["Age", "Monthly Spend"]),
    ("categorical", categorical, ["City", "Plan Type"]),
])
pipeline = Pipeline([
    ("preprocess", preprocessor),
    ("classifier", LogisticRegression()),
])
pipeline.fit(X_train, y_train)
fitted_preprocessor = pipeline.named_steps["preprocess"]
print(fitted_preprocessor.transform(X_train).shape)
# (3, 6)
print(pipeline.predict(X_test).tolist())
# [0] (the held-out label is 1)`],
  ["Predict from raw customer records", "The fitted pipeline uses its training medians, scaling, and encoded column layout again. New categories ignored by the encoder set the indicators for that input field to zero.", `new_customers = pd.DataFrame({
    "Age": [30, np.nan],
    "Monthly Spend": [650, 900],
    "City": ["Mumbai", "Pune"],
    "Plan Type": ["Standard", "Premium"],
})
predictions = pipeline.predict(new_customers)
print(predictions.tolist())
# [0, 0] (0 = stayed, 1 = left)`],
  ["Save, reload, and reuse the fitted pipeline", "joblib.dump() writes the fitted workflow and joblib.load() restores it. The temporary folder gives this example a working file path and cleans up afterward. In a shared workflow, record the steps, reasons, and change date alongside the saved model.", `from pathlib import Path
from tempfile import TemporaryDirectory
import joblib

with TemporaryDirectory() as directory:
    path = Path(directory) / "pipeline.joblib"
    joblib.dump(pipeline, path)
    loaded_pipeline = joblib.load(path)
    reloaded_predictions = loaded_pipeline.predict(new_customers)

print(reloaded_predictions.tolist())
print(np.array_equal(reloaded_predictions, predictions))
# [0, 0]
# True`],
];
