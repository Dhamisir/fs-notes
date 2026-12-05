export const lab = [
  ["1. Detect and classify PII", "Start with a small synthetic table like the fast-track example. Names, email addresses and phone numbers are direct identifiers. Age can become identifying in combination. Regex finds candidates for review because matches can be false positives.", String.raw`import hashlib
import re
import numpy as np
import pandas as pd

df = pd.DataFrame({
    "name": ["Example A", "Example B", "Example C"],
    "email": ["sample.a@example.com", "sample.b@example.com",
              "sample.c@example.com"],
    "phone": ["+1-202-555-0100", "+1-202-555-0101", "+1-202-555-0102"],
    "age": [24, 32, 28],
    "salary": [30000, 60000, 45000],
    "postcode": ["400067", "400068", "400069"],
    "purchase_amt": [89, 245, 1200],
})

pattern = r"[\w.+-]+@[\w-]+\.[a-zA-Z]{2,}"
matches = df["email"].apply(lambda value: bool(re.search(pattern, value)))
print(matches.tolist(), matches.mean())
# [True, True, True] 1.0
if matches.mean() > 0.5:
    print("Potential PII detected")
# Potential PII detected`],
  ["2. Pseudonymise, generalise and mask", "SHA-256 hashes a value one way. A hardcoded salt is for this exercise. pd.cut() groups measurements into intervals and includes the right endpoint here. Masking hides selected characters. Removing visible identifiers alone leaves possible re-identification through other fields.", String.raw`def pseudonymise(value):
    return hashlib.sha256(("toy-salt:" + value).encode()).hexdigest()[:12]

pseudo = df.assign(pseudo_id=df["name"].apply(pseudonymise))
pseudo = pseudo.drop(columns=["name", "email", "phone"])
generalised = pseudo.assign(
    age_group=pd.cut(df["age"], [17, 25, 35, 50, 100],
                     labels=["18–25", "26–35", "36–50", "51+"]),
    postcode_area=df["postcode"].str[:3],
    spend_band=pd.cut(df["purchase_amt"], [0, 100, 500, 5000],
                      labels=["Low", "Mid", "High"], include_lowest=True),
).drop(columns=["age", "postcode", "purchase_amt"])

def mask_email(email):
    user, domain = email.split("@", 1)
    return user[0] + "*" * (len(user) - 2) + user[-1] + "@" + domain

def mask_phone(phone):
    digits = re.sub(r"\D", "", phone)
    return "*" * (len(digits) - 4) + digits[-4:]

print(generalised[["age_group", "postcode_area", "spend_band"]])
# Row 0: 18–25, 400, Low
# Row 1: 26–35, 400, Mid
# Row 2: 26–35, 400, High
print(mask_email(df["email"].iloc[0]), mask_phone(df["phone"].iloc[0]))
# s******a@example.com *******0100`],
  ["3. Audit group outcomes", "An approval flag is 1 for approved and 0 for rejected, so the mean is the approval rate. The course also compares rates with a bar chart, income distributions with histograms, and approval rates within credit-score bands with grouped bars.", `import matplotlib.pyplot as plt

loans = pd.DataFrame({
    "gender": ["Male"] * 5 + ["Female"] * 5,
    "approved": [1, 1, 1, 1, 0, 1, 1, 0, 0, 0],
})
rates = loans.groupby("gender")["approved"].mean()
male, female = rates["Male"], rates["Female"]
dpd = male - female
di = female / male if male else np.nan
print(rates.to_dict(), dpd, di)
# {'Female': 0.4, 'Male': 0.8} 0.4 0.5
print(abs(dpd) < 0.05, di >= 0.80)
# False False

rates.plot(kind="bar")
plt.ylabel("Approval rate")
plt.show()
# The bars show 40% and 80% for the two groups.`],
  ["4. Compare model re-weighting", "Use np.where() to assign weights and pass them to fit(sample_weight=...). The course scales features using the training data and compares model predictions before and after re-weighting. This small synthetic example illustrates the same workflow.", `from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
gender = rng.choice(["Male", "Female"], size=1000)
score = rng.integers(550, 800, size=1000).reshape(-1, 1)
probability = 0.30 + 0.40 * (score[:, 0] - 550) / 250
probability += 0.15 * (gender == "Male")
labels = (rng.random(1000) < probability).astype(int)

X_train, X_test, y_train, _, group_train, group_test = train_test_split(
    score, labels, gender, test_size=0.2, random_state=42
)
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

weights = np.where(group_train == "Female", 1.5, 1.0)
before = LogisticRegression(random_state=0).fit(X_train, y_train)
after = LogisticRegression(random_state=0).fit(
    X_train, y_train, sample_weight=weights
)

for label, model in [("Before", before), ("After", after)]:
    predicted = model.predict(X_test)
    rates = pd.Series(predicted).groupby(group_test).mean()
    di = rates["Female"] / rates["Male"] if rates["Male"] else np.nan
    print(label, rates.round(3).to_dict(), round(di, 3))
# Before {'Female': 0.6, 'Male': 0.689} 0.871
# After {'Female': 0.582, 'Male': 0.644} 0.903
# Compare both outcomes because re-weighting can change the gap.`],
  ["5. Minimise data for each purpose", "Use any(axis=1) to find fields that at least one team needs. Invert that Boolean mask with ~. In a deployed system, enforce the same boundaries with access controls.", `field_audit = pd.DataFrame({
    "Field": ["name", "email", "dob", "salary"],
    "Analytics": [False, False, False, True],
    "Billing": [True, True, False, True],
    "Support": [True, True, False, False],
})
needed = field_audit[["Analytics", "Billing", "Support"]].any(axis=1)
print(field_audit.loc[~needed, "Field"].tolist())
# ['dob']

billing_fields = field_audit.loc[field_audit["Billing"], "Field"].tolist()
billing_view = df[billing_fields]
print(billing_view.columns.tolist())
# ['name', 'email', 'salary']`],
  ["6. Explore the Laplace mechanism", "At fixed sensitivity, lower epsilon increases the noise scale. Repeated draws let you compare noise spread with np.std(). This simulation uses a supplied sensitivity. A formal application must justify its sensitivity and account for repeated releases.", `rng = np.random.default_rng(1)

def laplace_mechanism(true_value, sensitivity, epsilon):
    scale = sensitivity / epsilon
    return true_value + rng.laplace(0, scale)

for epsilon in [0.1, 1, 10]:
    draws = [laplace_mechanism(50000, 100, epsilon) for _ in range(100)]
    print(epsilon, 100 / epsilon, round(np.std(draws), 1))
# epsilon, scale, measured standard deviation
# 0.1 1000.0 1317.1
# 1 100.0 140.1
# 10 10.0 13.8`],
  ["7. Run the ethics checklist", "Count passed checks and divide by nine. The notebook labels scores below 60% high risk, 60% to below 80% medium risk, and 80% or higher low risk. Use the result to find checks that need follow-up.", `checks = {
    "purpose": True, "consent": True, "pii_inventory": True,
    "minimisation": True, "retention": True, "fairness": True,
    "access_control": True, "breach_plan": False, "human_oversight": False,
}
score = sum(checks.values()) / len(checks) * 100
risk = "High" if score < 60 else "Medium" if score < 80 else "Low"
print(f"{score:.2f}% — {risk} risk")
print([name for name, passed in checks.items() if not passed])
# 77.78% — Medium risk
# ['breach_plan', 'human_oversight']`],
];
