import matplotlib
matplotlib.use('TkAgg')
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import yfinance as yf
from scipy.signal import stft
from sklearn.preprocessing import MinMaxScaler
from sklearn.model_selection import train_test_split
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense

# STEP 1: GET DATA
data = yf.download("TCS.NS", start="2020-01-01", end="2024-01-01")['Close']

# STEP 2: CLEAN DATA
data = data.ffill()

# STEP 3: NORMALIZE
scaler = MinMaxScaler()
data_scaled = scaler.fit_transform(data.values.reshape(-1,1))

signal = data_scaled.flatten()

# STEP 4: TIME SERIES PLOT
plt.plot(signal)
plt.title("Time Series")
plt.savefig("time_series.png")
plt.show()

# STEP 5: FFT (Frequency Spectrum)
fft = np.fft.fft(signal)
plt.plot(np.abs(fft))
plt.title("Frequency Spectrum")
plt.savefig("frequency.png")
plt.show()

# STEP 6: STFT
f, t, Zxx = stft(signal, nperseg=64)
spectrogram = np.abs(Zxx)

# STEP 7: SPECTROGRAM
plt.imshow(spectrogram, aspect='auto', cmap='jet')
plt.title("Spectrogram")
plt.savefig("spectrogram.png")
plt.show()

# STEP 8: PREPARE DATA FOR CNN
X = spectrogram
X = np.expand_dims(X, axis=-1)

y = signal[:X.shape[1]]

min_len = min(X.shape[1], len(y))
X = X[:, :min_len]
y = y[:min_len]

X = np.transpose(X, (1,0,2))
X = np.expand_dims(X, axis=-1)

# SPLIT
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# STEP 9: CNN MODEL
model = Sequential([
    Conv2D(16, (1,1)),
    MaxPooling2D((2,1)),
    Flatten(),
    Dense(50, activation='relu'),
    Dense(1)
])

model.compile(optimizer='adam', loss='mse')

# TRAIN
model.fit(X_train, y_train, epochs=5)

# STEP 10: PREDICT
pred = model.predict(X_test)

# RESULT GRAPH
plt.plot(y_test, label="Actual")
plt.plot(pred, label="Predicted")
plt.legend()
plt.title("Prediction vs Actual")
plt.savefig("prediction.png")
plt.show()
