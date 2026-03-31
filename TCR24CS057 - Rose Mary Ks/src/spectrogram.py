import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from scipy.signal import stft
import os

os.makedirs("outputs", exist_ok=True)

df = pd.read_csv("data/scaled_data.csv")

signal = df.iloc[:, 0].values

f, t, Zxx = stft(signal, nperseg=64)

plt.figure(figsize=(8,5))
plt.pcolormesh(t, f, np.abs(Zxx), shading='gouraud')
plt.title("Spectrogram")
plt.ylabel("Frequency")
plt.xlabel("Time")
plt.savefig("outputs/spectrogram.png")
plt.close()

print("Spectrogram saved!")