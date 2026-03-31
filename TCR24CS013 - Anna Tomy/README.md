# Pattern Recognition Assignment 2
## Financial Time Series Forecasting using STFT and CNN

**Name:** Anna Tomy  
**Registration Number:** TCR24CS013 
**Subject:** Pattern Recognition  

## Description
This project explores how time-frequency signal processing and deep learning 
can be combined to predict stock prices using financial time series data.

## Companies Analyzed
- Reliance Industries (RELIANCE.NS)
- TCS (TCS.NS)
- Infosys (INFY.NS)

## Methodology
1. Collected 5 years of daily stock price data from Yahoo Finance (2019-2024)
2. Applied Fast Fourier Transform (FFT) for frequency analysis
3. Generated spectrograms using Short-Time Fourier Transform (STFT)
4. Trained a CNN model on spectrogram patches to predict future prices

## Results
- Test MSE: 0.0764 (on normalized prices)

## Files
- `stock_analysis.ipynb` - Main Jupyter notebook with all code
- `figures/` - All generated plots

## Tools Used
- Python, Jupyter Notebook
- yfinance, numpy, scipy, matplotlib, tensorflow
