export { lab } from "./lab.js";
export { questions, examVisuals, exercise, tasks } from "./assessment.js";

const lessons = [
  {
    id: "data-science-lifecycle",
    title: "Data science lifecycle",
    theory: ["The lifecycle is a repeatable workflow that turns raw data into insights. Defined stages make the analysis easier to reproduce and share, help teams catch skipped steps, and leave a record of decisions."],
    options: [
      { label: "Follow a sales project", result: "From order records to an explanation of sales trends", flow: [["Start", "Gather order records"], ["Work", "Prepare and compare sales"], ["Finish", "Share the insight and how it was reached"]] },
      { label: "Hand it to a teammate", result: "A predictable workflow is easier to repeat", flow: [["Notebook", "Stages and decisions recorded"], ["Teammate", "Reruns the analysis on the same inputs"]] },
    ],
    question: "What is the data science lifecycle? Give two ways it helps a team.",
    solution: [["Define the lifecycle", "It is a repeatable workflow for converting raw data into insights."], ["Explain the benefits", "It gives the team a predictable order and makes the analysis easier to reproduce."]],
  },
  {
    id: "core-workflow",
    title: "Collect, clean, transform, analyse, visualise",
    theory: ["Check the source, update frequency, and column meanings when collecting data. Fix quality problems during cleaning because unreliable inputs can produce unreliable results. Transformation prepares the data. Analysis answers questions, and visualisation communicates the findings."],
    options: [
      { label: "Collect", result: "Gather the sources that answer the sales question", flow: [["Sources", "Databases, CSV/Excel, APIs, logs, sensors"], ["Example", "Combine database orders with monthly reports"]] },
      { label: "Clean", result: "Correct issues before trusting the results", flow: [["Inspect", "Missing prices, duplicate orders, invalid ages, mixed date formats"], ["Fix", "Remove confirmed duplicates and handle invalid or missing entries"]] },
      { label: "Transform", result: "Prepare values and create features", flow: [["Create", "Quantity 3 × price 20 = revenue 60"], ["Reshape", "Convert dates, aggregate daily to monthly, scale or normalise values"]] },
      { label: "Analyse", result: "Find patterns and answer the business question", flow: [["Summarise", "Average order value"], ["Investigate", "Compare months, correlate discounts and sales, or fit a simple model"]] },
      { label: "Visualise", result: "Make one finding easy to see", flow: [["Select", "Monthly revenue"], ["Show", "A clear chart highlighting when sales began to fall"]] },
    ],
    question: "An order appears twice and a manager needs monthly revenue. Which operations belong to cleaning and transformation?",
    solution: [["Clean", "Remove the repeated record once you confirm it represents the same order."], ["Transform", "Calculate revenue from quantity × price and aggregate it by month."]],
  },
  {
    id: "business-question",
    title: "From business question to analysis",
    theory: ["Start by turning the business question into choices about data, time range, metrics, and comparisons. Check that those choices can produce an insight relevant to the original question."],
    options: [
      { label: "Choose the data", result: "Why are sales dropping?", flow: [["Data", "Orders, customers, and revenue"], ["Period", "Last six months"]] },
      { label: "Choose the comparison", result: "Check whether sales fell because of fewer orders or lower revenue per order", flow: [["Metrics", "Revenue and order count"], ["Compare", "This month and the previous month"]] },
    ],
    question: "What would you measure and compare to start investigating falling sales?",
    solution: [["Choose metrics", "Track revenue and order count."], ["Define a comparison", "Use the last six months of data and compare the current period with the preceding period."]],
  },
  {
    id: "reproducibility",
    title: "Reproducibility",
    theory: ["An analysis is reproducible when another person can rerun it under the same conditions and regenerate the results. Use an ordered notebook, clear code and Markdown, consistent file organisation, and change history."],
    options: [
      { label: "Match conditions", result: "Same data and environment", flow: [["Find the files", "Use documented paths"], ["Match setup", "Use the same environment and inputs"]] },
      { label: "Rerun the notebook", result: "The second run regenerates the same analysis", flow: [["Run", "Execute cells from top to bottom"], ["Verify", "Compare the resulting figures and metrics"]] },
    ],
    question: "A teammate gets different results. What should both of you check to reproduce the same run?",
    solution: [["Check inputs", "Confirm the same data and environment were used."], ["Check execution", "Follow the documented order from the top with the same version of the analysis."]],
  },
  {
    id: "notebook-habits",
    title: "Good notebook and script habits",
    theory: ["Use descriptive headings, comments where they help, and a Markdown explanation for assumptions. Put data preparation before model training and keep separate sections for the lifecycle stages."],
    options: [
      { label: "Order the cells", result: "Make each dependency easy to follow", flow: [["Setup", "Imports and data"], ["Preparation", "Inspect, clean and transform"], ["Model", "Train and evaluate"]] },
      { label: "Document a decision", result: "A teammate can understand why the code runs this way", flow: [["Assumption", "A duplicated row represents the same order after checking"], ["Record", "Explain why it was removed and where"]] },
    ],
    question: "Why are random cell execution and undocumented assumptions a poor combination?",
    solution: [["Execution", "Cells can depend on values from earlier cells, so running out of order can fail or use stale values."], ["Documentation", "Missing explanations make it hard to understand decisions, reproduce results, or debug changes."]],
  },
  {
    id: "iterative-lifecycle",
    title: "The iterative lifecycle",
    theory: ["The lifecycle allows you to revisit an earlier stage, correct or improve it, and rerun the steps that depend on it."],
    options: [
      { label: "Find invalid ages", result: "Return to cleaning", flow: [["During analysis", "Find incorrect ages"], ["Clean", "Validate and correct the values"], ["Reanalyse", "Regenerate affected results"]] },
      { label: "Need a new feature", result: "Return to transformation", flow: [["Visualise", "Spot a missing comparison"], ["Transform", "Create the needed feature"], ["Reanalyse", "Update the findings"]] },
      { label: "Find a new question", result: "Refine the business question", flow: [["Insight", "A new question emerges"], ["Plan", "Define the relevant sources and metrics"]] },
    ],
    question: "You spot invalid salaries during analysis. Which stage should you revisit before visualising?",
    solution: [["Go back to cleaning", "Investigate and handle the invalid values."], ["Repeat downstream work", "Rerun the affected analysis before plotting conclusions so the chart reflects the corrected data."]],
  },
  {
    id: "notebook-structure",
    title: "The purchase prediction notebook",
    theory: ["Define the problem and the inputs before loading data. Run sanity checks and exploratory data analysis (EDA), then clean and engineer features. Separate training data from test data, fit Logistic Regression, evaluate, and summarise the findings and next steps."],
    options: [
      { label: "Define and inspect", result: "Predict whether the visitor purchased", flow: [["Features", "Age, time on site, pages viewed, traffic source, and device"], ["Target", "Purchased: 1 or 0"], ["Inspect", "Shape, data types, missing values and EDA"]] },
      { label: "Prepare and split", result: "Prepare inputs and hold out test rows", flow: [["Clean", "Handle data quality issues"], ["Transform", "Create features and encode categories"], ["Split", "Reserve rows for evaluation"]] },
      { label: "Train and explain", result: "Finish with findings and next steps", flow: [["Train", "Logistic Regression learns from training rows"], ["Evaluate", "Check predictions on unseen test rows"], ["Summarise", "Report results and possible improvements"]] },
    ],
    question: "What is the target in the purchase notebook, and why is the test set held out?",
    solution: [["Target", "purchased records whether a visitor bought a product: 1 for yes and 0 for no."], ["Test set", "The model learns on training rows. Held-out rows show how it performs on examples it did not learn from."]],
  },
];

export const topics = lessons.map(({ id, title, theory, options, question, solution }) => ({
  id, title, theory, question,
  example: options.map(({ flow, result }) => `${flow.map(([label, value]) => `${label} — ${value}`).join(" → ")}. ${result}.`),
  answer: solution.map(([, explanation]) => explanation),
}));

export const explorations = Object.fromEntries(lessons.map(({ id, options }) => [
  id, { prompt: "Choose a step to see how the workflow applies.", options },
]));

export const answerVisuals = Object.fromEntries(lessons.map(({ id, solution }) => [
  id, { options: solution.map(([label, explanation]) => ({ label, result: label, explanation })) },
]));
