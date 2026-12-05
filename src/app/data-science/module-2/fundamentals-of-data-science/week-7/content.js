import { guides } from "./guides.js";

export { lab } from "./lab.js";
export { questions, examVisuals, tasks } from "./assessment.js";

const lessons = [
  {
    id: "data-pipelines",
    title: "Data pipelines and their importance",
    options: [
      { label: "Follow a churn record", result: "Raw customer data becomes a churn prediction", flow: [["Raw data", "Customer details"], ["Prepare", "Fill missing entries, encode, and scale"], ["Predict", "Use the trained model"]] },
      { label: "Repeat the workflow", result: "The same sequence runs on each new batch", flow: [["Manual workflow", "Repeat steps and risk missing one"], ["Pipeline", "Reuse the defined order and transformations"]] },
    ],
    question: "A team keeps forgetting to scale fields when a new batch arrives. How does a pipeline help?",
    solution: [["Define the order", "Put scaling in the preprocessing sequence so it runs automatically every time."], ["Reuse the workflow", "Reuse the same steps across batches and share the definition with the team."]],
  },
  {
    id: "sklearn-pipeline",
    title: "Scikit-learn Pipeline and data leakage",
    options: [
      { label: "Follow the pipeline", result: "Each step passes its output to the next", flow: [["Step 1", "SimpleImputer"], ["Step 2", "StandardScaler"], ["Step 3", "LogisticRegression"]] },
      { label: "Train safely", result: "The scaler learns from training data only", flow: [["Split", "Training and test sets"], ["Fit", "Learn imputation, scaling, and the model from training"], ["Predict", "Use the fitted pipeline on test rows"]] },
      { label: "Spot leakage", result: "Scaling before splitting exposes test information", flow: [["Full dataset", "Includes test rows"], ["Fit scaler", "Its mean and scale include those rows"], ["Evaluation", "The test set has already influenced training"]] },
    ],
    question: "When should you fit StandardScaler, and what should happen to the test rows?",
    solution: [["Split first", "Keep the test rows out of fitting, then fit the pipeline on the training subset."], ["Reuse learned values", "Apply the training mean and scale to test rows through predict(), without refitting the scaler."]],
  },
  {
    id: "modular-thinking",
    title: "Modular thinking",
    options: [
      { label: "Change the imputer", result: "Replace median imputation with mean imputation in one step", flow: [["Edit", "Imputer strategy"], ["Reuse", "Scaler, encoder, and model definitions"], ["Train", "Refit the updated pipeline"]] },
      { label: "Find a preprocessing bug", result: "Inspect the block that owns the operation", flow: [["Missing values", "Inspect the imputer"], ["Categories", "Inspect the encoder"]] },
    ],
    question: "Which step would you change to use mean imputation, and what makes this easier to maintain?",
    solution: [["Change the imputer", "Set the numeric imputer’s strategy to mean."], ["Keep the change local", "The other steps can keep the same definitions. Refit the changed workflow to learn the new values."]],
  },
  {
    id: "feature-types",
    title: "Handling numerical and categorical features",
    options: [
      { label: "Numerical branch", result: "Age and Monthly Spend", flow: [["Missing value", "Monthly Spend is blank"], ["Fill", "Training median"], ["Scale", "StandardScaler"]] },
      { label: "Categorical branch", result: "City and Plan Type", flow: [["Missing label", "Fill with the most frequent training value"], ["Encode", "OneHotEncoder turns categories into indicator columns"]] },
      { label: "Target", result: "Churned is the value to predict", flow: [["0", "Customer stayed"], ["1", "Customer left"]] },
    ],
    question: "Which preprocessing steps should you apply to Monthly Spend and City before training?",
    solution: [["Monthly Spend", "Fill missing values with the training median and apply StandardScaler."], ["City", "Fill missing values with the most frequent training city and one-hot encode the result."]],
  },
  {
    id: "column-transformer",
    title: "ColumnTransformer",
    options: [
      { label: "Route columns", result: "Each group receives suitable preprocessing", flow: [["Numbers", "Median imputer → scaler"], ["Categories", "Most frequent imputer → one-hot encoder"]] },
      { label: "Combine features", result: "LogisticRegression receives one feature matrix", flow: [["Group outputs", "Scaled numbers and indicator columns"], ["ColumnTransformer", "Concatenate the groups"], ["Pipeline", "Pass combined features to the classifier"]] },
    ],
    question: "How do Pipeline and ColumnTransformer work together in the churn example?",
    solution: [["Route the feature groups", "ColumnTransformer directs numeric and categorical inputs to their respective preprocessing pipelines and combines their outputs."], ["Keep the sequence", "The outer Pipeline runs preprocessing first and sends the result to LogisticRegression."]],
  },
  {
    id: "reuse-and-save",
    title: "Reusing and saving pipelines",
    options: [
      { label: "Predict for new customers", result: "pipeline.predict(new_customers)", flow: [["New rows", "Raw fields, including a missing Age"], ["Preprocess", "Use learned imputation, scaling, and encoding"], ["Output", "Churn predictions"]] },
      { label: "Save and reload", result: "Joblib preserves the fitted object", flow: [["Save", "joblib.dump(pipeline, path)"], ["Load", "joblib.load(path)"], ["Predict", "Pass raw rows to the loaded model"]] },
      { label: "Choose what to save", result: "Choose the output that matches the next task", flow: [["Cleaned data", "Avoid repeating cleaning"], ["Transformed features", "Reuse in experiments"], ["Fitted pipeline", "Reuse preprocessing and the model"]] },
    ],
    question: "What should you save to make predictions on raw customer rows after restarting Python, and why?",
    solution: [["Save the fitted pipeline", "Use joblib to save and reload the fitted preprocessing and classifier together."], ["Reuse the learned steps", "Pass new raw customer rows to predict() so they receive the same treatment as training rows."]],
  },
  {
    id: "reproducibility",
    title: "Reproducibility and documentation",
    options: [
      { label: "What", result: "Record the transformation", flow: [["Example", "Median imputation followed by scaling for numerical columns"]] },
      { label: "Why", result: "Record the reason for the choice", flow: [["Example", "Handle missing spend and prepare numeric inputs for the model"]] },
      { label: "When", result: "Record when the workflow changed", flow: [["Example", "Log the date when the imputation strategy changed"]] },
    ],
    question: "You change the numerical imputer strategy. What should teammates find in your pipeline documentation?",
    solution: [["What and why", "Record the changed strategy and the reason you selected it."], ["When", "Record the modification date so teammates can track which workflow ran."]],
  },
];

export const topics = lessons.map(({ id, title, question, solution }) => ({
  id, title, question, guide: guides[id],
  answer: solution.map(([, explanation]) => explanation),
}));

export const explorations = Object.fromEntries(lessons.map(({ id, options }) => [
  id, { prompt: "Choose an example to trace the workflow.", options },
]));

export const answerVisuals = Object.fromEntries(lessons.map(({ id, solution }) => [
  id, { options: solution.map(([label, explanation]) => ({ label, result: label, explanation })) },
]));
