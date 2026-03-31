# 📈 Financial Time Series Forecasting using STFT + CNN

## 📌 Project Overview

This project implements a deep learning approach for predicting stock prices using **time–frequency analysis** and **Convolutional Neural Networks (CNNs)**.

Financial time series data is transformed into a **spectrogram using Short-Time Fourier Transform (STFT)**, enabling the CNN model to learn hidden patterns and make predictions.

---

## 🎯 Objectives

* Treat financial data as a signal
* Apply **time–frequency transformation (STFT)**
* Generate **spectrograms**
* Train a **CNN model** for prediction
* Evaluate performance using **Mean Squared Error (MSE)**

---

## 🧠 Methodology

### 1. Data Preparation

* Collected stock data using Yahoo Finance
* Used multiple companies (e.g., AAPL, MSFT, GOOGL)
* Aligned data to a **common time scale**
* Normalized data using **MinMaxScaler**

---

### 2. Signal Processing

* Applied **Fourier Transform (FFT)** to analyze frequency components
* Generated **spectrograms using STFT**
* Converted time series into image-like representations

---

### 3. Model Development

* Designed a **CNN model**
* Input: Spectrogram images
* Layers:

  * Conv2D → MaxPooling
  * Conv2D → MaxPooling
  * Flatten → Dense → Output
* Trained model on processed data

---

### 4. Analysis

* Compared predicted vs actual stock prices
* Evaluated performance using **MSE**
* Observed:

  * Low-frequency → long-term trends
  * High-frequency → short-term fluctuations

---

## 📊 Features

* 📉 Time series visualization
* 📊 Frequency spectrum (FFT)
* 🖼 Spectrogram visualization
* 🧠 CNN-based prediction
* 📈 Prediction vs Actual comparison
* 📉 MSE calculation
* 🧩 CNN architecture diagram

---

## 🛠️ Technologies Used

* Python
* Streamlit
* NumPy, Pandas
* Matplotlib
* SciPy
* TensorFlow / Keras
* yFinance
* Scikit-learn

---

## 📁 Project Structure

```
stock_project/
│
├── app.py          # Streamlit application
├── data.py         # Data collection & preprocessing
├── model.py        # STFT + CNN model
├── requirements.txt
```

---

## ▶️ How to Run

### Step 1: Install dependencies

```
pip install -r requirements.txt
```

### Step 2: Run the app

```
streamlit run app.py
```

---

## ⌨️ Input Format

Enter stock symbols separated by commas:

Examples:

```
AAPL,MSFT,GOOGL
RELIANCE.NS,TCS.NS,INFY.NS
```

---

## 📷 Output Screens

The application displays:

* Time series plot
* Frequency spectrum
* Spectrogram
* CNN architecture diagram
* Prediction vs actual graph
* MSE value

---

## 📚 References

* Yahoo Finance
* IEEE Papers on Stock Prediction
* Deep Learning Research Papers

---

## ✅ Conclusion

This project demonstrates that:

* Financial time series can be analyzed as signals
* Spectrograms reveal hidden patterns
* CNN models can effectively learn and predict stock trends

---

## 🚀 Future Improvements

* Use LSTM + CNN hybrid models
* Add real-time prediction
* Include more financial indicators
* Improve model accuracy

---

## 👩‍💻 Author

Pavithra S
TCR24CS055

---
