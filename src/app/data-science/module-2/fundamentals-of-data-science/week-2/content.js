import { lab } from "./lab.js";

export { lab };

const lessons = [
  ["why-quality-matters", "Why data quality matters",
    "Garbage In, Garbage Out (GIGO) means errors in the input can produce unreliable results even when the model or calculation is correct.",
    [["Input", "Incomplete or incorrect employee records"], ["Calculation", "The average reflects the recorded values"], ["Decision", "The result can mislead salary planning"]],
    "A forecasting system receives duplicated sales. Explain how GIGO applies.",
    [["Input", "The duplicates count some sales twice."], ["Consequence", "The forecast can overstate demand and lead to excess inventory."]]],
  ["quality-dimensions", "Four dimensions of data quality",
    "Accuracy asks whether a value matches reality. Completeness asks whether required values are present. Consistency asks whether equivalent values use the same representation. Validity asks whether a value follows an allowed format or rule.",
    [["Accuracy vs validity", "Recorded age 30 is allowed, but it is inaccurate if the actual age is 25."], ["Completeness", "20 missing salaries out of 200 means 20 ÷ 200 × 100 = 10% missing and 90% complete."], ["Consistency", "US, USA and United States represent the same country in different ways."], ["Validity", "2024-31-13 fails the expected date format."]],
    "Age is stored as 30 but the employee is 25. Of 200 salaries, 20 are missing. Which checks fail and what is salary completeness?",
    [["Age", "30 can pass validity while failing accuracy."], ["Salary", "180 salaries are present, so completeness is 180 ÷ 200 × 100 = 90%."]]],
  ["missingness", "MCAR, MAR and MNAR",
    "MCAR means missingness is independent of observed and unobserved values. MAR means it can depend on observed data, such as a recorded age. MNAR means missingness still depends on unobserved information, such as the missing salary itself.",
    [["MCAR", "A random software failure loses some survey responses."], ["MAR", "People of some recorded ages are less likely to report income."], ["MNAR", "Higher earners are less likely to report their earnings."]],
    "Salary is withheld more often by high earners even after accounting for the department. What mechanism is this?",
    [["Identify the dependency", "Missingness depends on how high the unreported salary is."], ["Classify", "This is MNAR because the unobserved value still affects reporting."]]],
  ["duplicates-and-noise", "Duplicates and noise",
    "Duplicates arise from repeated records, such as after resubmission or migration. Noise is unwanted variation or error. Attribute noise corrupts a feature value and class noise corrupts a target label.",
    [["Duplicate", "A resubmitted row inflates counts. Verify the duplicate before removal."], ["Attribute noise", "A typo changes an employee’s age."], ["Class noise", "The wrong class label is recorded."], ["Reduce noise", "Validation, binning or smoothing can help, depending on the problem."]],
    "A migration repeats one employee row, a typo changes another employee’s age, and a training record has the wrong label. Classify each.",
    [["Repeated row", "The migration introduced a duplicate."], ["Wrong age", "Age is a feature, so this is attribute noise."], ["Wrong target", "A wrong target label is class noise."]]],
  ["bias", "Five types of bias",
    "Bias is a systematic distortion that can make conclusions misleading.",
    [["Selection", "A survey reaches only smartphone users."], ["Confirmation", "A report includes only months that support an existing belief."], ["Historical", "Past hiring data reflects existing inequalities."], ["Measurement", "A miscalibrated monitor systematically shifts readings."], ["Survivorship", "A startup study includes only companies still operating."]],
    "A report studies only successful startups and uses a device that consistently reads high. Identify both biases.",
    [["Which cases remain?", "Including only successful startups is survivorship bias."], ["How was it measured?", "A persistent error in the device causes measurement bias."]]],
  ["outliers", "Outlier detection",
    "Z-score measures distance from the mean in standard deviations and is most useful for roughly normal data. IQR uses quartiles and is less sensitive to skew or extreme values. Both flag candidates for investigation.",
    [["Z-score", "(90,000 − 50,000) ÷ 10,000 = 4. Flag because |4| > 3."], ["IQR fences", "Q1 = 20 and Q3 = 40. IQR = 20 and fences = −10 and 70. Flag 80. Keep 60 inside the fences."], ["Visual checks", "A box plot flags points beyond its whiskers. A histogram shows the tail. A scatter plot can reveal isolated observations."]],
    "For Q1 = 30 and Q3 = 50, calculate both IQR fences and assess 90.",
    [["Spread", "IQR = 50 − 30 = 20, so 1.5 × IQR = 30."], ["Fences", "Lower = 30 − 30 = 0. Upper = 50 + 30 = 80."], ["Decision", "90 lies above 80, so flag it for investigation."]]],
  ["missing-data-strategies", "Strategies for handling missing data",
    "The course uses these guidelines: below 5%, consider deletion if MCAR. From 5% to 30%, consider imputation. Above 30%, investigate usefulness. The missingness mechanism and the cost of losing data also matter.",
    [["Mean or median", "Consider mean for roughly symmetric values and median when skew or extremes would pull the mean."], ["Mode", "Fill a missing category with the most frequent observed value."], ["Group median", "Observed IT salaries 50,000 and 60,000 give 55,000. HR salaries 20,000 and 30,000 give 25,000."], ["Missingness flag", "Record 1 if salary is missing and 0 otherwise before imputing."]],
    "For 500 employees with 100 missing salaries, calculate missingness and completeness. Why might you use department medians?",
    [["Missingness", "100 ÷ 500 × 100 = 20% missing. Completeness is 80%."], ["Strategy", "Consider imputation. Departments can have different salary distributions, so each median reflects its own group."], ["Keep evidence", "Create the missing-salary flag before filling values."]]],
];

