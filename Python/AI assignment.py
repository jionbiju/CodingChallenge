import pandas as pd
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder

data = {
    'age': ['<=30', '<=30', '31...40', '>40', '>40', '>40', '31...40', '<=30', '<=30', '>40', '<=30', '31...40', '31...40', '>40'],
    'income': ['high', 'high', 'high', 'medium', 'low', 'low', 'low', 'medium', 'low', 'medium', 'medium', 'medium', 'high', 'medium'],
    'student': ['no', 'no', 'no', 'no', 'yes', 'yes', 'yes', 'no', 'yes', 'yes', 'yes', 'no', 'yes', 'no'],
    'credit_rating': ['fair', 'excellent', 'fair', 'fair', 'fair', 'excellent', 'excellent', 'fair', 'fair', 'fair', 'excellent', 'excellent', 'fair', 'excellent'],
    'buys_computer': ['no', 'no', 'yes', 'yes', 'yes', 'no', 'yes', 'no', 'yes', 'yes', 'yes', 'yes', 'yes', 'no']
}

df = pd.DataFrame(data)

label_encoders = {}
for column in df.columns:
    le = LabelEncoder()
    df[column] = le.fit_transform(df[column])
    label_encoders[column] = le

X = df.drop('buys_computer', axis=1)
y = df['buys_computer']

clf = DecisionTreeClassifier(criterion='entropy', random_state=42)
clf.fit(X, y)

new_example = pd.DataFrame({
    'age': ['<=30'],
    'income': ['medium'],
    'student': ['yes'],
    'credit_rating': ['fair']
})

for column in new_example.columns:
    le = label_encoders[column]
    new_example[column] = le.transform(new_example[column])

prediction_encoded = clf.predict(new_example)

prediction_text = label_encoders['buys_computer'].inverse_transform(prediction_encoded)

print("New Example Attributes:")
print("Age: <=30, Income: medium, Student: yes, Credit Rating: fair")
print("-" * 50)
print(f"Predicted Class (buys_computer): {prediction_text[0]}")