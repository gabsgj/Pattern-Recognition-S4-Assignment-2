import numpy as np
from scipy.signal import stft
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, Flatten, Dense, MaxPooling2D

def generate_spectrogram(data):
    f, t, Zxx = stft(data, nperseg=32)
    Sxx = np.abs(Zxx)

    if Sxx.shape[0] < 3 or Sxx.shape[1] < 3:
        return None

    return Sxx


def create_dataset(data, window_size=64):
    X, y = [], []

    for i in range(len(data) - window_size):
        window = data[i:i+window_size]
        spec = generate_spectrogram(window)

        if spec is None:
            continue

        X.append(spec)
        y.append(data[i+window_size])

    X = np.array(X)
    y = np.array(y)

    X = X[..., np.newaxis]

    return X, y


def build_model(input_shape):
    model = Sequential([
        Conv2D(32, (3,3), activation='relu', padding='same', input_shape=input_shape),
        MaxPooling2D((2,2)),
        Conv2D(64, (3,3), activation='relu', padding='same'),
        MaxPooling2D((2,2)),
        Flatten(),
        Dense(64, activation='relu'),
        Dense(1)
    ])

    model.compile(optimizer='adam', loss='mse')
    return model