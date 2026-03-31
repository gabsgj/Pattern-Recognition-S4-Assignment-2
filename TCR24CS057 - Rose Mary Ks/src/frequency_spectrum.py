import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import os

os.makedirs("outputs", exist_ok=True)

df = pd.read_csv("data/scaled_data.csv")

signal = df.iloc[:, 0].values

fft_vals = np.fft.fft(signal)
fft_vals = np.abs(fft_vals)

plt.figure(figsize=(8,5))
plt.plot(fft_vals)
plt.title("Frequency Spectrum")
plt.xlabel("Frequency")
plt.ylabel("Magnitude")
plt.savefig("outputs/frequency_spectrum.png")
plt.close()

print("Frequency spectrum saved!")