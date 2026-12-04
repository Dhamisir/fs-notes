export const theory = [
  ["Data to decisions", "Data are raw observations. Information organizes them to show what happened. Insight identifies a pattern or explains what it means. A decision acts on that insight.", [
    ["Data", "Individual purchase records"], ["Information", "Shoppers aged 20–30 bought 500 pairs of shoes"], ["Insight", "Sports shoes were the most popular type in that group"], ["Decision", "Increase sports shoe inventory"],
  ]],
  ["Structure and variable types", "Structured data follows a predefined schema, such as a sales table. Unstructured data, such as images, audio and free text, needs interpretation before it can fit a table. A dataset can contain a structured row with a free-text field.", [
    ["Discrete", "Number of students, a count"], ["Continuous", "Height in centimeters, a measurement"], ["Nominal", "Country, an unordered category"], ["Ordinal", "Low, medium, high, ordered categories"], ["Time series", "Hourly temperatures, where observation order matters"], ["Text", "Free-form reviews or messages"],
  ]],
  ["Real-world applications", "The type and quality of the available data shape what decisions you can make.", [
    ["Retail", "Customer segmentation, demand forecasting and recommendations"], ["Finance", "Fraud detection, credit scoring, algorithmic trading and risk modelling"], ["Healthcare", "Predicting readmissions, analyzing medical images and clinical trials, and drug discovery"],
  ]],
  ["Metadata, meaning and storage", "Metadata describes a dataset, such as column names, types, units and missing-value counts. Semantics describes what the fields and values mean. An integer can store an ordered rating or a customer identifier, which have different meanings.", [
    ["Spreadsheet", "Review small tables, use formulas and make quick edits"], ["CSV", "Exchange a flat table as plain text. CSV itself has no fixed row limit"], ["Relational database", "Enforce schema and relationships and use SQL for filtering, joins and aggregations"],
  ]],
  ["Data quality and key takeaways", "Inspect structure, meaning and quality before drawing conclusions. Garbage In, Garbage Out (GIGO) means unreliable input can produce unreliable output even when the analysis works correctly.", [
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
    df = pd.read_csv("winequality-red.csv", sep=";")`],
  ["Preview and inspect", "A row is one observation and a column is one variable. The saved lab output has 1,599 rows and 12 columns. Use shape without parentheses. info() prints its own report, including types, non-null counts and memory usage.", `display(df.head())
print(df.shape)
print(list(df.columns))
df.info()`],
  ["Summarize and check missing values", "describe() reports count, mean, standard deviation, minimum, quartiles and maximum. In the saved output, alcohol has a mean of about 10.423 and a median of 10.2. isna() marks missing cells and sum() counts them per column. The saved wine example has zero missing values in all columns.", `summary = df.describe(include="number")
display(summary)
display(df.isna().sum())`],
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
