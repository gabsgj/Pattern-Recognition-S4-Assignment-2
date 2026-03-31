import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.utils import plot_model
import os

os.makedirs("outputs", exist_ok=True)

# Dummy data (replace with spectrogram later)
X = np.random.rand(100, 64, 64, 1)
y = np.random.rand(100, 1)

model = models.Sequential([
    layers.Conv2D(32, (3,3), activation='relu', input_shape=(64,64,1)),
    layers.MaxPooling2D((2,2)),

    layers.Conv2D(64, (3,3), activation='relu'),
    layers.MaxPooling2D((2,2)),

    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse')

model.fit(X, y, epochs=5, verbose=1)

model.save("outputs/model.h5")

# Save architecture diagram
#plot_model(model, to_file="outputs/cnn_model.png", show_shapes=True)

print("Model trained and saved!")