export const guides = {
  "data-science-lifecycle": {
    opening: "An online store asks why sales are falling. One teammate sends an order spreadsheet. Another sends a chart. Before you can trust the chart, you need to know which records went into it and what happened to them along the way.",
    definition: "The data science lifecycle is a repeatable workflow that turns raw data into useful insights. It gives the team an order to follow and a record of decisions, so people can catch skipped steps, collaborate, and rerun the work.",
    worked: {
      title: "Follow the evidence from orders to a sales report",
      steps: [
        ["Start with the records", "Collect the store’s orders, including their dates, quantities, and prices."],
        ["Check and prepare the data", "Verify repeated order IDs before counting them. Convert confirmed records into monthly revenue totals."],
        ["Explain what you found", "Compare the monthly totals, chart the change, and keep a record of the checks so someone else can repeat the comparison."],
      ],
    },
    takeaway: "A lifecycle connects the records you start with to the conclusion you share. Each stage gives the next one something it can use.",
    mistake: "A polished chart can still be misleading if the underlying orders were never checked.",
    practice: [
      ["What comes in and what goes out in the store’s sales analysis?", "The inputs are raw records, such as orders, dates, quantities, and prices.", "The output is an insight the store can use, such as when the decline began."],
      ["Two people count orders differently. How does a defined lifecycle help?", "It gives both people the same order of steps and a place to record how they count the data.", "They can compare their decisions and repeat the same analysis."],
      ["Why save the cleaning decisions alongside the final chart?", "A teammate can trace which rows were corrected or removed and why.", "They can rerun the same steps and check whether they obtain the same result."],
      ["Your source file changes next month. What part of the previous work can you reuse?", "Reuse the documented workflow for checking, preparing, and comparing orders.", "Run it on the updated data and record which source was used."],
    ],
  },
  "core-workflow": {
    opening: "Suppose a November order appears twice. If you total revenue before checking it, November can look stronger than October. Trace one order through the five stages to see why their order matters.",
    definition: "Collect brings in the records. Clean fixes quality issues such as missing prices, invalid ages, and confirmed duplicates. Transform prepares the data through new features, date conversion, aggregation, or scaling and normalisation. Analyse looks for patterns, and visualise communicates the finding.",
    comparison: {
      title: "Cleaning and transformation in the sales example",
      columns: ["Stage", "Purpose", "Example"],
      rows: [
        ["Clean", "Correct a data problem", "Remove a confirmed duplicate order"],
        ["Transform", "Prepare values for analysis", "Multiply quantity by price and group revenue by month"],
      ],
    },
    worked: {
      title: "Compare monthly sales after checking a duplicate",
      steps: [
        ["Collect", "For this simplified example, pull order IDs, dates, quantities, and unit prices. Check what each column means and how often the source updates."],
        ["Clean", "Check two November rows with the same ID against the order record. If both rows refer to the same purchase, count it once."],
        ["Transform", "That order has 2 units at 100 each, so its revenue is 2 × 100 = 200. The other November order contributes 100. Add them to get 200 + 100 = 300."],
        ["Analyse", "October’s verified total is 400. Subtract November’s total: 400 − 300 = 100 less revenue."],
        ["Visualise", "Show October and November next to each other with a clear revenue axis so the 100 decline is easy to see."],
      ],
    },
    takeaway: "Cleaning makes records trustworthy. Transformation changes their representation so you can answer the question.",
    mistake: "Counting the repeated order would give November 300 + 200 = 500. That would turn a real decline into an apparent increase.",
    practice: [
      ["Which stage fetches customer records from MySQL, and what should you check about the source?", "Fetching records is collection.", "Check what the columns mean and how often the source updates before using the data."],
      ["Do you clean or transform when you fix an invalid age? What about converting daily sales to monthly totals?", "Handle the invalid age during cleaning because the value has a quality problem.", "Add daily sales into monthly totals during transformation because you are changing the level of detail."],
      ["A confirmed order contains four units at 25 each. Another contributes 40. What total goes into the monthly analysis?", "Multiply quantity by price: 4 × 25 = 100.", "Add both orders: 100 + 40 = 140."],
      ["A manager wants to see when sales began falling. Which stage answers the question and which shows the answer?", "Analyse compares revenue across months to find when it started falling.", "Visualise puts the finding in a chart with a clear timeline and revenue scale."],
    ],
  },
  "business-question": {
    opening: "Revenue falls from 400 to 300. Did fewer people order, or did orders get smaller? A chart of revenue alone leaves both explanations open.",
    definition: "An analytical question turns a business concern into something you can check with data. Choose the records, period, metrics, and comparison that can actually answer it.",
    worked: {
      title: "Find out what changed between October and November",
      steps: [
        ["Choose the scope", "Start with the last six months of orders, customers, and revenue. Use the current month versus the previous month for the first comparison."],
        ["Calculate average order value", "In this simplified example, October has 3 confirmed orders and revenue of 400. Divide 400 ÷ 3 ≈ 133.33 per order. November has 2 orders and revenue of 300. Divide 300 ÷ 2 = 150 per order."],
        ["Interpret both metrics", "Total revenue fell and there was one fewer order. Average order value rose from about 133.33 to 150. Investigate the lower order count before concluding why it fell."],
      ],
    },
    takeaway: "Decide what you need to learn before choosing which data to collect. Revenue and order count answer different parts of the sales question.",
    mistake: "A drop in total revenue does not by itself show that customers spent less per order.",
    practice: [
      ["What records and dates would you request for a first look at falling sales?", "Ask for orders with dates and revenue, plus relevant customer details.", "Use the last six months so you can compare the current month with earlier months."],
      ["Revenue is 720 across 6 orders. What is average order value?", "Divide revenue by the number of orders: 720 ÷ 6 = 120 per order."],
      ["Revenue fell and order count stayed the same. What happened to average order value?", "Average order value is total revenue divided by order count.", "With the same divisor and a smaller total, the average must fall."],
      ["Why might a detailed report on website clicks fail to help with this business question?", "Clicks alone do not show changes in completed orders or revenue.", "Start with the metrics that measure the sales decline, then use other records if they help explain it."],
    ],
  },
  reproducibility: {
    opening: "A teammate opens your sales notebook and gets a different November total. You both clicked Run. Did you use the same file, the same cleaning rules, and the same order of cells?",
    definition: "Reproducibility means another person can rerun an analysis under the same conditions and regenerate its results. Clear setup instructions, organised files, and a record of decisions make that possible.",
    comparison: {
      title: "What a teammate needs to rerun the notebook",
      columns: ["Record", "Why it helps"],
      rows: [
        ["Data and environment", "Run on the same inputs and setup"],
        ["Cell order", "Create each intermediate value before using it"],
        ["Markdown and change history", "Understand the rules and identify the version used"],
      ],
    },
    worked: {
      title: "Reproduce the November sales total",
      steps: [
        ["Find the same input and setup", "Use the documented sales file and analysis environment. Check that the file has the same reporting period."],
        ["Run the same notebook version from top to bottom", "Use the recorded duplicate rule before aggregating numbers. Keep source files organised so the notebook can find them."],
        ["Compare the results", "The same rows and rules should give the same November total. If one run counts a repeated 200 order, trace the difference back to cleaning."],
      ],
    },
    takeaway: "Sharing the code helps. Reproducing the result also requires the same inputs, environment, and steps.",
    mistake: "Getting a notebook to run once on your machine is not enough. Old values left in memory or a different input file can make the next run disagree.",
    practice: [
      ["What does reproducibility mean for the sales report?", "A teammate can run the same analysis under the same conditions.", "The results, such as the monthly totals, should match."],
      ["Give two notebook practices that help another person reproduce a run.", "Put dependent cells in execution order.", "Use Markdown to document data sources, decisions, and conditions needed to run the notebook."],
      ["A teammate accidentally loads the latest sales export. Must the results match last month’s run?", "No. The input changed, so the same workflow can produce new numbers.", "Use the same export as the original run when checking reproducibility."],
      ["You revise the duplicate rule. What should you record?", "Record what you changed and why, along with the notebook version or date.", "The record helps a teammate identify which rule produced a particular result."],
    ],
  },
  "notebook-habits": {
    opening: "You open a sales notebook halfway down and run the chart cell. It still shows a figure from a previous run, even though you changed the duplicate rule above it. How would someone reviewing the notebook know which version they are seeing?",
    definition: "A well-organised notebook tells the story in the order the work runs. Use headings for lifecycle stages, Markdown for assumptions, and comments for details someone needs to understand the code. Keep preparation and modelling in their own sections.",
    comparison: {
      title: "Write notes where they help the reader",
      columns: ["Use", "Example"],
      rows: [
        ["Section heading", "Clean orders"],
        ["Markdown", "Rows with the same order ID were checked against the source before removing repeats."],
        ["Code comment", "This step keeps one row per confirmed order."],
      ],
    },
    worked: {
      title: "Turn the sales notebook into a sequence someone can follow",
      steps: [
        ["Explain the question and setup", "Say that you are investigating falling sales. Import the libraries and load the orders before running any cells that use them."],
        ["Separate preparation from analysis", "Inspect the input, report quality problems, and write down the rule you use to handle repeats. Calculate monthly totals after cleaning."],
        ["Show the result", "Place the chart or model evaluation after the calculation that produces its inputs. Run the notebook from top to bottom and check the output."],
      ],
    },
    takeaway: "A useful notebook shows what was done, in what order, and why.",
    mistake: "Running cells randomly can use variables left behind by a previous run. Check the full notebook in a fresh session.",
    practice: [
      ["Which should run first, the revenue chart or the cell that calculates monthly revenue?", "Calculate monthly revenue first. The chart needs those totals as its input."],
      ["Where would you explain why repeated order IDs were removed?", "Write the reasoning in a Markdown cell in the cleaning section.", "Describe the condition you checked before treating the rows as duplicates."],
      ["Why put data preparation in a separate section from model training?", "A reader can check prepared inputs before following the fit.", "If training fails or uses unexpected values, it is easier to find where those values came from."],
      ["The chart runs in your current notebook but fails after a restart. What should you check?", "Check whether it depends on an input defined in an earlier cell.", "Put the dependency before the chart and rerun the notebook in order."],
    ],
  },
  "iterative-lifecycle": {
    opening: "Your analysis suggests a surprising purchase pattern among older visitors. Then you notice some negative ages in the data. Continuing to the chart would spread that mistake into the report.",
    definition: "The lifecycle is iterative. When you discover a problem or a new question, return to the stage that can address it and repeat the work that depends on the change.",
    comparison: {
      title: "Choose where to go back",
      columns: ["What you find", "Where to return"],
      rows: [
        ["Invalid values", "Cleaning"],
        ["A missing measure you can calculate from existing data", "Transformation"],
        ["A new business question", "Problem definition"],
      ],
    },
    worked: {
      title: "Fix invalid ages and regenerate the analysis",
      steps: [
        ["Find the source of the surprise", "Inspect the age records that made the pattern look odd."],
        ["Return to cleaning", "Check the invalid ages against the source if possible, then document how you handle the affected rows."],
        ["Repeat the dependent work", "Rebuild features and recalculate the comparison that used age. Plot and explain the updated result."],
      ],
    },
    takeaway: "Go back to the stage that owns the problem. Rerun every later step that used the affected result.",
    mistake: "Changing a cleaning cell alone leaves the old analysis and charts in place until you regenerate them.",
    practice: [
      ["During analysis you find invalid salaries. Where do you go and what do you do next?", "Return to cleaning and validate or handle the invalid values.", "Rerun the affected transformations, analysis, and visualisation."],
      ["A chart suggests comparing revenue per order, but you have only total revenue and the number of orders. Where should you go?", "Return to transformation to create the new measure.", "Divide total revenue by order count for each period, then compare and plot it."],
      ["A city comparison raises a different business question. What should you do before collecting more data?", "Refine the business question.", "Decide what data and metrics can answer it before expanding the work."],
      ["You correct an invalid age after publishing a chart in the notebook. Which output should you check?", "Check any feature, analysis, or chart that used age.", "Leave unrelated results in place and regenerate the affected ones."],
    ],
  },
  "notebook-structure": {
    opening: "A store wants to know whether a visitor might buy a product. First decide what information a visitor brings, what counts as a purchase, and how you will know whether a prediction was correct.",
    definition: "The purchase prediction notebook takes raw visitor data through inspection, preparation, training, and evaluation. A feature is an input such as age or pages viewed. The target is purchased, where 1 means the visitor bought something and 0 means they did not.",
    calculation: {
      label: "Accuracy from a confusion matrix",
      variable: "Accuracy",
      numerator: "true negatives + true positives",
      denominator: "all predictions",
      description: "Accuracy equals true negatives plus true positives, divided by all predictions",
    },
    worked: {
      title: "Walk through one purchase prediction run",
      steps: [
        ["Define, load, and inspect", "Set the goal and import the libraries. Create or load the visitor data. Check shape, data types, and missing values, then explore distributions and compare buyers with non-buyers."],
        ["Clean and prepare the inputs", "Fill numerical gaps with the median and the missing traffic source with the mode. Create a feature such as is_heavy_reader, which is 1 for at least six pages viewed and 0 otherwise. Turn category labels into indicator columns."],
        ["Split, train, and predict", "With 80 records and a 20% test split, 80 × 0.20 = 16 rows are held out and 80 − 16 = 64 train the Logistic Regression classifier. The test rows are held out from the classifier fit. For an unbiased evaluation, learn preprocessing statistics on training rows only."],
        ["Evaluate and record what you learned", "The thread’s illustrative confusion matrix has 6 true negatives, 2 false positives, 2 false negatives, and 6 true positives. There are 6 + 2 + 2 + 6 = 16 predictions and 6 + 6 = 12 correct. Accuracy is 12 ÷ 16 = 0.75, or 75%. Record the result alongside the classification report, observations, and next steps."],
      ],
    },
    takeaway: "Finish by explaining the result and what you would improve. Keep illustrative scores separate from scores produced by the Python lab.",
    mistake: "Evaluating a classifier on its training rows tells you how it fits data it has already seen. Reserve a test set, and keep it out of any step that learns from the data.",
    practice: [
      ["Which fields are inputs, and what does purchased = 1 mean?", "Age, time on site, pages viewed, traffic source, and device type are inputs.", "The target purchased = 1 means the visitor bought something."],
      ["A visitor viewed six pages and spent nine minutes on the site. What are is_heavy_reader and long_visit?", "Six pages meets the threshold of at least six, so is_heavy_reader is 1.", "Nine minutes is below ten, so long_visit is 0."],
      ["How many training and test rows are there if 20% of 60 visitors are held out?", "Test rows: 60 × 0.20 = 12.", "Training rows: 60 − 12 = 48."],
      ["A model produces 9 true negatives, 3 false positives, 2 false negatives, and 6 true positives. What is its accuracy?", "Add all outcomes: 9 + 3 + 2 + 6 = 20 predictions.", "Add the correct ones: 9 + 6 = 15. Divide 15 ÷ 20 = 0.75, or 75%."],
    ],
  },
};
