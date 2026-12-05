const theory = [
  ["data-to-decisions", "Data to decisions", "Data are raw observations. Information organizes them to show what happened. Insight identifies a pattern or explains what it means. A decision acts on that insight.", [
    ["Data", "Individual purchase records"], ["Information", "Shoppers aged 20–30 bought 500 pairs of shoes"], ["Insight", "Sports shoes were the most popular type in that group"], ["Decision", "Increase sports shoe inventory"],
  ]],
  ["structured-and-unstructured", "Structured and unstructured data", "Structured data follows a predefined schema. Images, audio and free-form text do not follow a fixed tabular schema. A structured record can still contain an unstructured field.", [
    ["Structured", "A sales table has defined fields for product, price and date"], ["Unstructured", "A product photo stores pixels rather than named sales fields"], ["Together", "An order row can include a free-form customer comment"],
  ]],
  ["variable-types", "Variable types", "Quantities can be discrete counts or continuous measurements. Categories can be nominal or ordinal. Identify time series by the order of observations and text by its free-form content.", [
    ["Discrete", "Number of students, a count"], ["Continuous", "Height in centimeters, a measurement"], ["Nominal", "Country, an unordered category"], ["Ordinal", "Low, medium, high, ordered categories"], ["Time series", "Hourly temperatures, where observation order matters"], ["Text", "Free-form reviews or messages"],
  ]],
  ["applications", "Real-world applications", "The type and quality of the available data shape what decisions you can make.", [
    ["Retail", "Customer segmentation, demand forecasting and recommendations"], ["Finance", "Fraud detection, credit scoring, algorithmic trading and risk modelling"], ["Healthcare", "Predicting readmissions, analyzing medical images and clinical trials, and drug discovery"],
  ]],
  ["metadata-and-semantics", "Metadata and variable semantics", "Metadata describes the dataset. Semantics explains what the fields and values mean. Two integer columns can have very different meanings.", [
    ["Metadata", "Rating is an integer field with allowed values from 1 to 5"], ["Semantics", "A rating of 5 means the customer was very satisfied"], ["Compare", "An integer customer ID identifies a person and has no rating order"],
  ]],
  ["storage-formats", "Spreadsheets, CSV and databases", "Choose the storage format based on how the data will be edited, exchanged or queried.", [
    ["Spreadsheet", "Review small tables, use formulas and make quick edits"], ["CSV", "Exchange a flat table as plain text. CSV itself has no fixed row limit"], ["Relational database", "Enforce schema and relationships and use SQL for filtering, joins and aggregations"],
  ]],
  ["data-quality", "Data quality and key takeaways", "Inspect structure, meaning and quality before drawing conclusions. Garbage In, Garbage Out (GIGO) means unreliable input can produce unreliable output even when the analysis works correctly.", [
    ["Missing value", "A record has no age"], ["Outlier", "An extreme salary merits investigation"], ["Duplicate", "The same transaction appears twice"], ["Inconsistency", "One city is recorded under two spellings"], ["Bias", "A sample excludes an important group"],
  ]],
];

export const questions = [
  [4, "Use an online shop to show all four stages from raw data to a decision.", [
    "Raw sales records are data. [1 mark]", "Total purchases by product and age group are information. [1 mark]", "Finding that younger shoppers favor sports shoes is an insight. [1 mark]", "Ordering more sports shoes is the resulting decision. [1 mark]",
  ]],
  [2, "Classify a sales table, a product photograph, a customer database and a voice recording by structure.", [
    "The sales table and database are structured because fields follow a schema. [1 mark]", "The photograph and recording are unstructured because their contents do not follow a predefined tabular schema. [1 mark]",
  ]],
  [3, "Classify number of orders, weight, city, satisfaction levels, hourly readings and reviews.", [
    "Order count is discrete and weight is continuous. [1 mark]", "City is nominal and satisfaction levels are ordinal. [1 mark]", "Hourly readings form a time series and free-form reviews are text. [1 mark]",
  ]],
  [3, "Give one use of data science in retail, finance and healthcare.", [
    "Retail can estimate demand to plan stock. [1 mark]", "Finance can flag transactions for fraud review. [1 mark]", "Healthcare can estimate the likelihood of patient readmission. [1 mark]",
  ]],
  [2, "Explain metadata and semantics for a column called Rating.", [
    "Metadata can identify the column name, integer type and allowed range. [1 mark]", "Semantics tells us what the rating measures and, for example, whether 5 means high satisfaction. [1 mark]",
  ]],
  [2, "Why use a SQL database for a large collection of related records?", [
    "It supports schemas and relationships that a flat CSV does not enforce. [1 mark]", "SQL can query, join and aggregate related records. CSV has no inherent fixed row limit. [1 mark]",
  ]],
  [3, "Label an empty age, extreme salary, repeated transaction, inconsistent city spelling and a sample that excludes a group.", [
    "An empty age is missing data, and the salary is a potential outlier. [1 mark]", "The repeated transaction is a duplicate, and the spellings are inconsistent. [1 mark]", "Systematically excluding a group can introduce sample bias. [1 mark]",
  ]],
  [1, "Explain GIGO using a forecasting example.", [
    "Duplicated sales inflate historical demand and can lead to overstocking even if the forecasting code is correct. [1 mark]",
  ]],
];

