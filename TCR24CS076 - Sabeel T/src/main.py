import os
import time
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error

from scipy.signal import stft
from scipy.fft import fft

import yfinance as yf

from tensorflow.keras import layers, models
from tensorflow.keras.utils import plot_model


if not os.path.exists("outputs"):
    os.makedirs("outputs")


stocks = ["RELIANCE.NS", "TCS.NS", "INFY.NS"]
start_date = "2018-01-01"
end_date = "2024-01-01"

print("Downloading data...")
data = {}

for stock in stocks:
    df_stock = yf.download(stock, start=start_date, end=end_date)
    if df_stock.empty:
        continue
    data[stock] = df_stock['Close']
    time.sleep(1)

if not data:
    raise ValueError("No stock data downloaded!")

df = pd.concat(data.values(), axis=1)
df.columns = list(data.keys())

df.rename(columns={
    "RELIANCE.NS": "Reliance",
    "TCS.NS": "TCS",
    "INFY.NS": "Infosys"
}, inplace=True)

try:
    df['Sensex'] = yf.download("^BSESN", start=start_date, end=end_date)['Close']
except:
    pass

try:
    df['USD_INR'] = yf.download("INR=X", start=start_date, end=end_date)['Close']
except:
    pass

df = df.dropna()
print("Data shape:", df.shape)


plt.figure(figsize=(12,6))
for col in df.columns:
    plt.plot(df.index, df[col], label=col)
plt.legend()
plt.grid()
plt.savefig("outputs/time_series.png")
plt.close()


scaler = MinMaxScaler()
scaled_data = scaler.fit_transform(df)


signal = scaled_data[:, 0]
fft_vals = np.abs(fft(signal))

plt.figure(figsize=(10,4))
plt.plot(fft_vals)
plt.grid()
plt.savefig("outputs/frequency_spectrum.png")
plt.close()


def compute_spectrogram(signal, nperseg=64, noverlap=32):
    f, t, Zxx = stft(signal, nperseg=nperseg, noverlap=noverlap)
    return np.abs(Zxx)**2


WINDOW_SIZE = 128
FUTURE_STEP = 5

X = []
y = []

for i in range(len(scaled_data) - WINDOW_SIZE - FUTURE_STEP):
    window = scaled_data[i:i+WINDOW_SIZE]

    spectrograms = []
    for feature in window.T:
        S = compute_spectrogram(feature)
        spectrograms.append(S)

    S_multi = np.stack(spectrograms, axis=-1)
    X.append(S_multi)
    y.append(scaled_data[i+WINDOW_SIZE+FUTURE_STEP][0])

X = np.array(X)
y = np.array(y)

print("X shape:", X.shape)
print("y shape:", y.shape)


info_text = f"""Data shape: {df.shape}
X shape: {X.shape}
y shape: {y.shape}"""

plt.figure(figsize=(8,3))
plt.text(0.01, 0.8, info_text, fontsize=12, va='top', family='monospace')
plt.axis('off')
plt.savefig("outputs/data_info.png", bbox_inches='tight')
plt.close()


plt.imshow(X[0][:,:,0], aspect='auto', origin='lower')
plt.colorbar()
plt.savefig("outputs/spectrogram.png")
plt.close()


split = int(0.8 * len(X))

X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]


input_shape = X_train.shape[1:]

model = models.Sequential([
    layers.Input(shape=input_shape),

    layers.Conv2D(32, (2,2), activation='relu', padding='same'),
    layers.MaxPooling2D((2,1)),

    layers.Conv2D(64, (2,2), activation='relu', padding='same'),
    layers.MaxPooling2D((2,1)),

    layers.Flatten(),
    layers.Dense(128, activation='relu'),
    layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse', metrics=['mae'])
model.summary()


summary_lines = []
model.summary(print_fn=lambda x: summary_lines.append(x))
summary_text = "\n".join(summary_lines)

full_text = info_text + "\n\n" + summary_text

plt.figure(figsize=(10,12))
plt.text(0.01, 0.99, full_text, fontsize=10, va='top', family='monospace')
plt.axis('off')
plt.savefig("outputs/model_summary.png", bbox_inches='tight')
plt.close()


plot_model(model, to_file="outputs/cnn_architecture.png", show_shapes=True)


print("Training model...")

model.fit(
    X_train, y_train,
    epochs=10,
    batch_size=16,
    validation_data=(X_test, y_test)
)


y_pred = model.predict(X_test)


mse = mean_squared_error(y_test, y_pred)
print("Final MSE:", mse)


plt.figure(figsize=(10,5))
plt.plot(y_test, label="Actual")
plt.plot(y_pred, label="Predicted")
plt.legend()
plt.grid()
plt.savefig("outputs/prediction_vs_actual.png")
plt.close()


print("All outputs saved in 'outputs' folder.")
print("Program Completed Successfully!")