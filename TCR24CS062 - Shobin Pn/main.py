import os
import yfinance as yf
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy.signal import spectrogram

# Create folders
os.makedirs("data", exist_ok=True)
os.makedirs("plots", exist_ok=True)
os.makedirs("model", exist_ok=True)

# Companies list
companies = ["RELIANCE.NS", "TCS.NS", "INFY.NS"]

all_prices = []

# -----------------------------
# Download Data
# -----------------------------
for company in companies:

    print("Downloading:", company)

    df = yf.download(
        company,
        start="2018-01-01",
        end="2024-01-01",
        auto_adjust=True
    )

    df.to_csv(f"data/{company}.csv")

    # FIX: extract Close properly
    close_prices = df["Close"].dropna().values.flatten()

    all_prices.append(close_prices)

print("Data Downloaded Successfully!")

# Combine all prices into 1D signal
prices = np.concatenate(all_prices)

# -----------------------------
# Time Series Plot
# -----------------------------
plt.figure(figsize=(10,5))
plt.plot(prices)

plt.title("Stock Price Time Series")
plt.xlabel("Time")
plt.ylabel("Price")

plt.savefig("plots/time_series.png")
plt.close()

print("Time Series Plot Saved!")

# -----------------------------
# Frequency Spectrum (FFT)
# -----------------------------
fft_values = np.fft.fft(prices)
fft_magnitude = np.abs(fft_values)

plt.figure(figsize=(10,5))
plt.plot(fft_magnitude)

plt.title("Frequency Spectrum")

plt.savefig("plots/frequency_spectrum.png")
plt.close()

print("Frequency Spectrum Saved!")

# -----------------------------
# Spectrogram (FIXED)
# -----------------------------
f, t, Sxx = spectrogram(prices, nperseg=128)

plt.figure(figsize=(10,5))
plt.pcolormesh(t, f, Sxx, shading='auto')

plt.title("Spectrogram")
plt.ylabel("Frequency")
plt.xlabel("Time")

plt.savefig("plots/spectrogram.png")
plt.close()

print("Spectrogram Saved!")
# -----------------------------
# CNN MODEL TRAINING
# -----------------------------

from sklearn.preprocessing import MinMaxScaler
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv1D, Flatten, Dense

# Normalize Data
scaler = MinMaxScaler()

prices = prices.reshape(-1,1)

normalized = scaler.fit_transform(prices)

# Create sequences
X = []
y = []

window_size = 20

for i in range(len(normalized) - window_size):

    X.append(normalized[i:i+window_size])
    y.append(normalized[i+window_size])

X = np.array(X)
y = np.array(y)

# CNN Model
model = Sequential()

model.add(
    Conv1D(
        filters=64,
        kernel_size=2,
        activation='relu',
        input_shape=(window_size,1)
    )
)

model.add(Flatten())

model.add(Dense(50, activation='relu'))

model.add(Dense(1))

model.compile(
    optimizer='adam',
    loss='mean_squared_error'
)

print("CNN Model Created!")

# Train Model
model.fit(
    X,
    y,
    epochs=5,
    batch_size=32
)

print("Model Training Completed!")

# Predict
prediction = model.predict(X[:1])

print("Prediction:", prediction)

# Calculate MSE
mse = np.mean((prediction - y[:1])**2)

print("MSE:", mse)

# Save Model
model.save("model/cnn_model.h5")

print("Model Saved!")
# -----------------------------
# CNN ARCHITECTURE DIAGRAM
# -----------------------------

from tensorflow.keras.utils import plot_model

plot_model(
    model,
    to_file="plots/cnn_architecture.png",
    show_shapes=True,
    show_layer_names=True
)

print("CNN Architecture Diagram Saved!")
