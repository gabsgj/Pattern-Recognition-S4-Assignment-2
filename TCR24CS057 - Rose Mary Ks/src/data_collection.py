import yfinance as yf
import pandas as pd
import os

os.makedirs("data", exist_ok=True)

stocks = ["RELIANCE.NS", "TCS.NS", "INFY.NS"]

data = []

for stock in stocks:
    df = yf.download(stock, start="2020-01-01", end="2024-01-01")

    # Keep only Close price
    df = df[['Close']].rename(columns={'Close': stock})

    data.append(df)

# Merge properly
combined = pd.concat(data, axis=1)

# Drop rows where all values are NaN
combined = combined.dropna()

combined.to_csv("data/stock_data.csv")

print("Clean data saved!")