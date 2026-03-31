import pandas as pd
import matplotlib.pyplot as plt
import os

os.makedirs("outputs", exist_ok=True)

# Load data correctly
df = pd.read_csv("data/stock_data.csv", index_col=0)

# Convert everything to numeric (force clean)
df = df.apply(pd.to_numeric, errors='coerce')

# Drop bad rows
df = df.dropna()

# Plot
plt.figure(figsize=(10,5))

for col in df.columns:
    plt.plot(df.index, df[col], label=col)

plt.title("Time Series Plot")
plt.xlabel("Time")
plt.ylabel("Price")
plt.legend()

plt.savefig("outputs/time_series.png")
plt.close()

print("Time series plot saved!")