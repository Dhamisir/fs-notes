export const guides = {
  "data-to-decisions": {
    opening: "A shoe shop has a list of purchases. The owner wants to know what to reorder, but scrolling through receipts only tells them what individual people bought. They need to turn those receipts into something they can act on.",
    definition: "Data are the raw observations. Information organises them to show what happened. An insight identifies a useful pattern. A decision is the action taken using that insight.",
    worked: {
      title: "From shoe receipts to a stock decision",
      steps: [
        ["Start with individual records", "Each receipt records a purchase. Group the receipts by the shopper’s age band and the type of shoe. The Week 1 example looks at shoppers aged 20–30."],
        ["Summarise what happened", "The group bought 500 pairs. In a simplified breakdown, 300 were sports shoes, 120 were casual shoes, and 80 were formal shoes. Check the total: 300 + 120 + 80 = 500."],
        ["Find the pattern", "Sports shoes were the most popular type in that group. Their share was 300 ÷ 500 = 0.60, or 60%."],
        ["Act on the insight", "The shop could increase sports shoe inventory for this customer group. The finding describes the shoppers counted in the example."],
      ],
    },
    takeaway: "The total tells you what happened. The comparison tells you which pattern matters. The decision tells you what to do with it.",
    mistake: "A total of 500 pairs does not tell you which shoe type to stock until you break down the purchases by type.",
    practice: [
      ["A store saves each sale’s product, quantity, and date. Which stage is this?", "Those records are data. Each row records what happened in one sale."],
      ["What turns these individual records into information?", "Group the rows and add up the pairs sold by shoe type or customer group. The totals summarise what happened."],
      ["If 200 of 500 pairs are sports shoes, what share does that represent?", "Divide 200 ÷ 500 = 0.40. Convert to a percentage: 0.40 × 100 = 40%."],
      ["How does ‘sports shoes were the most popular’ differ from ‘order more sports shoes’?", "The first statement is an insight about a pattern in the sales.", "The second is a decision based on that insight."],
    ],
  },
  "structured-and-unstructured": {
    opening: "An online order contains a product ID, a price, a date, and a customer’s voice message. You can filter orders by price immediately. To find out what the customer said, you have to inspect the recording.",
    definition: "Structured data follows a predefined schema, a plan for fields such as product, price, and date. The contents of images, audio, and free-form text do not follow that kind of tabular schema.",
    comparison: {
      title: "Recognise a record and the content it carries",
      columns: ["Item", "How it is organised"],
      rows: [
        ["Order fields", "Structured. Product ID, price, and date have assigned fields."],
        ["Product photo", "Unstructured in this sense. Its pixels do not use the order schema."],
        ["Voice note or review", "Unstructured content, even if the table has a field for the attachment or comment."],
      ],
    },
    worked: {
      title: "Inspect one order row",
      steps: [
        ["Find the predefined fields", "Product ID P104, price 60, and the purchase date fit the same columns used for every order."],
        ["Separate the attachment", "A voice recording stored in an audio field is still audio. The schema tells you which order it belongs to, but the recording contains the words the customer spoke."],
        ["Choose the right operation", "Use the price column to filter orders above 50. Listen to the recording or inspect a transcript to learn what was said."],
      ],
    },
    takeaway: "Classify the record and its content separately. A structured table can contain unstructured text or attachments.",
    mistake: "Putting a recording in a table does not make the words inside it into predefined fields.",
    practice: [
      ["Is a sales table with Product, Price, and Date structured?", "Yes. Those fields are defined in advance and repeat across rows."],
      ["Why is a product photo unstructured in this comparison even though a computer stores pixels?", "The pixel values hold image content. They do not follow the sales table’s schema of named product fields."],
      ["A customer record has an email address and a free-form review. Which is which?", "The email is stored in a predefined field.", "The review’s free-form content is unstructured, even when it is stored in a column."],
      ["Which is easier to filter by using the order schema, price or the complaint described in a voice message?", "Price, because it already exists as a named field.", "To filter by the complaint, you first need to interpret the audio content."],
    ],
  },
  "variable-types": {
    opening: "A school records how many students attended, how tall they are, and whether they rated an event low, medium, or high. All three can fit in a spreadsheet. They still mean different things, so the useful comparisons differ.",
    definition: "Discrete quantities are counts. Continuous quantities are measurements on a scale. Nominal categories are labels with no natural order. Ordinal categories have an order, but the gaps between levels need not be equal.",
    comparison: {
      title: "Classify values by meaning",
      columns: ["Kind", "Example", "Clue"],
      rows: [
        ["Discrete", "Number of students", "Count whole individuals"],
        ["Continuous", "Height", "Measure on a scale"],
        ["Nominal", "Country", "Label with no natural ranking"],
        ["Ordinal", "Low, medium, high", "Label with a meaningful order"],
        ["Time series", "Hourly temperature readings", "Observations arranged by time"],
        ["Free-form text", "A written review", "Content is written in the author’s words"],
      ],
    },
    worked: {
      title: "Classify one day’s school records",
      steps: [
        ["Check count versus measurement", "The attendance count is 24 and cannot include a fraction of a person. Height is continuous because a more precise instrument could show a value between two rounded heights."],
        ["Read the categories", "Countries identify groups without ranking them. Low, medium, and high can be ranked, so satisfaction is ordinal."],
        ["Look at the whole sequence", "A single temperature is a continuous measurement. Hourly temperatures also form a time series because the order of those measurements matters. An open comment is text."],
      ],
    },
    takeaway: "Ask what a value represents and how the observations are organised. A time series can contain continuous measurements.",
    mistake: "Writing height as a whole number does not turn it into a count. The recording may just be rounded.",
    practice: [
      ["An order count and a product weight are both numbers. Which is discrete and which is continuous?", "Order count is discrete because it counts whole orders. Weight is continuous because it is measured on a scale."],
      ["Is ‘City’ nominal or ordinal?", "Nominal. The city names identify categories without an inherent ranking."],
      ["Why do satisfaction levels ‘low, medium, high’ count as ordinal?", "The labels have a meaningful order.", "That order alone does not establish an equal distance between levels."],
      ["Why do daily sales readings form a time series?", "Each observation is associated with a date, and the chronological order is part of the information."],
    ],
  },
  applications: {
    opening: "A shop runs out of shoes, a bank notices an unusual payment, and a hospital wants to review who might need follow-up. Each has data, but each needs a different answer.",
    definition: "A data science application uses records to answer a question and support a decision. Start by stating what you need to learn and who will use the result.",
    comparison: {
      title: "Data science applications in Week 1",
      columns: ["Setting", "Applications"],
      rows: [
        ["Retail", "Demand forecasting, customer segmentation, and recommendations"],
        ["Finance", "Fraud detection, credit scoring, algorithmic trading, and risk modelling"],
        ["Healthcare", "Readmission prediction, medical image and clinical trial analysis, and drug discovery"],
      ],
    },
    worked: {
      title: "Choose an approach for each question",
      steps: [
        ["Plan next month’s stock", "The shop uses past sales to estimate future demand. That is forecasting because it asks how much is likely to sell later."],
        ["Review an unusual payment", "The bank compares the payment with transaction patterns and flags it for review. The flag helps someone investigate."],
        ["Consider a follow-up review", "A hospital can use a readmission model to estimate which cases may need review. The predicted risk is separate from the actual outcome."],
      ],
    },
    takeaway: "Let the question guide the choice of data and the kind of output you need.",
    mistake: "A fraud flag or a readmission estimate is evidence for review. It does not establish the outcome on its own.",
    practice: [
      ["Which application helps a shop estimate next month’s shoe demand?", "Demand forecasting uses historical sales to estimate future demand."],
      ["What if the same shop wants to group customers by their purchasing habits?", "Customer segmentation groups customers with similar patterns."],
      ["What does a fraud detection system flag for a reviewer?", "It flags transactions with unusual patterns. A reviewer can inspect the payment to learn more."],
      ["What does a readmission prediction estimate?", "It estimates whether a patient may return to the hospital. It does not record whether they actually returned."],
    ],
  },
  "metadata-and-semantics": {
    opening: "Two columns contain integers. In one, 5 means ‘very satisfied’. In the other, 5 is a customer ID. The same stored number can support very different questions.",
    definition: "Metadata describes a dataset or field, including its name, type, and allowed range. Semantics explains what those values mean in context.",
    comparison: {
      title: "Same storage type, different meaning",
      columns: ["Column", "Metadata", "Meaning of 5"],
      rows: [
        ["Rating", "Integer from 1 to 5", "Very satisfied on this scale"],
        ["Customer ID", "Integer identifier", "The label for one customer"],
      ],
    },
    worked: {
      title: "Read the rating scale before using it",
      steps: [
        ["Read the field definition", "Rating is an integer from 1 to 5. That is enough to recognise that 6 is outside the allowed range."],
        ["Check the scale", "Find what was rated and which end is positive. In the course example the scale defines 5 as ‘very satisfied’."],
        ["Compare with the ID", "Customer ID 5 points to one record. A higher ID does not indicate higher satisfaction."],
      ],
    },
    takeaway: "Use metadata to check how a field is defined and semantics to decide what its values tell you.",
    mistake: "A range of 1 to 5 does not tell you which end of the scale represents greater satisfaction.",
    practice: [
      ["Which details describe how Rating is stored?", "The field name, integer type, and range from 1 to 5 are metadata."],
      ["Which detail tells you what a rating of 5 means?", "The scale definition explains the meaning of 5. That is semantics."],
      ["Why is averaging customer IDs usually unhelpful?", "IDs identify records. Their average does not describe a customer characteristic."],
      ["Two surveys both contain a rating of 5. Should you treat the responses as equivalent?", "Check the questions and scale descriptions. The same number may represent different answers."],
    ],
  },
  "storage-formats": {
    opening: "You need to edit this month’s totals, send the sales rows to a colleague, and find which customer placed each order. These are three different jobs for your data.",
    definition: "Spreadsheets support interactive edits and formulas. A CSV exchanges a flat table as plain text. A relational database manages tables and relationships and lets you query them.",
    comparison: {
      title: "Match the format to the job",
      columns: ["Format", "Best fit in this example"],
      rows: [
        ["Spreadsheet", "Edit a table and recalculate totals in cells."],
        ["CSV", "Exchange rows and columns with another tool."],
        ["Relational database", "Store related tables and query them with SQL."],
      ],
    },
    worked: {
      title: "Follow the sales report across all three formats",
      steps: [
        ["Edit a working copy", "Use a spreadsheet when someone needs to adjust values and see formulas update."],
        ["Export the values", "Use CSV when someone needs to import the rows elsewhere. A CSV holds the plain values without spreadsheet formatting or live formulas."],
        ["Bring related records together", "Keep orders and customers in related database tables. Join by customer ID, then total the orders by customer."],
      ],
    },
    takeaway: "Choose based on whether you need to edit, exchange, or query related data.",
    mistake: "CSV has no fixed row limit of its own. The program opening it may limit how many rows it can display.",
    practice: [
      ["Which format suits sharing one flat table of sales rows?", "CSV is a simple choice for exchanging rows and columns as plain text."],
      ["Which format suits manually editing quantities and recalculating a total?", "A spreadsheet supports direct edits and cell formulas."],
      ["Why use a relational database for customers and orders?", "It can store the records in related tables. SQL can join them by customer ID and then filter or total the records."],
      ["Does a spreadsheet tool’s row limit also apply to the CSV format?", "The limit belongs to the tool. CSV itself does not set a fixed maximum number of rows."],
    ],
  },
  "data-quality": {
    opening: "A shop reports three sales instead of two because one transaction appears twice. Its total is calculated correctly from the records. The problem is in the records themselves.",
    definition: "Data quality shapes whether your records support the question. Check what each row and field means, then look for missing values, outliers, duplicates, inconsistent representations, and biased coverage.",
    worked: {
      title: "Check the transaction total before reporting it",
      steps: [
        ["Check which sales the rows represent", "A report shows payments of 40, 60, and 60. Compare transaction IDs or source records to confirm whether the last two rows are separate sales."],
        ["Recalculate if a repeat is confirmed", "The raw total is 40 + 60 + 60 = 160. With the extra transaction removed, the total is 40 + 60 = 100."],
        ["Check what a total alone cannot show", "Scan for blank ages, extreme salaries, and inconsistent city spellings. Ask which groups are missing from the sample before drawing conclusions about everyone."],
      ],
    },
    takeaway: "Garbage In, Garbage Out means a correct calculation can still lead to a poor decision when the inputs are unreliable.",
    mistake: "An extreme salary is a potential outlier. Investigate the source before treating it as an error.",
    practice: [
      ["What issues are illustrated by a blank age and an unusually high salary?", "The age is a missing value. The high salary is a potential outlier."],
      ["A transaction is recorded twice and a city appears under two spellings. Name the two problems.", "The repeated sale is a duplicate. Different labels for the same city are an inconsistency."],
      ["What risk arises if a survey leaves out an important group of shoppers?", "The sample may be biased toward the groups included, so its conclusions might fail to describe the missing group."],
      ["A 60 payment was counted twice in a total of 160. What is the corrected total?", "Subtract the extra payment: 160 − 60 = 100."],
    ],
  },
};
