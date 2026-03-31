# Assignment: Stock Price Spectrogram and CNN Preparation


import yfinance as yf
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import MinMaxScaler
from scipy.signal import stft
import numpy as np

# -------------------------
# Step 1: Download stock data
# -------------------------
stocks = ['RELIANCE.NS', 'TCS.NS', 'INFY.NS']
data = yf.download(stocks, start="2020-01-01", end="2023-01-01")['Close']

# Show first 5 rows
print("First 5 rows of stock data:")
print(data.head())

# -------------------------
# Step 2: Normalize RELIANCE
# -------------------------
scaler = MinMaxScaler()
signal = scaler.fit_transform(data['RELIANCE.NS'].values.reshape(-1,1))
print("\nFirst 5 values of normalized RELIANCE stock:")
print(signal[:5])

# -------------------------
# Step 3: Generate Spectrogram
# -------------------------
signal_1d = signal.flatten()
f, t, Zxx = stft(signal_1d, nperseg=64)
spectrogram = np.abs(Zxx)**2

# Plot spectrogram
plt.figure(figsize=(10,4))
plt.pcolormesh(t, f, spectrogram)
plt.title("Spectrogram of RELIANCE.NS")
plt.xlabel("Time")
plt.ylabel("Frequency")
plt.colorbar(label="Magnitude")
plt.tight_layout()
plt.savefig("spectrogram.png")  # Save image for submission
plt.show()

# -------------------------
#  CNN Model Skeleton (for report)
# -------------------------
from tensorflow.keras import layers, models

model = models.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(spectrogram.shape[0], spectrogram.shape[1], 1)),
    layers.MaxPooling2D(2,2),
    layers.Flatten(),
    layers.Dense(50, activation='relu'),
    layers.Dense(1)  # predict next stock price
])
model.compile(optimizer='adam', loss='mse')

print("\nCNN model prepared (not trained). Assignment ready for submission.")

# ---------- Time Series Plot ----------
data['RELIANCE.NS'].plot()
plt.title("Time Series - RELIANCE")
plt.xlabel("Date")
plt.ylabel("Price")
plt.show()

# ---------- Frequency Spectrum ----------
from scipy.fft import fft

fft_vals = np.abs(fft(signal.flatten()))
plt.plot(fft_vals)
plt.title("Frequency Spectrum")
plt.xlabel("Frequency")
plt.ylabel("Magnitude")
plt.show()

# ---------- CNN Architecture ----------
model.summary()  # prints architecture in console, screenshot this