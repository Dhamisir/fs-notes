export const guides = {
  "data-pipelines": {
    opening: "Imagine your subscription team receives a new customer list every morning. On Monday you fill missing values, convert city names to numbers, and scale monthly spending. On Tuesday someone skips scaling. The model now receives a different kind of input, even though the columns have the same names.",
    definition: "A data pipeline runs a defined sequence of processing steps automatically. Preprocessing is the work that prepares raw data for a model. Putting that work in a pipeline makes it easier to repeat, reuse, and share as the team or dataset grows.",
    worked: {
      title: "Follow a churn record",
      steps: [
        ["Start with the raw row", "A Mumbai customer has a Basic plan and no monthly spending value. The team wants to predict churn, which means the customer may leave."],
        ["Prepare the features", "Fill the missing spend using a rule learned from training data. Encode the city and plan as number columns and scale the numerical values."],
        ["Send the prepared row to the classifier", "The classifier predicts whether the customer stays (0) or leaves (1). Tomorrow’s records go through the same steps in the same order."],
      ],
    },
    takeaway: "A pipeline records the order once and runs it for every batch. The next topic shows what happens when a test row reaches a step too early.",
    mistake: "Running the same scripts by hand can still produce different inputs if a teammate skips a step or runs the steps in a different order.",
    practice: [
      ["What are the inputs and output of the customer churn workflow?", "The input is raw customer information, such as age, spend, city, and plan.", "The output is a prediction of whether each customer stays or leaves."],
      ["Which operations prepare a missing spend value and a city name for the model?", "Use a missing-value rule for spend.", "Encode the city into numerical inputs. The prepared values can then go to the model."],
      ["Give two problems a team can encounter with manual preprocessing.", "A teammate can skip a step such as scaling.", "Two people may process the same input differently, making results harder to repeat."],
      ["Why share a pipeline with a colleague who runs the same analysis?", "They can run the same steps in the defined order.", "They can also inspect the shared workflow to see how the data was prepared."],
    ],
  },
  "sklearn-pipeline": {
    opening: "Suppose the test set contains one unusually high monthly spend. If you let the scaler see that value while it learns, it changes how even the training customers are represented. The test set has already influenced the model’s inputs.",
    definition: "Scikit-learn’s Pipeline chains named steps. For churn, SimpleImputer fills gaps, StandardScaler scales numbers, and LogisticRegression predicts the class. Data leakage happens when information that should be held out influences fitting.",
    comparison: {
      title: "What each method does",
      columns: ["Method", "What happens"],
      rows: [
        ["fit()", "Learn values or model parameters from training data."],
        ["transform()", "Apply values already learned by a preprocessing-only pipeline."],
        ["fit_transform()", "Learn and then apply the transformation to the supplied data."],
        ["predict()", "Prepare inputs and return predictions when the final step is a trained classifier."],
      ],
    },
    calculation: {
      label: "Standardising a value",
      variable: "z",
      numerator: "value − training mean",
      denominator: "training standard deviation",
      description: "z equals value minus the training mean, divided by the training standard deviation",
    },
    worked: {
      title: "See what leaks when you scale too early",
      steps: [
        ["Split the example first", "Use spends of 100 and 300 for training and hold 900 out for testing. This is a simplified calculation to isolate the scaler."],
        ["Fit the scaler on training", "The mean is (100 + 300) ÷ 2 = 200. Each value is 100 away from 200, so the standard deviation used by StandardScaler is √((100² + 100²) ÷ 2) = 100."],
        ["Transform with those values", "The first training spend becomes (100 − 200) ÷ 100 = −1. The held-out spend becomes (900 − 200) ÷ 100 = 7. A large scaled test value is possible."],
        ["Compare the leaky order", "If you fit before splitting, the mean becomes (100 + 300 + 900) ÷ 3 = 1,300 ÷ 3 ≈ 433.33. The held-out customer has changed the baseline used on training."],
      ],
    },
    takeaway: "Split first, fit on training, then use the same fitted transformations on held-out rows.",
    mistake: "Calling fit_transform() on the test set learns a fresh transformation from test data. Use transform() on fitted preprocessing or predict() on the full fitted pipeline.",
    practice: [
      ["You fit StandardScaler on training spends 200 and 400. What are the mean and standard deviation?", "The mean is (200 + 400) ÷ 2 = 300.", "The distances from 300 are both 100, so the standard deviation is √((100² + 100²) ÷ 2) = 100."],
      ["Using the mean of 300 and standard deviation of 100, transform a held-out spend of 500.", "Subtract the training mean: 500 − 300 = 200.", "Divide by the training standard deviation: 200 ÷ 100 = 2."],
      ["What changes if you learn the median before the split and use it to fill training gaps?", "The median can be affected by values in the held-out rows.", "Those test values can now influence what the model learns from the training rows."],
      ["Which method runs a fitted preprocessing-only pipeline on new rows? Which method runs a pipeline ending in LogisticRegression?", "Use transform() for the fitted preprocessing-only pipeline.", "Use predict() for the pipeline ending in the trained classifier. It applies preprocessing on the way to the model."],
    ],
  },
  "modular-thinking": {
    opening: "The team decides to replace missing spend with an average. Imagine digging through one long script to find where the old rule is used. Now imagine finding a clearly named imputer step and making the edit there.",
    definition: "Modular thinking gives each part of the workflow a clear job. The imputer fills gaps, the scaler adjusts numbers, the encoder represents categories, and the model predicts. Clear boundaries make changes and debugging easier.",
    worked: {
      title: "Change just the missing-value rule",
      steps: [
        ["See what the old step learns", "For observed training spends of 400, 600, and 1,400, the median is 600 because it is the middle sorted value."],
        ["Switch the strategy", "Set the numeric imputer to mean. The same observed amounts now give (400 + 600 + 1,400) ÷ 3 = 2,400 ÷ 3 = 800."],
        ["Refit the workflow", "Keep the existing scaler, encoder, and model definitions. The scaler and model still need to learn again because the prepared training values have changed."],
      ],
    },
    takeaway: "A local code change can affect later steps. Keep their definitions and refit when the data they learn from changes.",
    mistake: "Changing the imputer’s setting does not update an already fitted model. Retrain the updated pipeline before using it.",
    practice: [
      ["City labels turn into unexpected columns. Which block should you check first?", "Start with the encoder, which is responsible for turning labels into columns."],
      ["For training spends 200, 500, and 1,100, what will median and mean imputation each use?", "The middle of the sorted values is 500, so the median is 500.", "The mean is (200 + 500 + 1,100) ÷ 3 = 1,800 ÷ 3 = 600."],
      ["Does changing the numeric imputer require rewriting the encoder?", "No. The encoder still handles categorical fields using the same definition.", "Refit the pipeline so dependent steps learn from the newly prepared training data."],
      ["Why is a named imputer step useful when debugging missing values?", "You know which step to inspect for the fill rule.", "You can check that its output contains the values you expected before looking at the rest of the pipeline."],
    ],
  },
  "feature-types": {
    opening: "Look at a customer’s row. ₹800 is an amount you can compare with ₹500. Delhi is a label. Giving Delhi the number 2 and Mumbai the number 1 would make a numerical gap where there’s no real quantity to measure.",
    definition: "A feature is an input the model uses. A target is what it learns to predict. In the subscription data, Age and Monthly Spend are numerical features, City and Plan Type are categorical features, and Churned is the target.",
    comparison: {
      title: "Four customers in the Week 7 example",
      columns: ["Age", "Spend", "City", "Plan", "Churned"],
      rows: [
        ["25", "500", "Mumbai", "Basic", "0"],
        ["32", "800", "Delhi", "Premium", "1"],
        ["47", "1,200", "Bengaluru", "Basic", "0"],
        ["51", "Missing", "Mumbai", "Premium", "1"],
      ],
    },
    worked: {
      title: "Prepare one row from the two feature types",
      steps: [
        ["Fill the numerical gap", "The lab holds out the 32-year-old. For the 51-year-old’s missing spend, use the observed training values of 500 and 1,200. Their median is (500 + 1,200) ÷ 2 = 850. StandardScaler runs after this fill."],
        ["Prepare the category", "A missing city would be filled with the most frequent training city, Mumbai. The encoder then makes one column for each learned city. With columns Bengaluru and Mumbai in that order, Mumbai becomes [0, 1]."],
        ["Keep the label separate", "This customer’s Churned value is 1, meaning they left. The model uses it during training as the answer to predict."],
      ],
    },
    takeaway: "Use median then scale for numbers, and most-frequent fill then one-hot encoding for categories in this example.",
    mistake: "Including Churned in the model’s input features gives the model the answer it is supposed to predict.",
    practice: [
      ["Identify the two numeric features, the two categories, and the target.", "Age and Monthly Spend are numerical. City and Plan Type are categorical.", "Churned is the target. 0 means stayed, and 1 means left."],
      ["The observed training ages are 25, 47, and 51. What median fills a missing age?", "Order the ages as 25, 47, 51.", "The middle value is 47, so fill the gap with 47 before scaling."],
      ["A city is missing. The training cities are Mumbai, Bengaluru, and Mumbai. What is the first preprocessing step?", "Count the cities. Mumbai occurs twice and Bengaluru once.", "Fill the missing city with Mumbai, then one-hot encode it."],
      ["City columns appear as Bengaluru, then Mumbai. What is the encoding for Bengaluru, and why?", "Put 1 in the Bengaluru column, since this is the matching label.", "Put 0 in the Mumbai column. The resulting pair is [1, 0]."],
    ],
  },
  "column-transformer": {
    opening: "Take one customer row and imagine two workstations. One prepares age and spend. The other prepares city and plan. Both work on the same customer, so their results can be placed side by side before the model sees them.",
    definition: "ColumnTransformer selects column groups, applies the appropriate transformer to each group, and combines their outputs. Pipelines provide the order of operations inside each group and across the final workflow.",
    comparison: {
      title: "Which tool does which job?",
      columns: ["Tool", "Job", "Example"],
      rows: [
        ["Pipeline", "Runs steps in order", "Fill missing spend, then scale it"],
        ["ColumnTransformer", "Routes groups and joins their results", "Send spend and city to different branches"],
      ],
    },
    worked: {
      title: "Trace one customer through both branches",
      steps: [
        ["Split the fields", "For the 51-year-old in the lab, send Age and Monthly Spend to the numerical branch. Send Mumbai and Premium to the categorical branch."],
        ["Process the branches", "The numerical branch replaces missing spend with 850 and scales both numerical fields. The categorical branch encodes Mumbai and Premium using the city and plan columns learned from training."],
        ["Put the results side by side", "This fitted example produces 2 scaled numbers + 2 city indicators + 2 plan indicators = 6 features for the same customer. The outer Pipeline passes that combined row to LogisticRegression."],
      ],
    },
    takeaway: "ColumnTransformer decides where columns go. Pipeline decides what runs first and what runs next.",
    mistake: "A single scaler applied to all raw columns would receive city names as well as numbers. Route categorical inputs to their own branch.",
    practice: [
      ["Which tool sends Age and City to different processing branches?", "ColumnTransformer selects the Age and City columns for different transformers.", "Use a pipeline inside a branch when it has multiple steps."],
      ["Why does the numeric imputer come before the scaler?", "Imputation replaces the missing entries using the training median.", "Scaling then prepares the completed numerical values received from the imputer."],
      ["If the numeric branch outputs two columns and the categorical branch outputs five, how many inputs does the classifier get per customer?", "The transformed columns are placed side by side for the same customer.", "Add the groups: 2 + 5 = 7 columns."],
      ["Where does LogisticRegression go in the Week 7 workflow?", "Put it after the ColumnTransformer in the outer Pipeline.", "It receives the combined numerical features and produces churn predictions."],
    ],
  },
  "reuse-and-save": {
    opening: "Tomorrow’s customer list arrives with a blank age and a city the model has never seen. The training notebook is closed. Can you still make predictions without rebuilding everything?",
    definition: "A fitted pipeline remembers the preparation rules and trained model. It accepts raw rows with the expected input columns and applies the same rules it learned during training. That reduces training-serving mismatch, which happens when prediction-time data is prepared differently.",
    comparison: {
      title: "Decide what to save",
      columns: ["Save", "When it helps"],
      rows: [
        ["Cleaned dataset", "Avoid repeating a cleaning pass."],
        ["Transformed features", "Reuse the same prepared inputs across experiments."],
        ["Fitted pipeline", "Run preprocessing and prediction together on new raw rows."],
      ],
    },
    worked: {
      title: "Make a prediction after restarting Python",
      steps: [
        ["Start with the two raw rows", "The thread uses a 30-year-old customer from Mumbai with spend of 650 and a Standard plan, plus a customer from Pune with a missing age, spend of 900, and a Premium plan."],
        ["Load the fitted workflow", "Save the trained pipeline with joblib.dump() and reload your saved file with joblib.load(). The age imputer still knows that 47 is the training median."],
        ["Predict with the expected columns", "Pass both rows directly to predict(). In the lab, the encoder uses handle_unknown='ignore', so unfamiliar labels get zeros in that field’s indicator columns. Verify the predictions match those from before saving."],
      ],
    },
    takeaway: "Reuse the same fitted preprocessing and classifier when making predictions, even after restarting the notebook.",
    mistake: "Filling missing age using the new batch’s median changes the rules at prediction time. Let the fitted pipeline use the median it learned from training.",
    practice: [
      ["Which object should you save if you want to predict from raw rows after a restart?", "Save the fitted pipeline with joblib.dump().", "It contains the fitted preprocessing steps and trained classifier. Load it with joblib.load()."],
      ["The training age median is 47. A new batch has a median age of 30. What fills a missing age and why?", "The fitted imputer fills it with 47.", "Using the same training value avoids changing the input rules at prediction time."],
      ["What would you save to reuse identical prepared inputs across several experiments?", "Save the transformed features so each experiment starts from the same prepared input values."],
      ["With handle_unknown='ignore', what is the city encoding when Pune never appeared in training?", "There is no Pune indicator column in the fitted layout.", "The existing city indicators are all zero for that row. The other fields continue through their own steps."],
    ],
  },
  "reproducibility": {
    opening: "A teammate gets fewer churn predictions than you did yesterday. They can see the notebook, but they cannot tell which missing-value rule it used or whether they ran the same data split.",
    definition: "Reproducibility means repeating a workflow under the same conditions and obtaining consistent results. A pipeline gives your team the same steps, order, and transformations. Documentation makes it clear what to rerun and why each step exists.",
    comparison: {
      title: "A useful change record",
      columns: ["Record", "Example"],
      rows: [
        ["What", "Made the numeric imputer use the median before scaling."],
        ["Why", "Monthly Spend can be missing and needs a consistent fill rule."],
        ["When", "Record the date when you changed the rule."],
      ],
    },
    worked: {
      title: "Help a teammate reproduce the churn run",
      steps: [
        ["Check the inputs", "Use the same customer data and the same train/test split. The Week 7 lab sets random_state=42 so the split can be repeated."],
        ["Match the workflow", "Run the same version of the pipeline in the same order. Use the notes to check which imputation, scaling, and encoding settings were used."],
        ["Compare the outputs", "Rerun the lab on the same inputs and compare the predictions. If the results differ, the change record gives your teammate a starting point for investigating."],
      ],
    },
    takeaway: "A repeatable run needs the same conditions. Record what changed, why, and when.",
    mistake: "Saving a pipeline fixes its step order, but a different input dataset or split can still give a different result.",
    practice: [
      ["What does it mean to reproduce the Week 7 run?", "Use the same data, split, workflow, and settings.", "Rerun the steps and obtain consistent outputs under those conditions."],
      ["Why set random_state for the train/test split?", "It lets the split select the same rows when you rerun it on the same data.", "That makes results from two runs easier to compare."],
      ["What should you write down after changing the imputer?", "Record what step and setting changed, why you chose the new rule, and when you made the change."],
      ["Two teammates run the same pipeline code but see different results. What should they check?", "Compare the input data, the split, and the pipeline settings.", "Check the change notes to see whether they ran the same version and used the same conditions."],
    ],
  },
};
