# Pattern Recognition for Financial Time Series Forecasting

## Student Information
* **Name:** A K Asif
* **University Registration Number:** TCR24CS007
* **Institution:** Government Engineering College, Thrissur (GECT)
* **Affiliation:** APJ Abdul Kalam Technological University (KTU)

## Project Objective
The objective of this assignment is to explore how time-frequency signal processing and deep learning can be combined to predict stock prices using financial time series data. By treating financial variables as a multivariate signal $X(t)$, we transform them into spectrograms to be processed by a CNN-based regression model.

## Methodology
1. **Data Collection:** Time series data for 3 companies normalized and aligned to a common scale.
2. **Signal Transformation:** Application of Short-Time Fourier Transform (STFT) to handle the non-stationary nature of financial data.
3. **Feature Engineering:** Generating 2D spectrograms where the horizontal axis represents time and the vertical axis represents frequency.
4. **Deep Learning:** Designing a CNN model ($f_{\theta}$) to predict future prices $\hat{p}(t+\Delta t)$ based on the energy distribution in the spectrograms.

## Results & Analysis
* **Evaluation Metric:** Mean Squared Error (MSE).
* **Findings:** Analysis of how low-frequency (long-term trends) and high-frequency (short-term fluctuations) components influence prediction accuracy.

## References
1. Y. Zhang and C. Aggarwal, "Stock Market Prediction Using Deep Learning," IEEE Access.
2. A. Tsantekidis et al., "Deep Learning for Financial Time Series Forecasting".