export const topics = lessons.map(([id, title, note, examples, question, solution]) => ({
  id, title, theory: [note],
  example: examples.map(([label, text]) => `${label} — ${text}`),
  question, answer: solution.map(([, text]) => text),
}));

export const explorations = Object.fromEntries(lessons.map(([id, , , examples]) => [
  id, { prompt: "Pick a case to see the reasoning.", options: examples.map(([label, text]) => ({
    label, result: label, flow: [["Example", text]],
  })) },
]));

export const answerVisuals = Object.fromEntries(lessons.map(([id, , , , , solution]) => [
  id, { options: solution.map(([label, explanation]) => ({ label, result: label, explanation })) },
]));

const exam = [
  ["What does GIGO mean and why does data quality matter?", [
    ["Definition", "Garbage In, Garbage Out means unreliable inputs can produce unreliable outputs."],
    ["Impact", "Even a good model inherits issues such as errors or omissions in the training data."]]],
  ["Name the four quality dimensions and briefly explain each.", [
    ["Truth and coverage", "Accuracy is agreement with reality. Completeness is having the required data."],
    ["Representation and rules", "Consistency is uniform representation. Validity is compliance with allowed formats or values."]]],
  ["Name and distinguish MCAR, MAR, and MNAR.", [
    ["MCAR", "Missingness is independent of observed and unobserved values."],
    ["MAR", "Missingness can depend on observed data, such as a recorded age."],
    ["MNAR", "Missingness still depends on unobserved information, such as the missing salary."]]],
  ["Contrast duplicate records with noise. Distinguish attribute and class noise.", [
    ["Duplicate vs noise", "A duplicate repeats a record. Noise introduces unwanted variation or error."],
    ["Attribute vs class", "Attribute noise changes a feature. Class noise changes a target label."]]],
  ["Name and describe all five types of bias.", [
    ["Selection and survivorship", "Selection uses an unrepresentative sample. Survivorship looks only at cases that remain or succeed."],
    ["Confirmation and historical", "Confirmation favors supporting evidence. Historical bias reflects prior inequalities."],
    ["Measurement", "Measurement bias is systematic error in how a variable is measured."]]],
  ["A value is 100, the mean is 60 and the standard deviation is 10. Use Z-score to assess it.", [
    ["Substitute", "Z = (100 − 60) ÷ 10 = 4."],
    ["Apply the cutoff", "|4| > 3, so flag it as a potential outlier."]]],
  ["Q1 is 30 and Q3 is 50. Compute IQR and both fences. Is 90 a potential outlier?", [
    ["IQR", "50 − 30 = 20."],
    ["Fences", "Lower = 30 − 1.5 × 20 = 0. Upper = 50 + 1.5 × 20 = 80."],
    ["Decision", "90 > 80, so flag it."]]],
  ["Of 500 salaries, 100 are missing. Calculate missingness and completeness. Choose a strategy and explain why to group by department.", [
    ["Percentages", "100 ÷ 500 × 100 = 20% missing and 80% complete."],
    ["Strategy", "Consider imputation because 20% is within the course’s 5–30% guideline."],
    ["Why group?", "Department salary levels can differ. A department median uses values from the relevant group."]]],
];

export const questions = exam.map(([question, steps]) => [
  steps.length, question, steps.map(([, text]) => `${text} [1 mark]`),
]);
export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation]) => ({ label, result: label, explanation })),
}));

export const tasks = [
  [4, "Calculate missing counts, missing percentages, completeness percentages and the number of duplicate employee IDs."],
  [4, "Standardize country codes, remove exact duplicate rows and reset the index."],
  [4, "Identify salary outliers using Z-score and IQR. Keep the flagged records."],
  [4, "Create a missing-salary flag, then impute salary by department median, age by overall median and rating by mode."],
  [4, "Write a reusable cleaning function that handles invalid values and returns both the cleaned DataFrame and an audit log. Test it on the original raw dataset."],
];
