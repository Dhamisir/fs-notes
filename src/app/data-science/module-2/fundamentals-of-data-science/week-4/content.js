import { guides } from "./guides.js";

export { lab } from "./lab.js";
export { questions, examVisuals, exercise, tasks } from "./assessment.js";

const lessons = [
  {
    id: "data-model",
    title: "What is a data model?",
    options: [
      { label: "House price", result: "Estimate the house price", flow: [["Inputs", "Size and rate"], ["Model", "Size × rate"], ["Output", "Estimated price"]], explanation: "In this simplified example, 1,000 sq ft × ₹5,000 per sq ft = ₹50,00,000." },
      { label: "Disease progression", result: "Predict disease progression", flow: [["Inputs", "Age, BMI and blood pressure"], ["Model", "Prediction rule"], ["Output", "Predicted progression"]] },
    ],
    question: "A model uses house size and the rate per square foot. Identify its inputs, how the simple model uses them, and its output.",
    solution: [["Inputs", "House size and rate per square foot are the features."], ["Model and output", "Multiply size by rate to estimate the house price. The price is the target."]],
  },
  {
    id: "features-and-target",
    title: "Features, target, and dataset shape",
    options: [
      { label: "Predict progression", result: "Full dataset (4, 4) · X (4, 3) · y (4,)", matrices: [{ label: "X · Age, BMI, blood pressure", rows: [[59, 25.3, 101], [48, 31.2, 94], [72, 22.8, 118], [61, 29.6, 109]] }, { label: "y · Progression", rows: [[206], [70], [141], [135]] }], explanation: "The table displays y vertically for comparison. As a one-dimensional array it has shape (4,)." },
      { label: "Predict blood pressure", result: "Blood pressure becomes y", flow: [["Prediction goal", "Blood pressure"], ["X", "Three remaining columns in this example"], ["y", "Four blood pressure values"]] },
    ],
    question: "A dataset has 500 rows and columns Age, Experience, Education, and Salary. To predict salary, what goes in X and y, and what are their shapes?",
    solution: [["Select columns", "X contains Age, Experience, and Education. y contains Salary."], ["Count the dimensions", "X has 500 rows × 3 features, so X.shape is (500, 3). y has 500 salary values in one dimension, so y.shape is (500,)."]],
  },
  {
    id: "covariance",
    title: "Covariance",
    options: [
      { label: "Positive", result: "Experience ↑ · Salary ↑", flow: [["Year 1", "₹20,000"], ["Year 2", "₹30,000"], ["Year 3", "₹40,000"]], explanation: "As experience rises, salary rises in this example." },
      { label: "Negative", result: "Price ↑ · Demand ↓", flow: [["Price 100", "Demand 500"], ["Price 200", "Demand 300"], ["Price 300", "Demand 100"]] },
      { label: "Near zero", result: "No clear linear co-movement", explanation: "A nonlinear relationship may still be present." },
      { label: "Change units", result: "₹20,000 = ₹20 thousand", flow: [["Convert salary", "Divide by 1,000"], ["Covariance", "Also divided by 1,000"]], explanation: "The direction stays positive even though the covariance value changes." },
    ],
    question: "Price rises while demand falls. What is the sign of covariance, and what happens if you measure price in a different unit?",
    solution: [["Sign", "Covariance is negative because the variables tend to move in opposite directions."], ["Units", "A positive rescaling changes the size of the covariance by the same factor and preserves its sign."]],
  },
  {
    id: "correlation",
    title: "Correlation and its formula",
    options: [
      { label: "Work through the formula", result: "r = +0.50", flow: [["Covariance", "20"], ["Multiply the deviations", "5 × 8 = 40"], ["Divide", "20 ÷ 40 = 0.50"]], explanation: "The positive sign means that the variables tend to move in the same direction." },
      { label: "Compare with covariance", result: "Correlation has a fixed, unitless scale", flow: [["Covariance", "Direction · affected by units"], ["Correlation", "Direction and strength · −1 to +1"]] },
    ],
    question: "Covariance is −24 and the standard deviations are 6 and 5. Find r and explain its direction and strength.",
    solution: [["Calculate r", "Multiply 6 × 5 = 30, then divide −24 ÷ 30 = −0.80."], ["Interpret r", "The negative sign gives the direction. A magnitude of 0.80 indicates a strong negative linear relationship in this example."]],
  },
  {
    id: "interpreting-correlation",
    title: "Interpreting correlation coefficients",
    options: [
      { label: "Positive values", result: "+1 perfect · +0.90 strong · +0.30 weak", graph: { points: [[1, 2], [2, 4], [3, 6]], caption: "Simplified example of perfect positive correlation" } },
      { label: "Negative values", result: "−1 perfect · −0.90 strong · −0.30 weak", graph: { points: [[1, 6], [2, 4], [3, 2]], caption: "Simplified example of perfect negative correlation" } },
      { label: "Zero correlation", result: "A curved pattern with no linear trend", graph: { points: [[1, 6], [2, 2], [3, 6]], caption: "Simplified example showing why zero correlation can hide a nonlinear relationship" } },
      { label: "Diabetes example", result: "BMI has the slightly stronger linear association", flow: [["BMI and progression", "r = 0.59"], ["s5 and progression", "r = 0.57"]], explanation: "Compare the absolute values to compare strength." },
    ],
    question: "Which is the stronger linear relationship, r = +0.40 or r = −0.95? Explain the sign and the magnitude.",
    solution: [["Compare magnitudes", "|−0.95| = 0.95, which is greater than |+0.40| = 0.40."], ["Interpret direction", "The stronger relationship is negative. The variables tend to move in opposite directions."]],
  },
  {
    id: "correlation-and-causation",
    title: "Correlation and causation",
    options: [
      { label: "Ice cream sales", result: "Hot weather is the shared factor", flow: [["Hot weather", "More people want to cool down"], ["Ice cream", "Sales can increase"]] },
      { label: "Drowning incidents", result: "The same weather affects swimming", flow: [["Hot weather", "More people go swimming"], ["Greater exposure", "Drowning incidents can increase"]] },
    ],
    question: "Ice cream sales and drowning incidents both rise in summer. What third factor helps explain the association?",
    solution: [["Name the shared factor", "Hot weather can increase ice cream sales and swimming activity."], ["Link the two outcomes", "More swimming can increase drowning incidents. The shared factor explains why the observations can rise together."]],
  },
  {
    id: "multicollinearity",
    title: "Multicollinearity",
    options: [
      { label: "Feature and feature", result: "Same house size in two units", flow: [["Size in square feet", "1,000 · 1,500 · 2,000"], ["Size in square metres", "92.9 · 139.4 · 185.8"]], explanation: "The course also finds r = 0.90 between s1 (cholesterol) and s2 (LDL)." },
      { label: "Feature and target", result: "Possible predictive association", flow: [["Feature", "House size"], ["Target", "House price"]], explanation: "To diagnose multicollinearity, compare inputs with other inputs." },
    ],
    question: "Why can keeping both square feet and square metres make a house-price regression harder to interpret?",
    solution: [["Find the overlap", "Both columns describe the same size because one value is a conversion of the other."], ["Explain the effect", "The model cannot reliably assign the effect to one column or the other, so individual coefficients can become unstable."]],
  },
  {
    id: "vif",
    title: "Variance Inflation Factor (VIF)",
    options: [
      { label: "R² = 0.50", result: "VIF = 2 · generally acceptable", flow: [["Subtract", "1 − 0.50 = 0.50"], ["Take the reciprocal", "1 ÷ 0.50 = 2"]] },
      { label: "R² = 0.90", result: "VIF = 10 · investigate", flow: [["Subtract", "1 − 0.90 = 0.10"], ["Take the reciprocal", "1 ÷ 0.10 = 10"]], explanation: "This is at the upper threshold. The course labels values above 10 severe." },
      { label: "Diabetes example", result: "s1 and s2 warrant investigation", flow: [["Lower VIF", "Age 1.2 · BP 1.5 · BMI 1.6 · s4 2.9"], ["Above 5", "s2 5.6 · s1 5.9"]] },
    ],
    question: "Calculate and interpret VIF for a feature with R² = 0.95.",
    solution: [["Compute the unexplained fraction", "1 − 0.95 = 0.05."], ["Compute and interpret VIF", "1 ÷ 0.05 = 20. Because 20 is above 10, it is severe by the course rule."]],
  },
  {
    id: "importance-and-redundancy",
    title: "Feature importance and redundancy",
    options: [
      { label: "Random Forest ranking", result: "BMI and s5 rank highest in this example", bars: [["BMI", 32], ["s5", 28], ["BP", 9], ["s6", 7], ["Age", 4], ["Sex", 3]], explanation: "These are selected importance scores from the course example, shown as percentages." },
      { label: "Check for redundancy", result: "Removing s2 barely changed R² in the course example", flow: [["Original inputs", "s1 and s2 included"], ["Remove s2", "s1 still holds overlapping information"], ["Compare R²", "Little change in the example"]] },
    ],
    question: "Can two useful columns be redundant? Explain with salary in rupees and salary in thousands of rupees.",
    solution: [["Check usefulness", "Either column can contain useful salary information for a model."], ["Check overlap", "Dividing rupees by 1,000 gives thousands of rupees, so the second column adds no unique information."]],
  },
];

export const topics = lessons.map(({ id, title, question, solution }) => ({
  id, title, question, guide: guides[id],
  answer: solution.map(([, explanation]) => explanation),
}));

export const explorations = Object.fromEntries(lessons.map(({ id, options }) => [
  id, { prompt: "Choose an example to see how the idea works.", options },
]));

export const answerVisuals = Object.fromEntries(lessons.map(({ id, solution }) => [
  id, { options: solution.map(([label, explanation]) => ({ label, result: label, explanation })) },
]));
