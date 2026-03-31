Pattern Recognition for Financial Time Series Forecasting

📌 Student Details

- Name: GOPIKA M S
- Register Number: TCR24CS030

---

📖 Project Description

This project focuses on predicting stock prices using financial time series data.
The data is treated as a signal and transformed into a time–frequency representation using Short-Time Fourier Transform (STFT).

A Convolutional Neural Network (CNN) model is then used to learn patterns from the spectrogram and predict future stock prices.

---

🧠 Methodology

1. Data Collection

Stock data is collected using yfinance for:

- Reliance Industries
- TCS
- Infosys

2. Data Preprocessing

- Data is aligned and normalized
- Converted into signal form

3. Time-Frequency Transformation

- STFT is applied to convert signal into spectrogram
- Spectrogram represents frequency vs time

4. Model Development

- CNN model is built using TensorFlow
- Spectrogram is used as input

5. Prediction

- Model predicts future stock price
- Performance evaluated using Mean Squared Error (MSE)

---

📊 Results

- Time series plots generated
- Spectrogram visualization created
- Model trained and predictions obtained

---

🛠️ Technologies Used

- Python
- NumPy
- Pandas
- Matplotlib
- SciPy
- TensorFlow
- yfinance

---

▶️ How to Run

1. Install dependencies:

pip install numpy pandas matplotlib scipy scikit-learn tensorflow yfinance

2. Run the code:

py -3.10 main.py

---

📈 Output

- Stock price graphs
- Spectrogram images
- Predicted stock values

---

📚 References

- Yahoo Finance
- IEEE Papers on Stock Prediction
- Deep Learning Research Papers

---

✅ Conclusion

This project demonstrates that financial time series can be analyzed as signals, and spectrogram-based CNN models can effectively learn patterns for prediction.