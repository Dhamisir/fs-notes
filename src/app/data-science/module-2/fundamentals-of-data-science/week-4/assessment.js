const exam = [
  ["What is a data model? Explain with an example.", [
    ["Definition", "A data model maps input features to an output target."],
    ["Example", "A house-price model can multiply size in square feet by the rate per square foot to estimate price."],
  ]],
  ["To predict Salary from Age, Experience, Education, and Salary in 500 records, identify X and y and give their shapes. Treat y as a one-dimensional array.", [
    ["Choose columns", "X contains Age, Experience, and Education. y contains Salary."],
    ["Count rows and columns", "X has 500 samples × 3 features, so its shape is (500, 3). y holds one salary per sample, so its shape is (500,)."],
  ]],
  ["Define covariance and explain positive, negative, and zero covariance.", [
    ["Define", "Covariance measures how two variables vary together."],
    ["Interpret the sign", "Positive means they tend to rise together. Negative means one tends to fall when the other rises. Zero means no linear co-movement."],
  ]],
  ["Explain two differences between covariance and correlation.", [
    ["Units", "Covariance changes with the units. Correlation divides by both standard deviations and is unitless."],
    ["Range and comparison", "Covariance has no fixed range. Correlation is bounded by −1 and +1, so the magnitudes can be used to compare linear strength."],
  ]],
  ["Covariance is −24 and the standard deviations are 6 and 5. Calculate and interpret the correlation.", [
    ["Calculate", "r = −24 ÷ (6 × 5) = −24 ÷ 30 = −0.80.", [["Multiply", "6 × 5 = 30"], ["Divide", "−24 ÷ 30 = −0.80"]]],
    ["Interpret", "The negative sign gives the direction. A magnitude of 0.80 indicates a strong linear relationship in this example."],
  ]],
  ["Which pair has the strongest linear relationship and why? A and B: 0.65. C and D: −0.95. E and F: 0.80.", [
    ["Compare absolute values", "The magnitudes are 0.65, 0.95, and 0.80.", [["A and B", "0.65"], ["C and D", "0.95"], ["E and F", "0.80"]]],
    ["Choose the pair", "C and D have the largest magnitude. Their relationship is strong and negative."],
  ]],
  ["Ice cream sales and drowning incidents increase together. Does this prove causation? Explain.", [
    ["Interpret the observation", "The two outcomes are associated. This observation alone cannot establish a cause."],
    ["Find the third factor", "Hot weather can increase ice cream sales and swimming activity. More swimming can increase drowning incidents."],
  ]],
  ["Define multicollinearity and explain two problems it can cause.", [
    ["Define", "Two or more input features carry strongly overlapping linear information."],
    ["Explain the problems", "It becomes difficult to isolate the effect of each input, and regression coefficients can change considerably after small changes in the data."],
  ]],
  ["Calculate and interpret VIF for Feature A with R² = 0.80 and Feature B with R² = 0.95.", [
    ["Feature A", "1 ÷ (1 − 0.80) = 1 ÷ 0.20 = 5, at the warning threshold.", [["Subtract", "1 − 0.80 = 0.20"], ["VIF", "1 ÷ 0.20 = 5"]]],
    ["Feature B", "1 ÷ (1 − 0.95) = 1 ÷ 0.05 = 20, above 10 and severe.", [["Subtract", "1 − 0.95 = 0.05"], ["VIF", "1 ÷ 0.05 = 20"]]],
  ]],
  ["Distinguish feature importance and feature redundancy. Can an important feature also be redundant?", [
    ["Distinguish", "Importance measures a feature’s contribution to a fitted model. Redundancy describes how much of its information is already available through other inputs."],
    ["Give an example", "Yes. House size can be important for predicting price, while recording it in both square feet and square metres duplicates its information."],
  ]],
];

export const questions = exam.map(([question, steps]) => [
  2, question, steps.map(([, explanation]) => `${explanation} [1 mark]`),
]);

export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation, flow]) => ({ label, result: label, explanation, flow })),
}));

export const exercise = `import pandas as pd

data = {
    "Area": [800, 1000, 1200, 1500, 1800, 2000, 2200, 2500],
    "Area_Double": [1600, 2000, 2400, 3000, 3600, 4000, 4400, 5000],
    "Bedrooms": [1, 2, 2, 3, 3, 4, 3, 4],
    "House_Age": [10, 5, 12, 3, 8, 2, 6, 1],
    "Price": [3000000, 4000000, 4500000, 6000000,
              7000000, 8500000, 9000000, 11000000],
}

df = pd.DataFrame(data)`;

export const tasks = [
  "Display the first five records, the dataset shape, and the column metadata.",
  "Separate the features (X) and the target (y).",
  "Convert X into a matrix and print the shapes of X and y.",
  "Calculate the covariance between Area and Price.",
  "Calculate the correlations of all variables with Price.",
  "Generate a feature correlation matrix and display it as a heatmap.",
  "Calculate VIF for every feature.",
  "Identify and remove the perfectly redundant feature.",
  "Train a Random Forest regressor on the original feature set and display the sorted feature importance scores.",
  "Compare training R² before and after removing the redundant feature.",
].map((task) => [2, task]);
