\# Financial Time Series Analysis using CNN



\## Student Details



\*\*Name:\*\* SHOBIN P N

\*\*University Registration Number:\*\* TCR24CS062



\---



\## Project Title



Financial Time Series Analysis using Convolutional Neural Network (CNN)



\---



\## Project Description



This project performs Financial Time Series Analysis on stock market data using signal processing techniques and deep learning methods.



The project downloads historical stock price data of selected companies and performs the following operations:



\* Time Series Visualization

\* Frequency Spectrum Analysis using Fast Fourier Transform (FFT)

\* Spectrogram Generation

\* Convolutional Neural Network (CNN) Model Training

\* Stock Price Prediction

\* Model Saving and CNN Architecture Visualization



\---



\## Technologies Used



\* Python

\* NumPy

\* Pandas

\* Matplotlib

\* SciPy

\* Scikit-learn

\* TensorFlow / Keras

\* yFinance



\---



\## Dataset



Stock price data is downloaded using the \*\*yfinance\*\* library for the following companies:



\* RELIANCE.NS

\* TCS.NS

\* INFY.NS



Time Period:



2018 – 2024



\---



\## Project Structure



```

Financial\_TimeSeries\_Project

│

├── main.py

│

├── data

│   ├── RELIANCE.NS.csv

│   ├── TCS.NS.csv

│   ├── INFY.NS.csv

│

├── plots

│   ├── time\_series.png

│   ├── frequency\_spectrum.png

│   ├── spectrogram.png

│   ├── cnn\_architecture.png

│

├── model

│   └── cnn\_model.h5

│

└── README.md

```



\---



\## How to Run the Project



Step 1: Install Required Libraries



```

pip install yfinance numpy pandas matplotlib scipy scikit-learn tensorflow

```



Step 2: Run the Program



```

python main.py

```



\---



\## Output



The program generates:



\* Time Series Graph

\* Frequency Spectrum Plot

\* Spectrogram

\* CNN Architecture Diagram

\* Trained CNN Model

\* Prediction Output

\* Mean Squared Error (MSE)



All output files are saved inside the \*\*plots\*\* and \*\*model\*\* folders.



\---



\## Conclusion



This project demonstrates how financial time series data can be analyzed using signal processing techniques and deep learning models such as Convolutional Neural Networks (CNN) to understand patterns and make predictions.



\---



