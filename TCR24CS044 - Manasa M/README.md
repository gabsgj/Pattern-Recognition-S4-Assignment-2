# Pattern Recognition for Financial Time Series Forecasting
**Name:** Manasa M.  
**Registration Number:** TCR24CS044 

---

## 1. Project Objective
[cite_start]The objective of this assignment is to explore how **time-frequency signal processing** (STFT) and **Deep Learning** (CNN) can be combined to predict stock prices[cite: 4]. [cite_start]We treat financial data (Stock price, Volume, etc.) as a multivariate signal $X(t)$ and transform it into a 2D spectrogram to reveal hidden patterns for future price forecasting[cite: 13, 14].

## 2. Methodology
### 2.1 Signal Representation (Task 1)
* [cite_start]**Data Sources:** Historical data (2018–2026) for Reliance (RELIANCE.NS), Infosys (INFY.NS), Wipro (WIPRO.NS), and TCS (TCS.NS)[cite: 109].
* [cite_start]**Multivariate Signal:** The signal includes Close Price, Volume, High-Low Range, and Moving Averages[cite: 13].
* [cite_start]**Normalization:** Data is normalized using `MinMaxScaler` to a 0–1 range to align all variables[cite: 111].

### 2.2 Time-Frequency Transformation (Task 2)
* [cite_start]**STFT:** The Short-Time Fourier Transform analyzes segments of the signal using a sliding window[cite: 23, 24].
* [cite_start]**Spectrogram:** Represents signal energy $S(t,f)$ as a 2D image where the horizontal axis is time and the vertical axis is frequency[cite: 75, 76, 77].
* [cite_start]**Resolution:** A Window Length ($L$) of 128 and Hop Size ($H$) of 120 were used to balance time and frequency resolution[cite: 47, 48].

### 2.3 CNN Model (Task 3)
* [cite_start]**Architecture:** A 3-block Convolutional Neural Network (CNN) designed for regression[cite: 89, 91].
* [cite_start]**Prediction:** The model takes a spectrogram patch $S_t$ as input to predict the future price $\hat{p}(t+\Delta t)$[cite: 91].

---

## 3. Performance & Analysis (Task 4)
[cite_start]The model was evaluated using **Mean Squared Error (MSE)**[cite: 123].

| Metric | Result |
| :--- | :--- |
| **Mean Squared Error (MSE)** | **0.033703** |
| **Root Mean Squared Error (RMSE)** | **0.183584** |
| **Mean Absolute Error (MAE)** | **0.151765** |

---
