export { lab } from "./lab.js";

const lessons = [
  ["importance-of-ethics", "Why data ethics matters",
    "Data ethics asks how data and models affect people. A model can perform well overall while causing harm to a specific group. The Week 3 cases cover hiring, healthcare, and location privacy.",
    [["Hiring", "A hiring model can inherit gender patterns in historical recruitment."], ["Healthcare", "A healthcare model can recommend different levels of care for equally sick patients."], ["Location privacy", "Location histories can reveal visits to sensitive places."]],
    "A hiring model has high overall accuracy but rejects qualified applicants in one group more often. What should the team investigate?",
    [["Measure by group", "Check errors and outcomes separately by group; an overall score can hide disparities."], ["Trace the cause", "Review historical training patterns and decision criteria before relying on the model."]]],
  ["ethical-principles", "Six principles of data ethics",
    "Fairness concerns unjust disparities. Accountability assigns responsibility. Transparency makes decisions and data use understandable. Privacy protects personal information. Non-maleficence avoids harm. Beneficence seeks positive outcomes.",
    [["Fairness", "Audit whether similarly qualified people receive comparable decisions."], ["Accountability", "Assign someone to investigate and correct errors."], ["Transparency", "Explain how a decision was made."], ["Privacy", "Limit access to personal records."], ["Non-maleficence", "Prevent misuse of health records."], ["Beneficence", "Use health insights to improve care."]],
    "A team explains its model’s decision and assigns an owner who must address mistakes. Which principles are involved?",
    [["Explain", "Giving understandable reasons is transparency."], ["Take responsibility", "Assigning an owner to investigate and correct errors is accountability."]]],
  ["pii", "Personal data and PII",
    "Personally identifiable information can identify someone on its own or when combined with other data. Sensitive PII, such as financial or medical records, calls for stronger protection. Quasi-identifiers can reveal identity in combination.",
    [["Direct identifiers", "Names, email addresses, phone numbers and national IDs can identify people directly."], ["Indirect identifiers", "Birth dates, employers or postcodes can help identify a person when linked."], ["Quasi-identifiers", "Age, broad location and gender can identify a small group together."], ["Sensitive information", "Medical records, biometrics and financial details may expose people to greater harm."]],
    "A file removes names but retains date of birth, postcode and gender. Why can someone still be identified?",
    [["Combine attributes", "The remaining fields may be distinctive in combination."], ["Assess linkability", "Matching that combination to other records can reveal identity, so removing names alone is insufficient."]]],
  ["privacy-regulations", "GDPR, CCPA and HIPAA",
    "The Week 3 comparison covers GDPR for personal-data protection in the EU/EEA, CCPA for California consumer privacy, and HIPAA for protected health information in covered US healthcare contexts.",
    [["GDPR", "The General Data Protection Regulation course examples include access, erasure, data portability and consent protections."], ["CCPA", "The California Consumer Privacy Act course examples include knowing what is collected, deletion, opting out of sales and non-discrimination."], ["HIPAA", "The Health Insurance Portability and Accountability Act examples include accessing and amending records, limits on disclosure and the minimum necessary standard."]],
    "Which of the three frameworks does the course associate with access to US healthcare records, and what does minimum necessary mean?",
    [["Identify the framework", "HIPAA covers protected health information in applicable US healthcare settings."], ["Limit use", "Where the minimum necessary standard applies, limit use, disclosure or requests to what the purpose requires."]]],
  ["privacy-techniques", "Privacy-preserving techniques",
    "Choose protection based on purpose and re-identification risk. A one-way hash can replace an identifier, but guesses or linked records can still reveal identity. Differential privacy protects contributions to released statistics using a calibrated mechanism.",
    [["Anonymisation", "Remove or transform identifiers and assess whether anyone can reasonably be re-identified."], ["Pseudonymisation", "Replace a name with an ID. A protected lookup can relink it. One-way hashes cannot be reversed with a salt."], ["Masking", "Hide parts of a phone number for limited display."], ["Generalisation", "Replace exact age with an age band or postcode with a prefix."], ["Differential privacy", "Laplace scale = sensitivity ÷ ε. With sensitivity 100, ε = 0.5 gives scale 200, and ε = 2 gives scale 50."], ["Minimisation", "Gather the fields actually needed for the delivery."], ["Access control", "Give an analyst aggregated values and limit access to person-level records."]],
    "Sensitivity is 100. Compare the Laplace scales for ε = 0.5 and ε = 2. Which gives stronger privacy?",
    [["Compute both scales", "100 ÷ 0.5 = 200 and 100 ÷ 2 = 50."], ["Interpret the trade-off", "At fixed sensitivity, ε = 0.5 adds more noise for stronger privacy and usually lower accuracy."]]],
  ["fairness", "Algorithmic fairness and bias mitigation",
    "For the notebook’s group order, DPD is the male approval rate minus the female approval rate. DI divides the female rate by the male rate. The notebook checks |DPD| < 0.05 and DI ≥ 0.80. These are screening thresholds.",
    [["Approval rates", "80 approvals out of 100 gives 80%. 40 out of 100 gives 40%."], ["DPD and DI", "0.80 − 0.40 = 0.40 and 0.40 ÷ 0.80 = 0.50. Both fail the course checks."], ["Proxy", "Income can reflect historical pay disparities even when gender is omitted."], ["Pre-processing", "Audit training data and consider balancing or re-weighting samples."], ["In-processing", "Consider fairness constraints or adversarial debiasing during training."], ["Post-processing", "Evaluate calibration or threshold adjustments and measure outcomes again."]],
    "The male approval rate is 80% and the female approval rate is 60%. Calculate DPD and DI and assess the notebook checks.",
    [["DPD", "0.80 − 0.60 = 0.20. Its absolute value is above the required limit."], ["DI", "0.60 ÷ 0.80 = 0.75, below 0.80. Both checks fail."]]],
  ["ethical-collection", "Ethical data collection",
    "Explain what you collect, why and how it will be used. Limit reuse to the agreed purpose and keep data only as long as necessary. Protect children’s data and follow applicable consent requirements. The course references COPPA and GDPR Article 8.",
    [["Informed consent", "Communicate collection, use and retention clearly."], ["Purpose limitation", "Delivery contact details are collected for delivery."], ["Retention", "Delete records after their justified retention period."], ["Function creep", "Reusing delivery numbers for advertising without appropriate permission changes the purpose."], ["Children’s data", "Consider additional checks and protections before collection."]],
    "A shop requests medical history for parcel delivery and later sells delivery numbers to advertisers. Identify the two issues.",
    [["Collection", "The medical history is unnecessary for delivery, which violates minimisation."], ["Reuse", "Selling delivery numbers for a new use without appropriate permission is function creep and a purpose-limitation issue."]]],
  ["ethics-lifecycle", "Ethics across the data science lifecycle",
    "Ethical review starts before collection and continues after deployment. Record decisions and revisit them as the data and model change.",
    [["Define", "State the intended benefit, possible harms and fairness measures."], ["Collect", "Check consent, representation and PII minimisation."], ["Process", "Document transformations, investigate introduced bias and keep an audit trail."], ["Model", "Review group outcomes, explainability and proxies."], ["Deploy", "Monitor drift and fairness, provide human oversight and an appeal route."]],
    "A deployed model starts rejecting one group more often after a change in incoming data. What should the deployment team do?",
    [["Monitor", "Investigate changes in input distributions and group outcomes."], ["Respond", "Arrange human review and an appeal path, document findings and reassess the model."]]],
];

