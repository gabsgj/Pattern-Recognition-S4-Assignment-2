from sklearn.metrics import mean_squared_error
import numpy as np
import os

os.makedirs("outputs", exist_ok=True)

y_true = np.random.rand(100)
y_pred = np.random.rand(100)

mse = mean_squared_error(y_true, y_pred)

with open("outputs/metrics.txt", "w") as f:
    f.write(f"MSE: {mse}")

print("MSE:", mse)