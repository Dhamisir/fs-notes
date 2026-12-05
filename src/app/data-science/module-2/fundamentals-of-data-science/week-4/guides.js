export const guides = {
  "data-model": {
    opening: "Someone asks you what a house might cost. You know its size and the local price per square foot. A simple rule can turn those two pieces of information into an estimate.",
    definition: "In this week, a data model maps input variables to an output. The inputs are called features. The value you want to estimate is the target. The rule connecting them can be a formula or a trained model.",
    worked: {
      title: "Estimate a house price",
      steps: [
        ["Identify the inputs", "In this simplified example, the house is 1,000 square feet and the rate is ₹5,000 per square foot."],
        ["Apply the rule", "Multiply size by rate. The square feet cancel the ‘per square foot’ in the rate, leaving a price in rupees."],
        ["Read the output", "1,000 × ₹5,000 = ₹50,00,000, or ₹50 lakh. This is the estimate the model produces."],
      ],
    },
    takeaway: "Ask what goes in, what rule acts on it, and what comes out.",
    mistake: "Calling the house price an input confuses the estimate with the facts the model uses to make it.",
    practice: [
      ["What are the two features and the target in the house-price example?", "Size and rate per square foot are the inputs.", "The price is the target the rule estimates."],
      ["Estimate the price for 1,200 square feet at ₹4,000 per square foot.", "Multiply 1,200 × ₹4,000 to get ₹48,00,000, or ₹48 lakh."],
      ["Does the size-times-rate rule count as a model even though it was not trained?", "Yes. In this lesson, it counts as a model because it maps inputs to an output using a defined rule."],
      ["In the diabetes example, what plays the same role as the estimated house price?", "Disease progression plays the role of the target, the quantity the model is trying to predict."],
    ],
  },
  "features-and-target": {
    opening: "Give a model the measurements it is allowed to use and keep the answer in a separate place. In the diabetes example, age, BMI, and blood pressure are the clues. Disease progression is the answer to predict.",
    definition: "Features are the inputs in X. The target is the output in y. Each row in X represents one observation, and the matching entry in y holds that observation’s target. Choose the target from the question you want to answer.",
    comparison: {
      title: "Count the columns in the diabetes example",
      columns: ["Object", "Contents", "Shape"],
      rows: [
        ["Full dataset", "Four patients, each with three inputs and a progression score", "(4, 4)"],
        ["X", "Age, BMI, and blood pressure for every patient", "(4, 3)"],
        ["y", "One progression score per patient", "(4,)"],
      ],
    },
    worked: {
      title: "Separate inputs from salary in a 500-record table",
      steps: [
        ["Start with the prediction goal", "The table has Age, Experience, Education, and Salary. The model should predict Salary, so Salary belongs in y."],
        ["Count the features", "Keep Age, Experience, and Education in X. There are 500 observations and three input columns, so X has shape (500, 3)."],
        ["Count the targets", "There is one salary for each of the 500 observations. As a one-dimensional array, y has shape (500,)."],
      ],
    },
    takeaway: "Count samples down the rows and input features across the columns. A one-dimensional y needs one value per sample.",
    mistake: "Including the target in X lets the model see the answer. The target is determined by the goal, even when the target column is in the middle of the table.",
    practice: [
      ["What are the features and target when predicting progression in the four-patient example?", "Age, BMI, and blood pressure are the features.", "Disease progression is the target."],
      ["A table has eight patients and four columns, including one target. What are the shapes?", "Remove one target column from the inputs: 4 − 1 = 3 features. X has shape (8, 3).", "y has eight target values in a one-dimensional array, so its shape is (8,)."],
      ["What happens if the prediction goal changes from disease progression to blood pressure?", "Blood pressure becomes y and is excluded from X.", "Choose from the remaining fields based on what will be available when you make the prediction."],
      ["Why does y have shape (500,) in the example rather than (500, 1)?", "The example stores y as a one-dimensional vector. A two-dimensional table with one column would have shape (500, 1)."],
    ],
  },
  covariance: {
    opening: "People with more experience often earn more. A higher product price can go with lower demand. In the first case the values tend to move together, and in the second they move in opposite directions.",
    definition: "Covariance measures how two variables vary together. Compare each value with its own mean, then see whether the two differences tend to have the same sign. The resulting number depends on the units used.",
    worked: {
      title: "Find the sample covariance of experience and salary",
      steps: [
        ["Find the averages", "The course example pairs 1, 2, and 3 years with salaries of ₹20,000, ₹30,000, and ₹40,000. Average experience is (1 + 2 + 3) ÷ 3 = 2. Average salary is (20,000 + 30,000 + 40,000) ÷ 3 = 30,000."],
        ["Pair the differences from the means", "Experience differences are −1, 0, and 1. Salary differences are −10,000, 0, and 10,000. Their paired products are (−1) × (−10,000) = 10,000, 0 × 0 = 0, and 1 × 10,000 = 10,000."],
        ["Add, divide, and interpret", "The lab’s sample covariance divides by the number of pairs minus one. That gives (10,000 + 0 + 10,000) ÷ (3 − 1) = 20,000 ÷ 2 = 10,000. It is positive because below-average experience goes with below-average salary and vice versa."],
        ["Change the salary unit", "In thousands of rupees, each salary difference is divided by 1,000, so the covariance becomes 10,000 ÷ 1,000 = 10. The direction stays positive."],
      ],
    },
    takeaway: "A positive sign suggests same-direction movement, and a negative sign suggests opposite-direction movement. A value near zero suggests little linear co-movement.",
    mistake: "Comparing the sizes of covariances across different units can be misleading. The same experience and salary data gave both 10,000 and 10.",
    practice: [
      ["What sign would you expect for product price and demand in the course example?", "Negative. Demand falls as price rises, so their deviations tend to have opposite signs."],
      ["Why does multiplying two negative deviations give evidence of positive covariance?", "Both values are below their own means, so they move in the same direction for that pair.", "Their product is positive."],
      ["A covariance is −6,000 with prices in rupees. What happens when you measure prices in thousands of rupees?", "Divide the original covariance by 1,000: −6,000 ÷ 1,000 = −6.", "The sign remains negative."],
      ["What can a covariance near zero tell you?", "It suggests little linear co-movement.", "There can still be a nonlinear relationship."],
    ],
  },
  correlation: {
    opening: "The same salary data gave different covariance values when the units changed. To compare relationships without worrying about rupees versus thousands of rupees, put both variables on a common scale.",
    definition: "Pearson correlation divides covariance by the product of the two standard deviations. A standard deviation describes how spread out a variable’s values are. The resulting correlation r has no units and ranges from −1 to +1.",
    calculation: {
      label: "Pearson correlation",
      variable: "r",
      numerator: "Cov(X, Y)",
      denominator: "σₓ × σᵧ",
      description: "r equals covariance of X and Y divided by the product of their standard deviations",
    },
    comparison: {
      title: "Covariance and correlation",
      columns: ["Measure", "What it tells you", "Scale"],
      rows: [
        ["Covariance", "Direction of linear co-movement", "Depends on units"],
        ["Correlation", "Direction and strength of linear association", "Unitless, from −1 to +1"],
      ],
    },
    worked: {
      title: "Turn a covariance of 20 into a correlation",
      steps: [
        ["Write down the inputs", "Covariance is 20. The standard deviations are 5 for X and 8 for Y."],
        ["Compute the denominator", "Multiply the two standard deviations: 5 × 8 = 40."],
        ["Divide and interpret", "20 ÷ 40 = 0.50. The positive sign means the variables tend to increase together."],
      ],
    },
    takeaway: "Divide by the product of both standard deviations to put a linear relationship on a comparable scale.",
    mistake: "Adding 5 and 8 gives the wrong denominator. Use multiplication and retain the covariance’s sign.",
    practice: [
      ["Find r for covariance −24 and standard deviations 6 and 5.", "Multiply the standard deviations: 6 × 5 = 30.", "Divide −24 ÷ 30 = −0.80. This is a strong negative linear association in the course example."],
      ["If covariance is 12 and the standard deviations are 3 and 8, what is r?", "The denominator is 3 × 8 = 24.", "Divide 12 ÷ 24 = 0.50."],
      ["Why are correlation values easier to compare than raw covariances?", "Correlation uses a unitless scale from −1 to +1.", "Changing the units of one variable by a positive factor does not change its correlation with the other."],
      ["If covariance is zero and both standard deviations are positive, what is r?", "The denominator is positive and the numerator is zero.", "The result is 0. That indicates no linear correlation."],
    ],
  },
  "interpreting-correlation": {
    opening: "A scatterplot can look like a line going uphill or a line going downhill. A tight downhill line is still a strong linear pattern. Read the direction and the strength separately.",
    definition: "The sign of r gives the direction. Its absolute value gives the linear strength. Values of +1 and −1 are perfect linear relationships in opposite directions. Near-zero values can still hide a curved relationship. Weak and strong are descriptive labels in these examples.",
    worked: {
      title: "Compare −0.95 with +0.40",
      steps: [
        ["Compare the magnitudes", "Ignore the signs for this step. The magnitudes are 0.95 and 0.40. Since 0.95 is closer to 1, that pair has the stronger linear relationship."],
        ["Put the signs back", "The stronger pair tends to move in opposite directions because its correlation is negative. The +0.40 pair tends to rise together."],
        ["Try a closer comparison", "In the diabetes example, BMI has r = 0.59 with progression and s5 has r = 0.57. Compare 0.59 and 0.57. BMI has the slightly stronger linear association."],
      ],
    },
    takeaway: "Use the sign to say which way the relationship moves and the magnitude to say how strong the straight-line pattern is.",
    mistake: "A negative r can be stronger than a positive r. Compare distances from zero when ranking strength.",
    practice: [
      ["Which is stronger, +0.65 or −0.95? Give the direction as well.", "Compare |+0.65| = 0.65 with |−0.95| = 0.95.", "The stronger correlation is −0.95 and its direction is negative."],
      ["What does r = −1 mean on a scatterplot?", "The points fall on a perfect straight line that slopes down from left to right."],
      ["Can r = 0 occur when y still depends on x?", "Yes. A curved pattern can rise on one side and fall on the other so there is no overall linear trend."],
      ["Compare +0.60 and −0.60.", "Both have magnitude 0.60 and the same linear strength.", "The directions differ. One pair tends to rise together, and the other tends to move in opposite directions."],
    ],
  },
  "correlation-and-causation": {
    opening: "A shop sells more ice cream on hot days. A swimming area also reports more drowning incidents during hot weather. The two counts may rise together even if buying ice cream has no effect on swimming safety.",
    definition: "Correlation is an association between variables. Causation means a change in one variable produces a change in another. A third factor can influence both observations and help explain why they move together.",
    comparison: {
      title: "Two different questions",
      columns: ["Question", "What you are checking"],
      rows: [
        ["Association", "Do ice cream sales and drowning incidents rise together?"],
        ["Cause", "Does changing one actually change the other?"],
      ],
    },
    worked: {
      title: "Follow the two paths from hot weather",
      steps: [
        ["Start with the observation", "Ice cream sales and drowning incidents can both increase in summer."],
        ["Trace the first path", "Hot weather can lead more people to buy ice cream."],
        ["Trace the second path", "The same weather can lead more people to swim. More swimming can increase exposure to drowning risk. The shared factor explains how the counts can move together."],
      ],
    },
    takeaway: "When two variables are correlated, ask what else could influence them both.",
    mistake: "A strong association alone does not show that an action affecting one variable will change the other.",
    practice: [
      ["What third factor links ice cream sales and drowning incidents in the course example?", "Hot weather can increase ice cream purchases and swimming activity.", "More swimming can increase exposure to drowning risk."],
      ["Would banning ice cream necessarily reduce drowning incidents?", "The observed association does not support that conclusion.", "The proposed explanation connects drowning risk to increased swimming during hot weather."],
      ["What is the difference between an association and a cause?", "An association means two variables vary together.", "A cause is something that produces a change in the outcome."],
      ["Does a correlation close to +1 solve the causation question?", "It describes a strong positive linear association.", "A third factor can still explain that relationship."],
    ],
  },
  multicollinearity: {
    opening: "Suppose a house listing gives the same floor area in square feet and square metres. Both columns can help estimate the price on their own. If you give the model both, which column should get credit for the size effect?",
    definition: "Multicollinearity occurs when one input can be explained closely by a linear combination of other inputs. It makes individual regression coefficients harder to interpret and can make their estimates unstable. Redundant inputs may add complexity without much predictive benefit.",
    comparison: {
      title: "Check which variables you are comparing",
      columns: ["Pair", "What it tells you"],
      rows: [
        ["Feature and feature", "Strong association may indicate overlap between inputs."],
        ["Feature and target", "Strong association may indicate an input is predictive."],
      ],
    },
    worked: {
      title: "Spot repeated information in the house-size columns",
      steps: [
        ["Compare what the fields measure", "A house listed as 1,000 square feet is about 92.9 square metres. Another listed as 1,500 square feet is about 139.4 square metres."],
        ["Identify the relationship", "The second column converts the first using a fixed multiplier and rounds the result. Both describe the same floor area."],
        ["Imagine fitting with both", "The regression can have trouble assigning a separate effect to each column because they move together. Check input-to-input relationships, as in the course’s cholesterol and LDL example with r = 0.90."],
      ],
    },
    takeaway: "Use feature-to-feature relationships to spot possible overlap. The next lesson checks how well all other inputs explain a feature together.",
    mistake: "A large correlation between house size and house price is a feature-to-target association. That comparison alone does not diagnose multicollinearity.",
    practice: [
      ["Are Experience and Experience_Months redundant when months always equals years × 12?", "Yes. You can derive either column from the other using a fixed multiplier."],
      ["Why can the individual coefficients be unstable when predictors overlap?", "The data gives little evidence to separate their individual effects.", "Small changes to the data may shift how the estimated effect is divided between the predictors."],
      ["Which is more relevant when checking multicollinearity, correlation between Age and Salary or between Age and Experience? Assume Salary is the target.", "Age and Experience are both inputs, so their relationship is relevant to overlap among predictors."],
      ["If two columns contain the same house size in different units, what simplification can you try?", "Keep one of the unit columns and drop the other.", "Check how the fitted model behaves after the change."],
    ],
  },
  vif: {
    opening: "Two columns can overlap. Sometimes a single column can also be explained by several others working together. To check this, temporarily treat the column you are investigating as the value to predict.",
    definition: "Variance Inflation Factor (VIF) measures how much the other inputs inflate uncertainty in a regression coefficient. To calculate it, predict the chosen feature from all the other features and use the resulting R², the fraction of its variation explained.",
    calculation: {
      label: "Variance Inflation Factor",
      variable: "VIF",
      numerator: "1",
      denominator: "1 − R²",
      description: "VIF equals one divided by one minus R squared",
    },
    comparison: {
      title: "Interpret VIF using the course’s rules of thumb",
      columns: ["Value", "Interpretation"],
      rows: [
        ["1", "No linear association with the other inputs"],
        ["Above 1 through 5", "Generally acceptable, with 5 at the warning threshold"],
        ["Above 5 through 10", "Investigate"],
        ["Above 10", "Severe multicollinearity"],
      ],
    },
    worked: {
      title: "Compare two features with different R² values",
      steps: [
        ["Calculate the first VIF", "With R² = 0.50, the remaining fraction is 1 − 0.50 = 0.50. Divide 1 ÷ 0.50 = 2. This is generally acceptable by the course rule."],
        ["Calculate the second VIF", "With R² = 0.90, the remaining fraction is 1 − 0.90 = 0.10. Divide 1 ÷ 0.10 = 10. Investigate this value. The course labels values above 10 severe."],
        ["Connect the numbers to the dataset", "In the diabetes example, s1 has a VIF of 5.9 and s2 has 5.6. Both exceed 5, so both warrant investigation."],
      ],
    },
    takeaway: "As the other inputs explain more of a feature, the denominator gets smaller and its VIF gets larger.",
    mistake: "Use the R² from predicting the selected feature with the other inputs. The house-price model’s R² for predicting price answers a different question.",
    practice: [
      ["Calculate and interpret VIF for R² = 0.80.", "Subtract: 1 − 0.80 = 0.20.", "Divide: 1 ÷ 0.20 = 5. It is at the course warning threshold."],
      ["Calculate and interpret VIF for R² = 0.95.", "Subtract: 1 − 0.95 = 0.05.", "Divide: 1 ÷ 0.05 = 20. It is above 10, so the course treats it as severe."],
      ["What does R² = 0 give for VIF?", "The denominator is 1 − 0 = 1, so VIF is 1.", "The other features explain none of the chosen feature’s variation in this linear check."],
      ["What happens when a feature is a perfect copy of another feature in different units?", "The other features explain it perfectly, giving R² = 1.", "The denominator is zero, so VIF is unbounded for that exact relationship."],
    ],
  },
  "importance-and-redundancy": {
    opening: "A house’s floor area can be useful for predicting its price. But if the same dataset also gives that area in a second unit, the extra column may contribute almost no new information.",
    definition: "Feature importance describes how much a feature contributes according to a fitted model. Redundancy describes how much information a feature shares with others. These answer different questions, so a useful feature can still be redundant.",
    comparison: {
      title: "Decide what your check should measure",
      columns: ["Check", "Question"],
      rows: [
        ["Feature importance", "How much did this fitted model use the feature?"],
        ["Redundancy", "How much of the feature’s information is already available elsewhere?"],
      ],
    },
    worked: {
      title: "Read a ranking, then check whether a column adds anything unique",
      steps: [
        ["Read the importance scores", "In the course’s Random Forest example, BMI scores 0.32 and s5 scores 0.28. BMI ranks higher in that fitted model."],
        ["Find an overlapping pair", "The course compares s1 and s2. If s1 already contains much of the useful information in s2, retaining both may add little."],
        ["Remove one and compare", "Fit with and without s2 and compare R² under the same evaluation conditions. In the course example the score changes little. The salary lab demonstrates this idea with training scores, which describe the fit on rows already used for training."],
      ],
    },
    takeaway: "Use importance to see what a model relies on. Use an overlap check and a before-and-after comparison to judge what is redundant.",
    mistake: "An importance ranking applies to that fitted model. It does not show that changing the feature would cause the target to change.",
    practice: [
      ["Which ranks higher in the course’s Random Forest example, BMI at 0.32 or s5 at 0.28?", "BMI ranks higher because 0.32 is greater than 0.28.", "That is a comparison within the fitted model."],
      ["Can salary in rupees be useful and still be redundant?", "Yes. It can help predict the target, but another column giving the same salary in thousands contains the same information."],
      ["What would you check after removing Experience_Months?", "Refit a comparable model without the feature and compare R² using the same evaluation data.", "Little change suggests the removed column added little unique predictive information in that comparison."],
      ["Does a high importance score prove that the feature causes the outcome?", "It describes the fitted model’s use of the input.", "A model can rely on a feature that is associated with the outcome for other reasons."],
    ],
  },
};
