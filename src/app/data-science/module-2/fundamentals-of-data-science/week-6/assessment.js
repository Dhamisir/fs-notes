const exam = [
  ["What is the data science lifecycle? Give two benefits.", [
    ["Definition", "A repeatable workflow that turns raw data into useful insights."],
    ["Benefits", "It provides a predictable order and makes analysis easier for teammates to reproduce."],
  ]],
  ["Put these stages in order: Analyse, Transform, Collect, Visualise, Clean.", [
    ["Prepare the data", "Collect the records, clean the quality problems, then transform the prepared data."],
    ["Use the data", "Analyse the resulting data, then visualise the findings.", [["Collect", "Gather"], ["Clean", "Correct"], ["Transform", "Prepare"], ["Analyse", "Interpret"], ["Visualise", "Communicate"]]],
  ]],
  ["Explain how cleaning and transformation differ. Give an example of each.", [
    ["Cleaning", "Correct a data quality problem. For example, remove a confirmed duplicate order."],
    ["Transformation", "Prepare values for analysis. For example, calculate revenue as price × quantity."],
  ]],
  ["Identify the stage for each operation. Fetch MySQL records, remove duplicate orders, calculate monthly revenue from daily revenue, and compare sales by city.", [
    ["First two", "Fetching records is collection. Removing duplicate orders is cleaning."],
    ["Last two", "Monthly aggregation is transformation. Comparing sales across cities is analysis."],
  ]],
  ["What can go wrong when a company begins analysing customer data before defining its business question?", [
    ["Collection and metrics", "It can gather irrelevant data or select metrics that do not measure the actual problem."],
    ["Outcome", "The team can spend time producing insights that fail to answer the business question."],
  ]],
  ["Define reproducibility and name two practices that support it.", [
    ["Definition", "Someone can rerun the analysis under the same conditions and regenerate the results."],
    ["Practices", "Use a notebook that runs top to bottom and document its data sources and assumptions."],
  ]],
  ["Why are random notebook cell order and undocumented assumptions bad habits?", [
    ["Execution", "Cells may fail because inputs were not created, or silently use stale values from an earlier run."],
    ["Traceability", "A teammate cannot reliably reproduce the workflow or understand why decisions were made."],
  ]],
  ["During analysis, you spot invalid salaries. Which stage should you revisit before visualising, and why?", [
    ["Return to cleaning", "Validate and handle the invalid salary values."],
    ["Rerun", "Repeat affected transformations and analysis so the visualisation reflects corrected results."],
  ]],
  ["A store predicts purchases using age, device type, and time spent on the site. Which are the features and what is the target?", [
    ["Features", "Age, device type, and time spent on the site are inputs."],
    ["Target", "Whether the visitor purchased is the output to predict."],
  ]],
  ["Explain training and testing datasets. Why do we need both?", [
    ["Training", "Fit the model on the training set so it learns patterns from examples."],
    ["Testing", "Evaluate on held-out examples to estimate performance on data the model has not seen."],
  ]],
];

export const questions = exam.map(([question, steps]) => [
  2, question, steps.map(([, explanation]) => `${explanation} [1 mark]`),
]);

export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation, flow]) => ({ label, result: label, explanation, flow })),
}));

export const exercise = `import pandas as pd
import numpy as np

data = pd.DataFrame({
    "age": [25, 30, np.nan, 40, 35, 28, 45, 32, 29, 38],
    "time_on_site_minutes": [5, 12, 8, 15, 10, 4, 11, 7, 6, 14],
    "pages_viewed": [2, 8, 4, 10, 6, 3, 7, 5, 4, 9],
    "traffic_source": ["Ads", "Search", "Email", "Ads", np.nan,
                       "Direct", "Search", "Email", "Ads", "Direct"],
    "device_type": ["Mobile", "Desktop", "Mobile", "Tablet", "Mobile",
                    "Desktop", "Mobile", "Tablet", "Desktop", "Mobile"],
    "purchased": [0, 1, 0, 1, 1, 0, 1, 0, 0, 1],
})`;

export const tasks = [
  "Inspect the shape, data types, missing values, and duplicate count.",
  "Display the frequency of each device type and plot an age histogram.",
  "Calculate the purchase rate for each traffic source.",
  "Create clean_data as a copy. Fill missing ages with the median and missing traffic sources with the mode.",
  "Create is_heavy_reader for pages_viewed ≥ 6 and long_visit for time_on_site_minutes ≥ 10. Use 1 for true and 0 for false.",
  "Separate features X and target y. One-hot encode the categorical inputs.",
  "Split the encoded data into 80% training and 20% testing. Use random_state=42 and preserve class proportions.",
  "Train a Logistic Regression model and predict for the test rows.",
  "Display accuracy, the classification report, and the confusion matrix.",
  "The confusion matrix has rows for actual class 0 then 1 and columns for predicted class 0 then 1. The rows are [20, 5] and [10, 15]. Identify TN, FP, FN, and TP, then calculate accuracy.",
].map((task) => [2, task]);
