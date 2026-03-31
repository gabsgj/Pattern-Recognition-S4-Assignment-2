Name : Mridul Joy Thattil
Registeration Number : TCR24CS048

# Financial CNN Forecasting Dashboard

A premium, full-stack application for predicting stock market prices using Convolutional Neural Networks (CNN) and Short-Time Fourier Transform (STFT) signal processing.

This project bridges qualitative deep learning models with a visually stunning, highly interactive front-end dashboard, putting complex financial forecasting right at your fingertips.

---

## 🚀 How to Launch the Project

The project is split into a Python-based backend API and a React.js (Vite) frontend. To run the application locally, you will need to start both concurrently.

### 1. Start the Backend API (Python/Flask)
The backend handles data processing, STFT conversions, and training/inference the CNN model.
1. Open a terminal and navigate to the `backend` directory.
2. Ensure you have installed all dependencies: `pip install -r requirements.txt`.
3. Simply execute the start script:
   - **Windows:** Run `start_backend.bat` (this will automatically run `python backend_api.py`).
4. Keep the terminal open. The backend server will run continuously to accept requests from the dashboard.

### 2. Start the Frontend Dashboard (React/Vite)
The frontend serves the user interface, interactive visualizations, and configuration panels.
1. Open a new, separate terminal and navigate to the `frontend` directory.
2. Install the necessary Node packages (if it's your first time running):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Click on the local host link provided in the terminal (usually `http://localhost:5173`) to open the Financial Dashboard in your web browser.

---

## 🧮 Understanding the Math & Logic

Our system approaches time-series stock prediction through a unique lens: **Signal Processing + Computer Vision**.

### 1. Feature Representation & STFT
Traditional stock prediction feeds historical prices directly to an RNN or LSTM. Instead, we use the **Short-Time Fourier Transform (STFT)** to convert 1D time-series data into 2D **Spectrograms** (time-frequency representations).

- **The Logic:** Stock prices exhibit hidden cyclic patterns (seasonality, trends, micro-fluctuations). By transforming the time series into the frequency domain using mathematical overlapping windows (e.g., length of 64 days, hop size of 16), we expose these underlying frequencies.
- **The Math:** $S(t,f) = \left| \sum_{n} x[n] w[n-t] e^{-j 2\pi f n / N} \right|^2$
- Each stock attribute (Open, High, Low, Close, Volume) undergoes STFT processing. The magnitude-squared value generates the power array. These arrays are then stacked to form a **Multi-Channel image**, similar to an RGB image.

### 2. Convolutional Neural Network (CNN) 
Once the data is transformed into "images", we pass it to a custom Convolutional Neural Network (`FinancialSpectrogramCNN`).

- **Architecture:** The model applies `Conv2d` layers with `ReLU` activation functions to extract spatial and structural correlations within the spectrogram matrices. Average/Max pooling is used (`MaxPool2d`) to downsample dimensions and reduce computational complexity.
- **Prediction Matrix:** The features are flattened and mapped through fully connected linear layers (`fc_out`). Because this is a continuous regression problem and not a classification problem, the output neuron predicts a numerical value corresponding to the normalized next day's (or 5-day horizon) closing price.

---

## 📊 Tab Functions & Relations to the Stock Market

The frontend web application translates these complex pipelines into actionable insights via heavily specialized tabs:

### 1. Dashboard (Home)
- **Use Case:** Provides a birds-eye view of your latest stock forecasting capability. 
- **Stock Relation:** Displays instantaneous Key Performance Indicators (KPIs) like prediction horizon (e.g., 5 days ahead), Model Accuracy (R²), Mean Absolute Percentage Error (MAPE), and Mean Absolute Error (MAE) relative to Indian Rupees (₹). 

### 2. Config Panel
- **Use Case:** Allows manual tuning of model hyper-parameters and data preprocessing behaviors without touching the code.
- **Stock Relation:** You can define exactly how much historical context the model considers (Window Length), how far apart the signals jump (Hop Size), and dictate neural network parameters (Epochs, Batch Size) to aggressively target specific market sectors.

### 3. Training Curves (Visualization)
- **Use Case:** A real-time monitoring page rendering loss metrics iteratively.
- **Stock Relation:** Useful for assessing whether the CNN "learned" the stock's behavior or just arbitrarily memorized noise. Ensures the model is actively lowering the MSE (Mean Squared Error).

### 4. Predictions (Analysis)
- **Use Case:** Side-by-side graphic mapping the model's trajectory against real-world ground truth.
- **Stock Relation:** Arguably the most important tab for traders. This maps Actual Stock Price lines vs. Predicted Stock Price lines. Investors can visually observe directional accuracy (is the model catching price reversals?) and structural delays in prediction.

### 5. Spectrograms (Viewer)
- **Use Case:** Renders heatmaps of the Short-Time Fourier Transform. 
- **Stock Relation:** This bridges the black-box gap. The trader can physically see the cyclic intensities and volume shocks (represented via color strength) that the CNN is analyzing to make its monetary decisions. 

### 6. Metrics & Error Analysis
- **Use Case:** Deep technical evaluation on residual spread.
- **Stock Relation:** Displays where the model is failing. Investors can see error distribution bells—highlighting if the model systematically underestimates dips or overestimates rallies, informing more robust risk-management strategies.
