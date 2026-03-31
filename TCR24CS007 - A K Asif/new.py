# =========================
# 1. INSTALL REQUIRED LIBRARY
# =========================
!pip install yfinance

# =========================
# 2. IMPORT LIBRARIES
# =========================
import yfinance as yf
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from scipy.signal import stft
from scipy.fft import fft

from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Input

# =========================
# 3. DOWNLOAD DATA
# =========================
stocks = ["RELIANCE.NS", "TCS.NS", "INFY.NS"]
df = pd.DataFrame()

for stock in stocks:
    data = yf.download(stock, start="2018-01-01", end="2024-01-01")
    df[stock] = data['Close']

df = df.fillna(method='ffill')
print("Data Loaded")
print(df.head())

# =========================
# 4. NORMALIZE DATA
# =========================
scaler = MinMaxScaler()
df_scaled = scaler.fit_transform(df)
df_scaled = pd.DataFrame(df_scaled, columns=df.columns)

# =========================
# 5. TIME SERIES PLOT
# =========================
df.plot(title="Stock Prices")
plt.show()

# =========================
# 6. SELECT SIGNAL
# =========================
signal = df_scaled['RELIANCE.NS'].values

# =========================
# 7. FREQUENCY SPECTRUM
# =========================
fft_vals = np.abs(fft(signal))
plt.plot(fft_vals)
plt.title("Frequency Spectrum")
plt.show()

# =========================
# 8. STFT → SPECTROGRAM
# =========================
f, t, Zxx = stft(signal, nperseg=64)
spectrogram = np.abs(Zxx) ** 2

plt.pcolormesh(t, f, spectrogram)
plt.title("Spectrogram")
plt.ylabel("Frequency")
plt.xlabel("Time")
plt.colorbar()
plt.show()

# =========================
# 9. PREPARE DATA FOR CNN (SLIDING WINDOW FIX)
# =========================
X_list = []
y_list = []

window_size = 10  # number of time steps per sample

for i in range(spectrogram.shape[1] - window_size):
    X_sample = spectrogram[:, i:i+window_size]
    y_sample = signal[i + window_size]

    X_list.append(X_sample)
    y_list.append(y_sample)

X = np.array(X_list)
y = np.array(y_list)

X = X.reshape(X.shape[0], X.shape[1], X.shape[2], 1)
y = y.reshape(-1, 1)

print("X shape:", X.shape)
print("y shape:", y.shape)

# =========================
# 10. BUILD CNN MODEL
# =========================
model = Sequential()
model.add(Input(shape=(X.shape[1], X.shape[2], 1)))
model.add(Conv2D(32, (3,3), activation='relu'))
model.add(MaxPooling2D((2,2)))
model.add(Conv2D(64, (3,3), activation='relu'))
model.add(MaxPooling2D((2,2)))
model.add(Flatten())
model.add(Dense(64, activation='relu'))
model.add(Dense(1))
model.compile(optimizer='adam', loss='mse')

# =========================
# 11. TRAIN MODEL
# =========================
print("Training...")
model.fit(X, y, epochs=5)
print("Training Done")

# =========================
# 12. PREDICT
# =========================
prediction = model.predict(X)

# =========================
# 13. EVALUATE
# =========================
mse = mean_squared_error(y, prediction)
print("MSE:", mse)

# =========================
# 14. RESULT GRAPH
# =========================
plt.plot(y, label="Actual")
plt.plot(prediction, label="Predicted")
plt.legend()
plt.title("Prediction vs Actual")
plt.show()