import yfinance as yf
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from scipy.signal import stft
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense

# -------------------------------
# STEP 1: DATA COLLECTION
# -------------------------------
stocks = ["TCS.NS", "INFY.NS", "RELIANCE.NS"]

df = pd.DataFrame()

for stock in stocks:
    data = yf.download(stock, start="2018-01-01", end="2024-01-01")
    df[stock] = data["Close"]

# Handle missing values
df = df.fillna(method='ffill')

print("Data Loaded:\n", df.head())

# -------------------------------
# STEP 2: NORMALIZATION
# -------------------------------
scaler = MinMaxScaler()
df_scaled = scaler.fit_transform(df)

# Plot time series
plt.figure()
plt.plot(df.index, df["TCS.NS"])
plt.title("Time Series - TCS")
plt.xlabel("Time")
plt.ylabel("Price")
plt.show()

# -------------------------------
# STEP 3: CREATE SPECTROGRAM DATA
# -------------------------------
signal = df_scaled[:, 0]  # Using TCS only

window_size = 128

X = []
y = []

for i in range(len(signal) - window_size - 1):
    segment = signal[i:i + window_size]

    # STFT
    f, t, Zxx = stft(segment, nperseg=32)

    # Spectrogram
    S = np.abs(Zxx) ** 2

    X.append(S)
    y.append(signal[i + window_size])

X = np.array(X)
y = np.array(y)

# Add channel dimension for CNN
X = X[..., np.newaxis]

print("Input shape:", X.shape)

# -------------------------------
# STEP 4: VISUALIZE SPECTROGRAM
# -------------------------------
plt.figure()
plt.pcolormesh(t, f, X[0].squeeze())
plt.title("Sample Spectrogram")
plt.ylabel("Frequency")
plt.xlabel("Time")
plt.colorbar()
plt.show()

# -------------------------------
# STEP 5: TRAIN-TEST SPLIT
# -------------------------------
split = int(0.8 * len(X))

X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]

# -------------------------------
# STEP 6: CNN MODEL
# -------------------------------
model = Sequential([
    Conv2D(32, (3, 3), activation='relu', input_shape=X.shape[1:]),
    MaxPooling2D(2, 2),

    Conv2D(64, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),

    Flatten(),
    Dense(64, activation='relu'),
    Dense(1)
])

model.compile(optimizer='adam', loss='mse')

model.summary()

# -------------------------------
# STEP 7: TRAINING
# -------------------------------
history = model.fit(
    X_train, y_train,
    epochs=10,
    batch_size=32,
    validation_data=(X_test, y_test)
)

# -------------------------------
# STEP 8: PREDICTION
# -------------------------------
pred = model.predict(X_test)

# -------------------------------
# STEP 9: EVALUATION
# -------------------------------
mse = mean_squared_error(y_test, pred)
print("Mean Squared Error:", mse)

# -------------------------------
# STEP 10: PLOT RESULTS
# -------------------------------
plt.figure()
plt.plot(y_test, label="Actual")
plt.plot(pred, label="Predicted")
plt.legend()
plt.title("Actual vs Predicted Prices")
plt.show()

# -------------------------------
# STEP 11: FREQUENCY SPECTRUM (EXTRA)
# -------------------------------
fft_vals = np.fft.fft(signal)
fft_vals = np.abs(fft_vals)

plt.figure()
plt.plot(fft_vals)
plt.title("Frequency Spectrum")
plt.xlabel("Frequency")
plt.ylabel("Amplitude")
plt.show()