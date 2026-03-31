import yfinance as yf
import numpy as np
import pandas as pd
from sklearn.preprocessing import MinMaxScaler

def get_multiple_stock_data(tickers):
    data_dict = {}

    for ticker in tickers:
        df = yf.download(ticker, start="2020-01-01", end="2024-01-01")

        if df.empty or 'Close' not in df.columns:
            print(f"Skipping {ticker}")
            continue

        data_dict[ticker] = df['Close']

    if len(data_dict) == 0:
        raise ValueError("No valid stock data found")

    # Align data
    combined_df = pd.concat(data_dict, axis=1)
    combined_df = combined_df.dropna()

    if combined_df.empty:
        raise ValueError("No overlapping data")

    # Normalize
    scaler = MinMaxScaler()
    normalized_data = scaler.fit_transform(combined_df)

    return combined_df, normalized_data, scaler