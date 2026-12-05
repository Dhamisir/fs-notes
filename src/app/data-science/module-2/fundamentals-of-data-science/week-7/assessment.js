const exam = [
  ["What is a data pipeline? Give two problems with manual preprocessing.", [
    ["Define it", "A data pipeline automatically runs a sequence of processing steps in a defined order."],
    ["Explain the problems", "Manual processing can lead to skipped steps and inconsistent transformations across batches."],
  ]],
  ["What is the difference between Pipeline and ColumnTransformer?", [
    ["Pipeline", "Runs steps in sequence, passing the result of each step to the next."],
    ["ColumnTransformer", "Applies different transformations to selected column groups and combines the outputs."],
  ]],
  ["A developer scales all rows before splitting into training and testing data. What is wrong and how would you fix it?", [
    ["Find the leakage", "The scaler learns its statistics from test rows as well as training rows."],
    ["Fix the order", "Split first. Fit preprocessing on training rows and apply the fitted transformation to test rows.", [["Split first", "Hold out test rows"], ["Fit", "Use training only"], ["Predict", "Use fitted pipeline"]]],
  ]],
  ["What is modular thinking in pipelines? Give two advantages.", [
    ["Define it", "Break the workflow into blocks with distinct responsibilities, such as imputation, encoding, and prediction."],
    ["Explain the benefits", "It is easier to locate bugs and change one step without rewriting the full workflow."],
  ]],
  ["Which preprocessing would you use for Age and Salary? Which would you use for City and Department?", [
    ["Age and Salary", "Use median imputation for missing numerical values, then StandardScaler."],
    ["City and Department", "Use most-frequent imputation for missing categories, then OneHotEncoder."],
  ]],
  ["What is the difference between fit() and transform()?", [
    ["fit()", "Learns parameters from data, such as the training median or scaling statistics."],
    ["transform()", "Uses the already learned parameters to modify the supplied values."],
  ]],
  ["A new customer arrives with a missing Age and categorical inputs. What do you pass to an already fitted churn pipeline, and why?", [
    ["Pass the raw row", "Use pipeline.predict() with the same input schema used during training."],
    ["Reuse preprocessing", "The fitted object fills missing values and applies its learned scaling and encoding before prediction."],
  ]],
  ["What is training-serving mismatch? How does a fitted pipeline help?", [
    ["Define it", "Preprocessing at prediction time differs from the preprocessing used during training."],
    ["Prevent it", "Use the same fitted transformations and their learned values when predicting with new raw data."],
  ]],
  ["Why save a fitted pipeline, and which library does the Week 7 notebook use for this?", [
    ["Reason", "Save learned preprocessing and the trained model together for later predictions."],
    ["Library", "Use joblib.dump() to save the object and joblib.load() to restore it."],
  ]],
  ["How do pipelines support reproducibility? What three things should pipeline documentation state?", [
    ["Repeat the workflow", "A pipeline fixes the order of reusable transformations, making the same run easier to repeat under the same conditions."],
    ["Document the workflow", "Record what was applied, why it was chosen, and when it changed."],
  ]],
];

export const questions = exam.map(([question, steps]) => [
  2, question, steps.map(([, explanation]) => `${explanation} [1 mark]`),
]);

export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation, flow]) => ({ label, result: label, explanation, flow })),
}));

export const tasks = [
  [5, "Create numeric and categorical preprocessing pipelines for the churn dataset. Choose the imputation strategy for each group and add scaling or one-hot encoding as appropriate."],
  [5, "Use ColumnTransformer to combine the two groups and add LogisticRegression in an outer Pipeline. Split before fitting, then predict for the test rows."],
  [5, "Generate predictions for the two raw new-customer rows from the lab. Explain where the missing age is handled and how the model reuses the training preprocessing."],
  [5, "Save the fitted pipeline with joblib, load it, and check that both versions give the same predictions for the new customers. Document what the preprocessing does, why the steps were chosen, and when you changed them."],
];
