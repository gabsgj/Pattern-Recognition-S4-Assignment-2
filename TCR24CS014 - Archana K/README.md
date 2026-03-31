# 📈 Stock Price Prediction using STFT and CNN

## 👩‍💻 Student Details

**Name:** Archana K
**Register Number:** TCR24CS014

---

## 📌 Project Description

This project demonstrates how **financial time series data** can be analyzed using **signal processing** and **deep learning** techniques.

Stock price data is transformed into a **time–frequency representation (spectrogram)** using the **Short-Time Fourier Transform (STFT)**.
A **Convolutional Neural Network (CNN)** is then trained on this representation to predict future stock prices.

---

## 🎯 Objective

* Treat stock data as a signal
* Extract hidden patterns using STFT
* Use CNN for prediction
* Compare predicted vs actual prices

---

## 📥 Inputs

* Stock price data of:

  * RELIANCE.NS
  * TCS.NS
  * INFY.NS
* Data collected using Yahoo Finance

---

## 📤 Outputs

### 📊 Time Series Plot

Shows variation of stock prices over time.

![Time Series](time_series.png)

---

### 🌈 Spectrogram

Represents time-frequency characteristics of stock data.

![Spectrogram](spectrogram_RELIANCE.NS.png)

---

### 📈 Prediction vs Actual

Comparison between predicted and real stock prices.

![Prediction](prediction.png)

---

## ⚙️ Technologies Used

* Python
* NumPy
* Pandas
* Matplotlib
* SciPy (STFT)
* TensorFlow / Keras
* yFinance API

---

## 🧪 How to Run

### Step 1: Install dependencies

```bash
pip install numpy pandas matplotlib scipy scikit-learn tensorflow yfinance
```

### Step 2: Run the program

```bash
py -3.11 stock_project.py
```

---

## 📊 Methodology

1. Collect stock data
2. Normalize data
3. Apply STFT to generate spectrogram
4. Prepare data for CNN
5. Train CNN model
6. Predict future stock prices
7. Evaluate using MSE

---

## 📈 Results

* Spectrogram reveals hidden patterns in stock data
* CNN model learns trends effectively
* Predicted values closely follow actual prices

---

## 🧠 Conclusion

This project shows that combining **signal processing** and **deep learning** provides an effective approach for financial time series forecasting.

---

## 📚 References

* Yahoo Finance
* IEEE Research Papers on Stock Prediction
* Deep Learning for Time Series Forecasting

---

## 🚀 Future Improvements

* Use multiple features (volume, index, exchange rate)
* Improve CNN architecture
* Try LSTM models for better accuracy
