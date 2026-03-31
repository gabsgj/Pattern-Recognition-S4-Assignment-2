# FinSignal — Financial Time Series Forecasting

## 1. Student Information

| Field | Details |
|-------|---------|
| **Name** | Catherine Maria Benny |
| **Register Number** | TCR24CS020 |
| **Course** | Pattern Recognition |
| **Assignment** | Assignment 2 |

---

## 2. Project Description

FinSignal is a multi-page Streamlit web application that explores how **time–frequency signal processing** and **deep learning** can be combined to predict stock prices using financial time series data.

Financial data from Yahoo Finance is treated as a multivariate signal, transformed into 2D spectrogram images using the Short-Time Fourier Transform (STFT), and fed into a CNN regression model to predict future prices.

---

## 3. Signal Model

Financial data is represented as a multivariate signal:

```
X(t) = [p(t), r(t), g(t), s(t), d(t)]
```

| Symbol | Meaning |
|--------|---------|
| p(t) | Stock close price |
| r(t) | Revenue (proxy via price) |
| g(t) | Growth / profit |
| s(t) | Market index (Sensex) |
| d(t) | Exchange rate |

---

## 4. Methodology

### STFT Formula

```
STFT(t, f) = ∫ X(τ) · w(τ − t) · e^(−j2πfτ) dτ
```

### Spectrogram

```
S(t, f) = |STFT(t, f)|²
```

### CNN Architecture

```
Input (Spectrogram patch)
  → Conv2D(32) + BatchNorm + MaxPool
  → Conv2D(64) + BatchNorm + MaxPool
  → Conv2D(128) + BatchNorm + MaxPool
  → GlobalAveragePooling
  → Dense(256) + Dropout
  → Output: p̂(t + Δt)
```

---

## 5. System Pipeline

```
Time Series Data → STFT → Spectrogram S(t,f) → CNN Model → p̂(t+Δt)
```

---

## 6. Assignment Tasks

| Task | Title | Description |
|------|-------|-------------|
| Task 1 | Data Preparation | Collect ≥3 companies, align to common timescale, normalize |
| Task 2 | Signal Processing | Apply FFT, compute STFT spectrograms, visualize |
| Task 3 | Model Development | Design CNN, train on spectrograms, predict prices |
| Task 4 | Analysis | Compare predictions vs actual, evaluate MSE, feature analysis |

---

## 7. Inputs

- **Companies**: Select from 9 pre-configured NSE/NYSE stocks
- **Date Range**: Start and end date for historical data
- **Window Length (L)**: STFT window size (16–128 samples)
- **Hop Size (H)**: STFT step size (4–64 samples)
- **Lookahead (Δt)**: Forecast horizon in trading days (1–30)
- **Epochs**: Training iterations (5–100)
- **Dropout**: Regularization rate (0–0.5)

---

## 8. Outputs

- Normalized multi-stock time series chart
- Per-company raw price and volume charts
- Correlation heatmap
- Time domain + normalized signal subplots
- FFT amplitude spectrum with dominant frequency
- STFT spectrogram heatmaps
- All-company spectrogram grid
- Live training loss curve
- Actual vs Predicted overlay with residuals
- Scatter plot and residual histogram
- Future price forecast with 95% confidence band
- 6-metric evaluation table
- Spectral entropy and CV analysis
- Auto-generated findings report

---

## 9. Evaluation Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| MSE | mean((y - y_hat)^2) | Mean Squared Error |
| RMSE | sqrt(MSE) | Root Mean Squared Error |
| MAE | mean(abs(y - y_hat)) | Mean Absolute Error |
| MAPE | mean(abs(y - y_hat) / y) x 100 | Mean Absolute Percentage Error |
| R2 | 1 - SS_res / SS_tot | Coefficient of Determination |
| Max Error | max(abs(y - y_hat)) | Worst-case absolute error |

---

## 10. Technologies Used

| Technology | Purpose |
|------------|---------|
| Python 3.10+ | Core language |
| Streamlit | Web app framework |
| yfinance | Market data API |
| NumPy | Numerical computation |
| Pandas | Data manipulation |
| SciPy | STFT computation |
| Plotly | Interactive charts |
| TensorFlow (optional) | CNN training |

---

## 11. Project Structure

```
files/
├── app.py                  ← Main entry point, routing, CSS
├── requirements.txt
├── README.md
└── _pages/
    ├── __init__.py         ← Required for package import
    ├── overview.py         ← Project overview + how-to-use
    ├── data.py             ← Task 1: Data collection
    ├── signal_proc.py      ← Task 2: Signal processing
    ├── cnn_model.py        ← Task 3: CNN training
    ├── predictions.py      ← Prediction charts + forecast
    └── analysis.py         ← Task 4: Full analysis + report
```

> **Important naming notes:**
> - Folder must be `_pages` (not `pages`) to avoid Streamlit auto-detection
> - File must be `signal_proc.py` (not `signal.py`) to avoid Python built-in conflict
> - `__init__.py` must exist for importlib routing to work

---

## 12. How to Run

```bash
# 1. Clone or download the project
cd files/

# 2. Install required packages
pip install streamlit yfinance pandas numpy scipy plotly

# Optional: TensorFlow for real CNN training
pip install tensorflow

# 3. Launch the app
python -m streamlit run app.py
```

The app opens at `http://localhost:8501` by default.

---

## 13. Sample Input

```
Companies:   TCS, Infosys, HDFC Bank
Start Date:  2020-01-01
End Date:    2024-12-31
Feature:     Close
Window L:    64
Hop H:       16
Lookahead:   5 days
Epochs:      30
Dropout:     0.3
```

---

## 14. Important Notes

1. **TensorFlow is optional** — if not installed, a NumPy simulation runs automatically, producing realistic loss curves and plausible predictions for evaluation.
2. **Data persists** across pages via `st.session_state` — fetch data once and use all analysis pages without re-fetching.
3. **NSE stocks** require `.NS` suffix (e.g. `TCS.NS`). These are pre-configured in the app.
4. **Minimum data requirement**: At least 200 trading days recommended for meaningful spectrograms.

---

## 15. Conclusion

This application demonstrates that financial time series can be successfully analyzed as signals using classical DSP techniques (STFT) and that the resulting 2D spectrograms provide rich feature representations for CNN-based regression models. The resolution trade-off inherent in STFT is a critical design decision, and the app provides interactive controls to explore this trade-off in real time.
