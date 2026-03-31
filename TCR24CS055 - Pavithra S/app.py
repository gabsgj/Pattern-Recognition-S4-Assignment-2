import streamlit as st
import matplotlib.pyplot as plt
import numpy as np
from data import get_multiple_stock_data
from model import create_dataset, build_model
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error
from scipy.signal import stft

st.title("📈 Financial Time Series Forecasting using STFT + CNN")

# -------------------------------
# CNN DIAGRAM FUNCTION (NO PYDOT)
# -------------------------------
def draw_cnn_diagram():
    fig, ax = plt.subplots(figsize=(10, 3))

    layers = [
        "Input",
        "Conv2D\n32",
        "MaxPool",
        "Conv2D\n64",
        "MaxPool",
        "Flatten",
        "Dense",
        "Output"
    ]

    for i, layer in enumerate(layers):
        ax.text(i, 0, layer, ha='center', va='center',
                bbox=dict(boxstyle="round", facecolor="lightblue"))

        if i < len(layers) - 1:
            ax.arrow(i + 0.3, 0, 0.4, 0,
                     head_width=0.1)

    ax.set_xlim(-1, len(layers))
    ax.set_ylim(-1, 1)
    ax.axis('off')

    return fig


# -------------------------------
# INPUT
# -------------------------------
tickers = st.text_input("Enter 3 stock symbols (comma separated)", "AAPL,MSFT,GOOGL")
tickers = [t.strip().upper() for t in tickers.split(",")]

if st.button("Run Full Model"):

    # -------------------------------
    # TASK 1: DATA PREPARATION
    # -------------------------------
    st.header("Task 1: Data Preparation")

    df, normalized_data, scaler = get_multiple_stock_data(tickers)

    st.write("Aligned Data")
    st.write(df.head())

    st.subheader("Time Series Plot")
    fig1, ax1 = plt.subplots()
    for col in df.columns:
        ax1.plot(df[col], label=col)
    ax1.legend()
    st.pyplot(fig1)

    # Use first stock
    data = normalized_data[:, 0]

    # -------------------------------
    # TASK 2: SIGNAL PROCESSING
    # -------------------------------
    st.header("Task 2: Signal Processing")

    st.subheader("Frequency Spectrum (FFT)")
    fft = np.fft.fft(data)
    freq = np.fft.fftfreq(len(fft))

    fig2, ax2 = plt.subplots()
    ax2.plot(freq, np.abs(fft))
    st.pyplot(fig2)

    st.subheader("Spectrogram (STFT)")
    f, t, Zxx = stft(data, nperseg=32)
    Sxx = np.abs(Zxx)

    fig3, ax3 = plt.subplots()
    ax3.pcolormesh(t, f, Sxx)
    ax3.set_ylabel("Frequency")
    ax3.set_xlabel("Time")
    st.pyplot(fig3)

    # -------------------------------
    # TASK 3: MODEL
    # -------------------------------
    st.header("Task 3: CNN Model")

    X, y = create_dataset(data)

    if len(X) == 0:
        st.error("Spectrogram too small")
        st.stop()

    st.write("Dataset Shape:", X.shape)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, shuffle=False
    )

    model = build_model(X_train.shape[1:])

    st.write("Training model...")
    model.fit(X_train, y_train, epochs=3, batch_size=16, verbose=0)

    # CNN Diagram
    st.subheader("CNN Architecture Diagram")
    fig_diag = draw_cnn_diagram()
    st.pyplot(fig_diag)

    # Prediction
    preds = model.predict(X_test)

    # -------------------------------
    # TASK 4: ANALYSIS
    # -------------------------------
    st.header("Task 4: Analysis")

    mse = mean_squared_error(y_test, preds)
    st.write("Mean Squared Error:", mse)

    st.subheader("Prediction vs Actual")
    fig4, ax4 = plt.subplots()
    ax4.plot(y_test, label="Actual")
    ax4.plot(preds, label="Predicted")
    ax4.legend()
    st.pyplot(fig4)

    st.subheader("Observations")
    st.write("""
    - Low-frequency → long-term trends  
    - High-frequency → short-term changes  
    - Spectrogram helps CNN learn patterns  
    """)