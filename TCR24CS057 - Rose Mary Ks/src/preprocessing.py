import pandas as pd
from sklearn.preprocessing import MinMaxScaler
import os

os.makedirs("data", exist_ok=True)

# Load data
df = pd.read_csv("data/stock_data.csv", index_col=0)

# 🔥 REMOVE BAD ROWS (text rows)
df = df[df.apply(lambda row: pd.to_numeric(row, errors='coerce').notnull().all(), axis=1)]

# Convert to numeric safely
df = df.apply(pd.to_numeric)

# Fill missing values
df = df.ffill()

# Check if empty
if df.empty:
    print("Error: Data is empty after cleaning!")
    exit()

# Scale
scaler = MinMaxScaler()
scaled = scaler.fit_transform(df)

scaled_df = pd.DataFrame(scaled, columns=df.columns)
scaled_df.to_csv("data/scaled_data.csv", index=False)

print("Preprocessing completed!")