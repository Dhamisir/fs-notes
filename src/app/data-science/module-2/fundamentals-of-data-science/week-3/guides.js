export const guides = {
  "importance-of-ethics": {
    opening: "A hiring team sees 90.5% accuracy and thinks its model is ready. Then someone checks two groups separately and finds it is much less accurate for the smaller group. Would you make the same decision after seeing those results?",
    definition: "Data ethics asks who benefits from a data system, who could be harmed, and who is responsible for responding. The Week 3 cases show how these questions arise in hiring, healthcare, and the use of location data.",
    worked: {
      title: "See what an overall accuracy score can hide",
      steps: [
        ["Start with a simplified hiring audit", "For one group, 855 of 900 decisions are correct. For the other group, 50 of 100 are correct."],
        ["Calculate the overall result", "Add the correct decisions: 855 + 50 = 905. Add all decisions: 900 + 100 = 1,000. Divide 905 ÷ 1,000 = 0.905, or 90.5%."],
        ["Look at each group", "The first group has 855 ÷ 900 = 0.95, or 95% accuracy. The second has 50 ÷ 100 = 0.50, or 50%. Check which errors people experience and whether historical hiring patterns shaped the model."],
      ],
    },
    takeaway: "Ask who experiences the errors. An overall result can hide very different outcomes.",
    mistake: "Reading only the overall score gives the larger group more influence over what you see. Compare errors by group and investigate the cause of any gap.",
    practice: [
      ["Why might a hiring model repeat problems in past recruitment decisions?", "It can learn patterns from past decisions, including treatment that was unfair.", "Review the labels and outcomes by group before relying on the model."],
      ["In a group of 100 decisions, 50 are correct. What is the accuracy?", "Divide 50 by 100 to get 0.50. Multiply by 100 to express that as 50%."],
      ["What concern should you investigate if equally sick patients receive different care recommendations?", "Check whether the model makes different errors for people with similar needs.", "Review what the model uses as evidence for those recommendations."],
      ["How might a location history reveal more than a list of coordinates?", "Repeated visits to a sensitive place can suggest private details about a person.", "Consider what someone could infer from the pattern before sharing the history."],
    ],
  },
  "ethical-principles": {
    opening: "A patient wants to know why a system recommended less follow-up care than expected. The team needs to explain the result, decide who will review it, and protect the patient’s records in the process.",
    definition: "The six principles in this week turn that situation into concrete questions. They cover fair treatment, responsibility, explanation, privacy, preventing harm, and creating benefits.",
    comparison: {
      title: "Six principles and the questions they ask",
      columns: ["Principle", "Question"],
      rows: [
        ["Fairness", "Are similar cases treated comparably?"],
        ["Accountability", "Who investigates and corrects problems?"],
        ["Transparency", "Can the person understand what influenced the decision?"],
        ["Privacy", "Who can see personal information and why?"],
        ["Non-maleficence", "What harm should the team prevent?"],
        ["Beneficence", "What positive outcome should the system support?"],
      ],
    },
    worked: {
      title: "Review a care recommendation",
      steps: [
        ["Explain and assign responsibility", "Explain the factors behind the recommendation. That supports transparency. Assign someone to review the case and make corrections if needed. That supports accountability."],
        ["Check treatment and access", "Compare similar cases for unfair differences. Limit access to the records used during the review to protect privacy."],
        ["Consider harm and benefit", "Investigate whether the recommendation could delay needed care. Preventing that harm is non-maleficence. Improving follow-up for patients is beneficence."],
      ],
    },
    takeaway: "An explanation, an owner, and a review each solve different problems.",
    mistake: "Transparency explains a decision. Accountability makes someone responsible for responding when the explanation reveals a problem.",
    practice: [
      ["A team gives people understandable reasons for a decision. Which principle does this show?", "Transparency. People can understand what influenced the result."],
      ["Which principle calls for naming the person responsible for investigating mistakes?", "Accountability. Someone has responsibility for reviewing and correcting issues."],
      ["How do non-maleficence and beneficence differ in the care example?", "Non-maleficence seeks to prevent harm, such as delays in care.", "Beneficence seeks a positive outcome, such as better follow-up."],
      ["Which two principles apply when a team checks outcomes by group and limits access to medical records?", "Checking group outcomes supports fairness. Limiting record access protects privacy."],
    ],
  },
  pii: {
    opening: "A file removes every name but keeps dates of birth and postcodes. If someone can match those details with another record, they may still work out whose row they are reading.",
    definition: "Personally identifiable information (PII) can identify someone directly or in combination with other information. The combination matters as much as any individual field. Sensitive records, such as health or financial details, can create greater harm if exposed.",
    comparison: {
      title: "Recognise different ways records can identify someone",
      columns: ["Type", "Examples"],
      rows: [
        ["Direct identifiers", "Name, email address, phone number, national ID"],
        ["Indirect or quasi-identifiers", "Age, birth date, employer, postcode, or gender, especially in combination"],
        ["Sensitive details", "Medical history, biometrics, and financial information"],
      ],
    },
    worked: {
      title: "Check a customer file after names are removed",
      steps: [
        ["Review the remaining fields", "The release still includes date of birth, postcode, and gender."],
        ["Consider the combination", "A postcode may describe many people. Combining it with a birth date narrows the group, and the combination may match one person in another file."],
        ["Protect what the audience does not need", "Consider whether an age band or an aggregate would answer the question with less detail. Check the remaining combinations before sharing."],
      ],
    },
    takeaway: "Ask whether someone could be identified from the remaining fields together.",
    mistake: "Removing names reduces one risk. It does not automatically anonymise a dataset.",
    practice: [
      ["Is an email address usually a direct identifier or a quasi-identifier?", "It is typically a direct identifier because it can point to a person or their account."],
      ["Why can age and postcode be risky together?", "Each narrows the group of possible people. In combination with other records, they may identify one person."],
      ["Why can a medical record need stronger protection than a broad age band?", "It can reveal sensitive health details about a particular person.", "Disclosure could create harm even when the file omits the person’s name."],
      ["Can a pattern match in the Python lab prove that a column contains genuine PII?", "A pattern match flags values that look like identifiers.", "Review the values and context. Matches can be false positives."],
    ],
  },
  "privacy-regulations": {
    opening: "A patient wants a copy of their chart. A shopper asks what data a business collects and wants to opt out of its sale. Both are asking about privacy, but the setting matters when deciding which framework to look at.",
    definition: "The Week 3 course compares GDPR, CCPA, and HIPAA by their focus and examples of rights. Use the context to identify the framework before discussing the specific request.",
    comparison: {
      title: "Three frameworks in the Week 3 materials",
      columns: ["Framework", "Course focus", "Examples"],
      rows: [
        ["GDPR", "Personal-data protection in the EU/EEA", "Access, erasure, portability, and consent protections"],
        ["CCPA", "California consumer privacy", "Know what is collected, deletion, opt out of sale, and non-discrimination"],
        ["HIPAA", "Protected health information in covered US healthcare settings", "Access and amendment, certain disclosure limits, and minimum necessary where applicable"],
      ],
    },
    worked: {
      title: "Place a request for US healthcare records",
      steps: [
        ["Identify the context", "The requester is a patient seeking their chart from a covered US healthcare provider. That is the HIPAA example from the course."],
        ["Identify the request", "They are asking to access their record. A request to amend a record is another HIPAA example covered in the lesson."],
        ["Check the purpose of a separate use", "If staff need to use or disclose records for a task where minimum necessary applies, check which information is needed for that task."],
      ],
    },
    takeaway: "Match the framework to its setting, then identify the right or duty illustrated by the request.",
    mistake: "A reference to health information alone does not establish that every organisation holding it is covered by HIPAA.",
    practice: [
      ["Which framework does the course associate with California consumer privacy?", "CCPA. The course uses examples such as knowing what is collected and opting out of sales."],
      ["Which framework does the course associate with erasure and portability in the EU/EEA?", "GDPR. Erasure and portability are examples discussed in its personal-data protection context."],
      ["Which framework fits a request to access or amend a chart at a covered US healthcare provider?", "HIPAA is the framework illustrated by that healthcare records example."],
      ["What does minimum necessary mean where that standard applies?", "Limit the information used, requested, or disclosed to what the relevant purpose requires."],
    ],
  },
  "privacy-techniques": {
    opening: "Support needs to recognise an account’s phone number on screen. An analyst may only need totals across customers. These two tasks call for different ways of protecting personal data.",
    definition: "Privacy-preserving techniques limit what people can see, collect, or infer. Masking changes the view, generalisation reduces detail, and pseudonymisation replaces identifiers with labels. Differential privacy uses calibrated random noise when releasing a statistic.",
    calculation: {
      label: "Laplace noise scale at a given sensitivity",
      variable: "b",
      numerator: "sensitivity",
      denominator: "ε",
      description: "Noise scale b equals sensitivity divided by epsilon",
    },
    comparison: {
      title: "Choose a technique for the task",
      columns: ["Technique", "What changes"],
      rows: [
        ["Anonymisation", "Transform records so people cannot reasonably be re-identified."],
        ["Pseudonymisation", "Use a replacement ID. A protected mapping or linkage can still reconnect it to a person."],
        ["Masking and generalisation", "Hide phone digits or replace an exact age with an age band."],
        ["Minimisation and access control", "Collect fewer fields and limit who can see the detail."],
        ["Differential privacy", "Release statistics using a mechanism that limits what one person’s participation reveals."],
      ],
    },
    worked: {
      title: "See how epsilon changes the Laplace noise scale",
      steps: [
        ["Hold sensitivity fixed", "Use sensitivity 100, as in the course example. Sensitivity describes how much the statistic can change when one person’s contribution changes under the chosen privacy definition."],
        ["Calculate both scales", "For ε = 0.5, compute 100 ÷ 0.5 = 200. For ε = 2, compute 100 ÷ 2 = 50."],
        ["Interpret the trade-off", "The first noise scale is 200 ÷ 50 = 4 times larger. With this mechanism and sensitivity, the smaller epsilon gives stronger privacy and typically less precise released values."],
      ],
    },
    takeaway: "For this mechanism at fixed sensitivity, a smaller positive epsilon means a larger noise scale.",
    mistake: "A masked or hashed identifier does not automatically make the surrounding record anonymous. Other fields may still let someone link it to a person.",
    practice: [
      ["What is the difference between masking a phone number and generalising an age?", "Masking hides some digits of the phone number.", "Generalisation replaces a specific age with a broader category such as an age band."],
      ["A team replaces names with codes and keeps a protected lookup. What did it do?", "It pseudonymised the records.", "An authorised user with the lookup can still reconnect a code to a person."],
      ["With sensitivity 200 and ε = 0.5, what Laplace noise scale do you get?", "Divide sensitivity by epsilon: 200 ÷ 0.5 = 400."],
      ["If sensitivity stays fixed and epsilon doubles, what happens?", "Dividing by twice the epsilon halves the noise scale.", "The smaller noise scale typically gives more precise results and the larger epsilon gives weaker privacy for this mechanism."],
    ],
  },
  fairness: {
    opening: "A loan audit finds 160 approvals in one group and 60 in another. Start by asking how many applicants there were in each group. Comparing raw counts can give the wrong impression when the groups have different sizes.",
    definition: "The Week 3 notebook compares approval rates using demographic parity difference (DPD) and disparate impact (DI). DPD subtracts the rates. DI divides one by the other. The order of the groups matters, so these examples use the notebook’s order.",
    calculation: {
      label: "Disparate impact in the notebook example",
      variable: "DI",
      numerator: "female approval rate",
      denominator: "male approval rate",
      description: "DI equals the female approval rate divided by the male approval rate in the course example",
    },
    comparison: {
      title: "Where the Week 3 interventions happen",
      columns: ["Stage", "Example"],
      rows: [
        ["Pre-processing", "Audit training data, balance groups, or reweight examples."],
        ["In-processing", "Consider fairness constraints or adversarial debiasing during training."],
        ["Post-processing", "Review calibration or thresholds after training and measure outcomes again."],
      ],
    },
    worked: {
      title: "Turn two approval counts into an audit finding",
      steps: [
        ["Calculate rates by group", "For men, 160 ÷ 200 = 0.80, or 80%. For women, 60 ÷ 100 = 0.60, or 60%."],
        ["Find the gap and the ratio", "The notebook’s DPD is 0.80 − 0.60 = 0.20, a gap of 20 percentage points. DI is 0.60 ÷ 0.80 = 0.75. The female approval rate is 75% of the male approval rate."],
        ["Interpret the checks", "The course checks that |DPD| is below 0.05 and DI is at least 0.80. Both checks flag this result. Review the records and model, including inputs such as income that can indirectly reflect group differences."],
      ],
    },
    takeaway: "Compare rates instead of counts. Read the difference as a percentage-point gap and the ratio relative to the reference group.",
    mistake: "These checks are screening tools. Passing them alone does not establish that a model treats people fairly.",
    practice: [
      ["Four of five people in one group and three of five in another are approved. What are the rates?", "Divide approvals by applicants in each group: 4 ÷ 5 = 0.80 and 3 ÷ 5 = 0.60.", "Those are 80% and 60%."],
      ["The male approval rate is 0.80 and the female rate is 0.40. Find DPD and DI.", "DPD = 0.80 − 0.40 = 0.40, a gap of 40 percentage points.", "DI = 0.40 ÷ 0.80 = 0.50. Both notebook checks flag the result."],
      ["Why could removing gender from the inputs still leave group differences?", "The model may use a proxy, a field that indirectly carries related information.", "Income can reflect historical pay disparities, so removing the gender column alone may leave some of that pattern in the data."],
      ["Which stage includes reweighting training examples? Which includes adjusting a score cutoff after fitting?", "Reweighting the training examples is pre-processing.", "Adjusting a cutoff after fitting is post-processing."],
    ],
  },
  "ethical-collection": {
    opening: "A parcel shop needs to know where to deliver an order. It also asks for medical history. Before filling in the form, ask what each field helps the shop do.",
    definition: "Ethical collection starts with a clear purpose and a plain explanation of what will be collected, how it will be used, and how long it will be kept. Collect only what serves the purpose, handle consent appropriately, and account for additional protections when collecting children’s data.",
    comparison: {
      title: "Ask a different question at each point",
      columns: ["Principle", "Question"],
      rows: [
        ["Informed consent", "Does the person understand what they are agreeing to?"],
        ["Minimisation", "Does the task need this field?"],
        ["Purpose limitation", "Does this use fit the specified purpose?"],
        ["Retention", "How long is keeping the data justified?"],
      ],
    },
    worked: {
      title: "Audit a parcel delivery form",
      steps: [
        ["Match each field to delivery", "An address tells the driver where to go. A contact number can help resolve delivery issues. Medical history and religion do not serve that task."],
        ["Explain use and retention", "Tell the customer why the delivery fields are requested, who uses them, and how long the business needs to keep them."],
        ["Spot the new use", "If the shop later sells delivery numbers to advertisers without appropriate permission, it changes why those details are being used. The lesson calls that function creep."],
      ],
    },
    takeaway: "Minimisation limits what you collect. Purpose limitation governs why you use it. Retention governs how long you keep it.",
    mistake: "An agreement to use a phone number for delivery does not automatically cover using it for advertising. The course also flags additional consent considerations for children’s data, including COPPA and GDPR Article 8.",
    practice: [
      ["Which principle tells you to remove medical history from the parcel form?", "Data minimisation. Medical history does not help deliver the parcel."],
      ["What is function creep in the delivery example?", "The shop starts using delivery contact details for a new purpose, such as advertising, beyond their original purpose."],
      ["What would a clear collection notice explain?", "It would say what is collected, why it is needed, how it is used, and how long it will be kept."],
      ["What should the team consider before collecting children’s data?", "Check applicable consent requirements and add the protections appropriate to the collection.", "The course discusses COPPA and GDPR Article 8 as examples."],
    ],
  },
  "ethics-lifecycle": {
    opening: "A model passes its first review. Months later the data shifts, and it starts rejecting one group more often. A review at launch would miss the change. The team needs a way to notice and respond throughout the system’s life.",
    definition: "Ethical review follows the data science lifecycle. Set the intended benefit and review possible harms when defining the project. Keep checking the data, the model, and the outcomes through deployment.",
    comparison: {
      title: "Check for different risks at each stage",
      columns: ["Stage", "Questions to ask"],
      rows: [
        ["Define", "Who benefits, who could be harmed, and which outcomes will be reviewed?"],
        ["Collect", "Is collection appropriate, are relevant groups represented, and is sensitive detail limited?"],
        ["Process", "Could a transformation introduce bias, and is there an audit trail?"],
        ["Model", "What happens by group, which inputs may act as proxies, and can the result be explained?"],
        ["Deploy", "Do the inputs or outcomes drift, and can people request human review or appeal?"],
      ],
    },
    worked: {
      title: "Respond when rejection rates change after launch",
      steps: [
        ["Check what changed", "Compare recent and earlier inputs and rejection rates by group. Look for drift, which means patterns in the data have shifted over time."],
        ["Trace the workflow", "Review collection changes and transformations that could explain the shift. Document what you find."],
        ["Give people a way to respond", "Arrange human review and an appeal path for affected decisions. Use the findings to reassess the model and monitor the outcome after any change."],
      ],
    },
    takeaway: "Plan for oversight early and keep checking outcomes after deployment.",
    mistake: "A one-time checklist can miss later changes in the incoming data or the people affected by a model.",
    practice: [
      ["When should the team decide which fairness outcomes it wants to track?", "During problem definition, before collecting data or training the model.", "Keep checking the chosen outcomes as the system changes."],
      ["Why document how data was transformed?", "The audit trail helps someone trace where a bias or error may have entered the workflow."],
      ["Which stage includes monitoring drift and offering a human appeal path?", "Deployment. The team needs to review what is happening to real cases after launch."],
      ["Seven of the notebook’s nine ethics checks pass. What score and risk category does it give?", "Calculate 7 ÷ 9 × 100 ≈ 77.78%.", "That is at least 60% and below 80%, so the notebook classifies it as medium risk. Follow up on the two failed checks."],
    ],
  },
};