export const lab = [
  ["Import and load", "In Colab, upload the CSV first. In local Jupyter, place it next to the notebook and run the Pandas lines. The separator check also handles semicolon-delimited copies.", `import pandas as pd

# Colab only:
# from google.colab import files
# uploaded = files.upload()

df = pd.read_csv("winequality-red.csv")
if df.shape[1] == 1:
    df = pd.read_csv("winequality-red.csv", sep=";")

# Result: df contains the wine data.
# Reading and assigning it displays no output.`],
  ["Preview and inspect", "A row is one observation and a column is one variable. The saved lab output has 1,599 rows and 12 columns. Use shape without parentheses. info() prints its own report, including types, non-null counts and memory usage.", `display(df.head())
# Output excerpt (2 of 5 rows, selected columns):
# index  fixed acidity    pH  alcohol  quality
# 0                7.4  3.51      9.4        5
# 1                7.8  3.20      9.8        5

print(df.shape)
# (1599, 12)

print(list(df.columns))
# ['fixed acidity', 'volatile acidity',
#  'citric acid', 'residual sugar', 'chlorides',
#  'free sulfur dioxide', 'total sulfur dioxide',
#  'density', 'pH', 'sulphates', 'alcohol', 'quality']

df.info()
# Output excerpt:
# 1599 entries, 12 columns
# 1599 non-null values in each column
# dtypes: float64(11), int64(1)`],
  ["Summarize and check missing values", "describe() reports count, mean, standard deviation, minimum, quartiles and maximum. In the saved output, alcohol has a mean of about 10.423 and a median of 10.2. isna() marks missing cells and sum() counts them per column. The saved wine example has zero missing values in all columns.", `summary = df.describe(include="number")
display(summary)
# Output excerpt (alcohol and quality, rounded):
#        alcohol   quality
# count     1599      1599
# mean    10.423     5.636
# 50%     10.200     6.000

display(df.isna().sum())
# Output excerpt:
# fixed acidity    0
# alcohol          0
# quality          0
# All 12 columns have 0 missing values.`],
];

export const exercise = `import pandas as pd

df = pd.DataFrame({
    "Name": ["Rahul", "Amit", "Priya", "Sneha", "Karan", "Neha"],
    "Age": [25, 30, None, 35, 28, 32],
    "Salary": [30000, 40000, 50000, None, 45000, 60000],
    "Experience": [2, 4, 5, 7, 3, 6],
    "Rating": [3, 4, 5, 4, 3, 5],
})`;

export const tasks = [
  [2, "Display the first five records."],
  [2, "Report the row and column counts."],
  [2, "List all column names."],
  [2, "Display the metadata, including types and non-null counts."],
  [3, "Display the numerical summary."],
  [3, "Show the count of missing values per column."],
  [4, "Use the summary to find mean salary, median age and maximum experience."],
  [2, "Explain what info() reports and what describe() reports."],
];