export const topics = lessons.map(([id, title, note, examples, question, solution]) => ({
  id, title, theory: [note], question,
  example: examples.map(([label, text]) => `${label} — ${text}`),
  answer: solution.map(([, text]) => text),
}));

export const explorations = Object.fromEntries(lessons.map(([id, , , examples]) => [
  id, { prompt: "Pick a case to see how the idea applies.", options: examples.map(([label, text]) => ({
    label, result: label, flow: [["Example", text]],
  })) },
]));

export const answerVisuals = Object.fromEntries(lessons.map(([id, , , , , solution]) => [
  id, { options: solution.map(([label, explanation]) => ({ label, result: label, explanation })) },
]));

const exam = [
  ["Which principle describes explaining model decisions? Accountability, transparency, beneficence, or privacy?", [["Principle", "Transparency makes a decision and its reasoning understandable."]]],
  ["Which course framework covers health information in applicable US healthcare settings? GDPR, CCPA, HIPAA, or COPPA?", [["Framework", "HIPAA is associated with protecting health information in covered US healthcare contexts."]]],
  ["A customer name is replaced with an ID and the mapping is kept securely. Name the technique.", [["Technique", "Pseudonymisation. The mapping can still connect the ID with the person."]]],
  ["When thresholds are adjusted after training, which stage is it?", [["Stage", "Post-processing takes place after training."]]],
  ["When epsilon decreases at fixed sensitivity, what happens to noise and privacy?", [["Trade-off", "The noise scale increases, strengthening privacy and generally reducing accuracy."]]],
  ["Distinguish non-maleficence and beneficence.", [["Ethical goals", "Non-maleficence seeks to prevent harm. Beneficence seeks to create a positive benefit."]]],
  ["Why can removing names leave people identifiable?", [["Linkability", "Other attributes in combination can link people to outside records."]]],
  ["Distinguish masking and generalisation.", [["Techniques", "Masking hides details such as phone digits. Generalisation replaces specific values with broader categories."]]],
  ["Define a proxy variable and give an example.", [["Proxy", "A proxy indirectly represents another factor. Years of experience can carry information about age."]]],
  ["Distinguish minimisation and purpose limitation.", [["Collection vs use", "Minimisation limits what is collected. Purpose limitation constrains how it is used."]]],
  ["160 of 200 men and 60 of 100 women are approved. Compute both approval rates, DPD and DI. Do the notebook checks pass?", [
    ["Rates", "160 ÷ 200 = 0.80 and 60 ÷ 100 = 0.60."], ["DPD", "0.80 − 0.60 = 0.20. |DPD| is not below 0.05."], ["DI", "0.60 ÷ 0.80 = 0.75, below the 80% rule."]]],
  ["Sensitivity is 100. Calculate Laplace scales for ε = 0.5 and ε = 2. Which gives stronger privacy?", [
    ["First scale", "100 ÷ 0.5 = 200."], ["Second scale", "100 ÷ 2 = 50."], ["Interpretation", "ε = 0.5 gives stronger privacy because it adds more noise at fixed sensitivity."]]],
  ["A delivery app requests name, address, phone, religion and medical history. What rule applies and which fields should it remove?", [
    ["Rule", "Data minimisation calls for collecting only what delivery needs."], ["Fields", "Remove religion and medical history."]]],
  ["Suggest a pre-processing, in-processing and post-processing response to bias in training records for a hiring model.", [
    ["Before and during training", "Audit historical records or re-weight samples before training, then consider a fairness constraint during training."],
    ["After training", "Review calibrated outputs or threshold adjustments, then measure group outcomes again."]]],
];

