export const guides = {
  "why-quality-matters": {
    opening: "You use a spreadsheet to calculate the average salary. The formula works, but one salary was typed with an extra zero. The answer looks precise, even though one of the inputs is wrong.",
    definition: "Garbage In, Garbage Out (GIGO) means unreliable input can produce an unreliable result even when the calculation is correct. The same problem affects forecasts and models trained on incomplete or inaccurate data.",
    worked: {
      title: "See what one extra zero does to an average",
      steps: [
        ["Calculate the intended average", "In this simplified example, the three monthly salaries are 30,000, 40,000, and 50,000. Their total is 120,000. Divide by 3 to get 40,000."],
        ["Run the same calculation on the mistyped inputs", "The last salary is stored as 500,000. The new total is 30,000 + 40,000 + 500,000 = 570,000. Divide 570,000 ÷ 3 = 190,000."],
        ["Check the consequence", "The formula is the same in both cases. The incorrect input makes the average 150,000 higher, which could mislead salary planning."],
      ],
    },
    takeaway: "Check where the data came from and what it contains before treating a computed result as reliable.",
    mistake: "A neat dashboard or a successful model run cannot tell you whether every input was recorded correctly.",
    practice: [
      ["What does GIGO mean in the salary example?", "The formula calculated the average of the recorded values correctly.", "The input error made the resulting average misleading."],
      ["Two orders contribute 100 and 200. The second is counted twice by mistake. How much too high is the total?", "The intended total is 100 + 200 = 300. The mistaken total is 100 + 200 + 200 = 500.", "The difference is 500 − 300 = 200."],
      ["How could duplicated sales affect a forecast used to order stock?", "The repeated sales can make past demand appear higher.", "The forecast may overstate future demand and lead the store to buy too much stock."],
      ["A salary report omits a department. Which part of the workflow should you investigate first?", "Check the input dataset and how it was collected or filtered.", "A different averaging formula cannot recover records that are absent."],
    ],
  },
  "quality-dimensions": {
    opening: "An employee’s recorded age is 30. That looks like a perfectly reasonable age. The employee is actually 25. The value can follow your rules and still be wrong.",
    definition: "The course uses four dimensions of quality. Each asks a different question about whether a value is usable and trustworthy.",
    calculation: {
      label: "Completeness proportion",
      variable: "Completeness",
      numerator: "present values",
      denominator: "expected values",
      description: "Completeness as a proportion equals present values divided by expected values",
    },
    comparison: {
      title: "Four checks for an employee dataset",
      columns: ["Dimension", "Check", "Example"],
      rows: [
        ["Accuracy", "Does it match reality?", "Age 30 is wrong if the employee is 25."],
        ["Completeness", "Is the required value present?", "A salary cell is blank."],
        ["Consistency", "Is the same value represented in the same way?", "US, USA, and United States mean the same country."],
        ["Validity", "Does it follow the allowed format or rule?", "2024-31-13 fails a YYYY-MM-DD date rule."],
      ],
    },
    worked: {
      title: "Check the age and count the available salaries",
      steps: [
        ["Check the age twice", "Age 30 can pass an allowed-range check. Compare it with the real age of 25 to find the accuracy issue."],
        ["Count present salaries", "Of 200 expected salaries, 20 are missing. Subtract 200 − 20 = 180 present values."],
        ["Report both percentages", "Missingness is 20 ÷ 200 = 0.10, then 0.10 × 100 = 10%. Completeness is 180 ÷ 200 = 0.90, then 0.90 × 100 = 90%."],
      ],
    },
    takeaway: "A value can pass one quality check and fail another. Multiply the completeness proportion by 100 to report it as a percentage.",
    mistake: "Checking that a date or age is allowed is a validity check. Checking that it matches a trusted record is an accuracy check.",
    practice: [
      ["An employee is 25 and their record says 30. Which quality check clearly fails?", "Accuracy fails because the recorded value does not match the real age.", "Validity can still pass if 30 is an allowed age."],
      ["In a field with 50 expected values and 5 blanks, what percentage is complete?", "There are 50 − 5 = 45 present values.", "45 ÷ 50 = 0.90, or 90% complete."],
      ["Which issue do US, USA, and United States illustrate when they appear in the same country column?", "Inconsistency. These labels refer to the same place and need a common representation for reliable grouping."],
      ["Why is 2024-31-13 invalid when the expected format is YYYY-MM-DD?", "The second part is the month, and 31 is not an allowed month."],
    ],
  },
  missingness: {
    opening: "Two surveys each have ten blank salaries. One lost responses randomly after a software failure. In the other, people on very high salaries deliberately skipped the question. The count is the same, but the gaps tell different stories.",
    definition: "A missingness mechanism describes what the chance of a blank depends on. Ask whether it depends on any data, on other recorded fields, or on information that remains unobserved.",
    comparison: {
      title: "Classify why a value is missing",
      columns: ["Mechanism", "What drives the gaps?", "Course example"],
      rows: [
        ["MCAR", "Independent of observed and unobserved data", "A random software failure loses some responses."],
        ["MAR", "Explained by recorded data after accounting for those fields", "Reporting differs by recorded age."],
        ["MNAR", "Still depends on unobserved information after accounting for recorded fields", "High earners are less likely to disclose their salary."],
      ],
    },
    worked: {
      title: "Follow the clue behind a blank salary",
      steps: [
        ["Look for an external random event", "If response loss is independent of the people and their answers, it fits Missing Completely at Random (MCAR)."],
        ["Check what is already recorded", "If reporting depends on recorded age and, within each age group, does not depend on salary itself, it fits Missing at Random (MAR)."],
        ["Ask what is still hidden", "If higher earners are more likely to hide salary even after you account for observed fields, the missing value itself affects reporting. That fits Missing Not at Random (MNAR)."],
      ],
    },
    takeaway: "The same missing percentage can come from different mechanisms. Work out what is known about the reason for the gap before choosing a fix.",
    mistake: "MAR does not mean the blanks are scattered randomly across the whole dataset. They can be more common in particular observed groups.",
    practice: [
      ["A software failure loses a random subset of responses independently of who answered and what they entered. Which mechanism fits?", "MCAR, because the probability of losing a response is unrelated to the data."],
      ["Income reporting differs by recorded age. Within each age group it does not depend on income itself. Which mechanism fits?", "MAR. Recorded age explains the difference in reporting."],
      ["High earners skip the salary question more often even within the same department. Which mechanism fits?", "MNAR. The unreported salary still affects whether it is missing after grouping by department."],
      ["Can a missing-value count tell you which mechanism caused the gaps?", "A count tells you how many values are absent.", "Study what happened during collection and what is known about the affected rows to reason about the mechanism."],
    ],
  },
  "duplicates-and-noise": {
    opening: "A migration copies the same employee record twice. Elsewhere, someone types 54 instead of 45. Both affect the dataset, but one adds an extra record and the other changes a value.",
    definition: "A duplicate repeats a record. Noise introduces unwanted error or variation. Attribute noise affects an input feature such as age. Class noise affects the target label a model learns to predict.",
    comparison: {
      title: "Recognise each issue in the records",
      columns: ["Issue", "Example", "First check"],
      rows: [
        ["Duplicate", "A migration repeats the whole employee row.", "Check which fields repeat and whether they represent the same event."],
        ["Attribute noise", "An employee’s age is mistyped.", "Check the value against its source or validation rule."],
        ["Class noise", "A training example has the wrong target label.", "Review the label against its source."],
      ],
    },
    worked: {
      title: "Sort three problems from one migration",
      steps: [
        ["Check the repeated record", "If the same 30,000 salary record was accidentally copied twice, an employee payroll sum overcounts by 30,000. Confirm the repeat before keeping only one record."],
        ["Check the mistyped feature", "An age changes from 45 to 54. Age is a model input, so this is attribute noise. Use the source to correct it if possible."],
        ["Check the target", "If a training record was assigned the wrong outcome, it is class noise. A model may learn from the wrong example unless the label is reviewed."],
      ],
    },
    takeaway: "Find out what changed: the number of records, an input value, or the answer label. That tells you what to check next.",
    mistake: "A repeated employee ID alone does not prove rows are duplicates. An employee might have more than one legitimate record.",
    practice: [
      ["A customer submits exactly the same order twice by accident. What type of problem is it?", "It is a duplicate. Check the submission history to confirm both rows refer to the same intended order."],
      ["A typo records an age of 52 as 25. Which type of noise is this?", "Attribute noise, because one of the features changed."],
      ["A training record carries a wrong class label. Which type of noise is this?", "Class noise, because the incorrect value is in the target rather than an input."],
      ["How do validation and smoothing address different problems?", "Validation can flag entries that break an expected rule.", "Binning or smoothing may reduce unwanted variation in numerical values when that fits the problem."],
    ],
  },
  bias: {
    opening: "A report says most startups succeed. You find out it only surveyed companies that were still operating. The report could have recorded every answer accurately and still drawn a misleading conclusion.",
    definition: "Bias is a systematic distortion. It can come from who is included, which evidence is used, how a value was measured, or which past patterns are already present in the records.",
    comparison: {
      title: "Five ways a result can be skewed",
      columns: ["Bias", "Example"],
      rows: [
        ["Selection", "A survey reaches only smartphone users."],
        ["Confirmation", "A report shows only months that support its claim."],
        ["Historical", "Past hiring data reflects unequal treatment."],
        ["Measurement", "A miscalibrated device consistently reads high."],
        ["Survivorship", "A startup study excludes companies that shut down."],
      ],
    },
    worked: {
      title: "Audit a report that studied successful startups",
      steps: [
        ["Look for missing companies", "The report does not include closed startups. That is survivorship bias because inclusion depends on having survived."],
        ["Look at the instrument", "Suppose the measurement device also reads consistently higher than the true value. That is a separate source of distortion, measurement bias."],
        ["Decide what to investigate", "Check how the study could include closed companies and test the instrument against a reliable reference. The two problems need different checks."],
      ],
    },
    takeaway: "Ask who was left out and how the evidence was produced. More rows collected in the same way can still carry the same bias.",
    mistake: "A systematic shift can persist when you average hundreds of readings. Averaging does not correct a consistently miscalibrated device.",
    practice: [
      ["An online survey about all residents reaches only smartphone users. Which bias fits?", "Selection bias because the sample excludes residents who do not use smartphones."],
      ["A team omits results that contradict its original claim. Which bias fits?", "Confirmation bias because the team favours evidence that supports its existing belief."],
      ["A hiring model learns unequal patterns from old hiring decisions. Which bias fits?", "Historical bias, because past inequalities are already reflected in the records."],
      ["A sensor always reads too high, and a report excludes businesses that closed. Identify both issues.", "The sensor introduces measurement bias.", "Excluding businesses that closed creates survivorship bias."],
    ],
  },
  outliers: {
    opening: "Most salaries cluster near 50,000, but one is 90,000. It could belong to a real employee or be a typing error. First measure how unusual the value is, then investigate why it appears.",
    definition: "An outlier is an unusually distant observation. A Z-score measures distance from the mean in standard deviations and is most useful with roughly normal data. The interquartile range (IQR) measures the spread of the middle half of the data and is less sensitive to extremes.",
    calculation: {
      label: "Z-score",
      variable: "z",
      numerator: "value − mean",
      denominator: "standard deviation",
      description: "z equals the value minus the mean, divided by the standard deviation",
    },
    formula: {
      label: "IQR and outlier fences",
      formula: "IQR = Q₃ − Q₁\nLower = Q₁ − 1.5 × IQR\nUpper = Q₃ + 1.5 × IQR",
    },
    worked: {
      title: "Apply both outlier checks",
      steps: [
        ["Find distance in standard deviations", "For a salary of 90,000 with mean 50,000 and standard deviation 10,000, subtract 90,000 − 50,000 = 40,000. Divide 40,000 ÷ 10,000 = 4. Because |4| > 3, flag the salary."],
        ["Find the IQR and its fences", "In the separate quartile example, Q₁ = 20 and Q₃ = 40. Subtract 40 − 20 = 20, then multiply 1.5 × 20 = 30. The lower fence is 20 − 30 = −10. The upper fence is 40 + 30 = 70."],
        ["Compare values to the bounds", "80 exceeds the upper fence of 70, so flag it. 60 lies between −10 and 70 and stays inside the fences. A histogram shows the tail, a box plot shows flagged points beyond whiskers, and a scatter plot can show isolated observations."],
      ],
    },
    takeaway: "Choose a check that fits the data’s shape, and treat flagged points as candidates for investigation.",
    mistake: "Deleting a value just because it crossed a cutoff can remove a real and important observation. Check where it came from first.",
    practice: [
      ["Calculate the Z-score for 100 when the mean is 60 and the standard deviation is 10.", "Subtract 100 − 60 = 40. Divide 40 ÷ 10 = 4.", "The absolute Z-score is above 3, so flag it."],
      ["With Q₁ = 30 and Q₃ = 50, what are the IQR and both fences?", "IQR = 50 − 30 = 20. Multiply 1.5 × 20 = 30.", "Lower = 30 − 30 = 0 and upper = 50 + 30 = 80."],
      ["If the upper fence is 80, how do you handle 90?", "Flag 90 because it is greater than 80.", "Check the record and source before deciding whether to keep or correct it."],
      ["Which of the two checks is less sensitive to extremes, and why?", "IQR, because it uses the quartiles instead of the mean and standard deviation, which extreme values can pull or stretch."],
    ],
  },
  "missing-data-strategies": {
    opening: "Two departments report different salary ranges. If you fill every blank salary with the same number, you can put an unusually high salary into one group and an unusually low salary into the other.",
    definition: "Imputation fills a gap with an estimate. Choose the method using the amount of missing data, what you know about why it is missing, and how much useful information you would lose by deleting rows.",
    comparison: {
      title: "Week 2 rules of thumb for missing data",
      columns: ["Missing share", "What to consider"],
      rows: [
        ["Below 5%", "Consider deletion if missingness is completely random and losing rows is acceptable."],
        ["5% through 30%", "Consider imputation using a suitable estimate."],
        ["Above 30%", "Investigate whether the field is still useful before deciding how to handle it."],
      ],
    },
    worked: {
      title: "Choose a fill rule for salary gaps",
      steps: [
        ["Count the gaps", "Of 500 salaries, 100 are absent. Divide 100 ÷ 500 = 0.20, or 20% missing. There are 500 − 100 = 400 present, so completeness is 400 ÷ 500 = 0.80, or 80%."],
        ["Estimate within each department", "For IT, average the middle pair: (50,000 + 60,000) ÷ 2 = 55,000. For HR, (20,000 + 30,000) ÷ 2 = 25,000. Use the relevant median for each gap."],
        ["Preserve evidence of the gap", "Before filling anything, record a flag of 1 for each missing salary and 0 otherwise. The lab keeps this flag so you can tell which values were imputed."],
      ],
    },
    takeaway: "For numerical gaps, consider the mean for roughly symmetric data and the median for skewed data. For categories, the mode is the most frequent observed value.",
    mistake: "Percentages are course guidelines. A small missing share can still be misleading if people with particular salaries are more likely to withhold them.",
    practice: [
      ["Of 200 salaries, 20 are missing. How much is missing and how much is complete?", "20 ÷ 200 = 0.10, or 10% missing.", "The remaining 180 ÷ 200 = 0.90, or 90%, is complete."],
      ["Find the median of [20,000, 30,000] for imputation.", "With two observed salaries, average the middle pair: (20,000 + 30,000) ÷ 2 = 25,000."],
      ["Which method would you consider for missing categorical ratings?", "Use the mode if it is suitable. Find the most frequent observed rating and use it for the gap."],
      ["Why create the flag before filling the missing salary?", "Before imputation, the empty cell identifies a missing value.", "After filling it, a value is present, so testing for missingness then would miss the original gap."],
    ],
  },
};