const checks = [
  ["Daily temperatures are averaged. The hottest days cluster in mid-July. A shop orders more fans in June. Which stage is each?",
    [["Summarize", "The daily readings are raw data. Their average is information because it summarizes those observations."],
     ["Interpret", "The cluster of hottest days in mid-July is an insight because it identifies a pattern."],
     ["Act", "Ordering more fans in June is a decision based on that pattern."]]],
  ["An order record has a product ID, price and an audio message. Which parts are structured?",
    [["Read the schema", "The order record is structured. Product ID and price have predefined fields."],
     ["Inspect the attachment", "The audio content is unstructured. Keeping it in a table field does not turn the recording into tabular data."]]],
  ["Classify attendance counts, temperatures measured in degrees, satisfaction levels and daily sales readings.",
    [["Compare quantities", "Attendance counts are discrete. Temperature is continuous because it is measured on a scale."],
     ["Check ordering", "Satisfaction levels are ordinal because the categories have a meaningful order."],
     ["Check time", "Daily sales readings form a time series because their dates determine the observation order."]]],
  ["A retailer wants to avoid stockouts and a bank wants to identify unusual payments. Match each goal to an application.",
    [["Retail", "Demand forecasting estimates future product demand so the retailer can plan inventory."],
     ["Finance", "Fraud detection flags unusual transaction patterns for review."]]],
  ["A column called Rating contains integer values from 1 to 5. Which facts describe the field and what else should you verify?",
    [["Read metadata", "The name, integer type and range describe how the column is stored."],
     ["Read semantics", "Check what is being rated and whether 5 means high or low satisfaction. The numeric type cannot tell you that."]]],
  ["Which format suits sharing a flat table, editing totals by hand and joining customer and order records?",
    [["Exchange a table", "CSV works for exchanging rows and columns as plain text."],
     ["Edit and calculate", "A spreadsheet supports manual edits and formulas for totals."],
     ["Join records", "A database supports related tables and SQL joins between customer and order records."]]],
  ["One sale is recorded twice and some buyers are absent from the sample. Explain the risks.",
    [["Check duplicates", "The repeated sale inflates counts and can make demand look higher than it is."],
     ["Check coverage", "Leaving out a group can bias conclusions toward the buyers included in the sample."],
     ["Connect to GIGO", "A correct calculation can still produce a poor decision if the input data has these problems."]]],
];

export const topics = theory.map(([id, title, note, examples], index) => ({
  id, title, theory: [note],
  example: examples.map(([label, explanation]) => `${label} — ${explanation}.`),
  question: checks[index][0],
  answer: checks[index][1].map(([, explanation]) => explanation),
}));

export const explorations = Object.fromEntries(theory.map(([id,,, examples]) => [
  id, { prompt: "Select an example to see how the concept applies.", options: examples.map(([label, example]) => ({
    label, result: label, flow: [["Example", example]],
  })) },
]));

const checkTakeaways = [
  ["Readings → average", "Average → seasonal pattern", "Pattern → stock more fans"],
  ["ID and price → defined fields", "Audio → free-form content"],
  ["Counts vs measurements", "Ordered categories", "Observations indexed by time"],
  ["Stockouts → predict demand", "Unusual payments → flag for review"],
  ["Name, type and range", "Meaning and direction of the scale"],
  ["Flat file", "Formulas and manual edits", "Related tables and joins"],
  ["One sale counted twice", "Group missing from sample", "Biased input → unreliable decision"],
];

export const answerVisuals = Object.fromEntries(topics.map(({ id }, index) => [
  id, { options: checks[index][1].map(([label, explanation], step) => ({
    label, result: checkTakeaways[index][step], explanation,
  })) },
]));

const examTakeaways = [
  ["Transaction records", "Totals by age and product", "Sports shoes are popular", "Increase inventory"],
  ["Sales table + customer database", "Photograph + voice recording"],
  ["Orders → count · Weight → measurement", "City → unordered · Satisfaction → ordered", "Readings → time series · Reviews → text"],
  ["Retail → demand", "Finance → fraud", "Healthcare → readmission"],
  ["Field name, data type, range", "5 → high satisfaction"],
  ["Schemas and relationships", "Filter, join and aggregate"],
  ["Missing age · Extreme salary", "Duplicate transaction · Inconsistent spelling", "Excluded group → bias"],
  ["Duplicate sales → inflated demand → overstock"],
];

export const examVisuals = questions.map(([, , answer], questionIndex) => ({
  options: answer.map((line, index) => ({
    label: `Step ${index + 1}`,
    result: examTakeaways[questionIndex][index],
    explanation: line.replace(/ \[1 mark\]$/, ""),
  })),
}));