export const questions = exam.map(([question, steps]) => [
  steps.length, question, steps.map(([, text]) => `${text} [1 mark]`),
]);
export const examVisuals = exam.map(([, steps]) => ({
  options: steps.map(([label, explanation]) => ({ label, result: label, explanation })),
}));

export const tasks = [
  [2, "For a Boolean Series [True, True, False, True], find its mean and decide if the notebook’s 50% pattern rule flags the column."],
  [4, "For a synthetic DataFrame with name, phone and ages 23, 30 and 42, hash the names, mask all but the last four digits, and bin ages with pd.cut()."],
  [4, "Use five simulated records per group with approvals [1,1,1,1,0] and [1,1,1,0,0]. Compute both rates, DPD and DI, and apply the course checks."],
  [2, "Use np.where() with ['Male', 'Female', 'Female', 'Male'] to assign weights 1.0 and 1.5 respectively. Which fit() parameter accepts the weights?"],
  [3, "Using fields name, email, religion, salary, mark only salary as needed for analytics and all except religion for billing. Identify fields needed by neither team and select the billing fields."],
  [3, "Write a Laplace mechanism and calculate its scales for sensitivity 200 and ε = 0.5 and 2. Identify the stronger privacy setting."],
  [2, "Use Python to calculate the score for six passed checks out of nine and classify risk using the course thresholds."],
];
