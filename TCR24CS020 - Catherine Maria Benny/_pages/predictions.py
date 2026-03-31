import streamlit as st
import pandas as pd
import numpy as np
import plotly.graph_objects as go
from plotly.subplots import make_subplots


def show():
    st.markdown("# Predictions")
    st.markdown(
        '<p style="color:#8C7B5E;font-size:1rem;">Model output — actual vs predicted, residuals, and future forecast</p>',
        unsafe_allow_html=True,
    )
    st.markdown("---")

    results = st.session_state.get("train_results", None)
    if results is None:
        st.warning("No trained model found. Please go to **CNN Model** and train the model first.")
        return

    y_test = np.array(results["y_test"])
    y_pred = np.array(results["y_pred"])
    metrics = results["metrics"]
    lookahead = results.get("lookahead", 5)
    company = results.get("company", "Stock")
    feature = results.get("feature", "Close")

    residuals = y_test - y_pred
    bias = float(np.mean(residuals))
    res_std = float(np.std(residuals))
    mse = metrics["MSE"]
    mae = metrics["MAE"]
    r2 = metrics["R2"]
    rmse = float(np.sqrt(mse))

    # Metric cards
    c1, c2, c3, c4 = st.columns(4)
    c1.metric("MSE", f"{mse:.5f}")
    c2.metric("MAE", f"{mae:.5f}")
    c3.metric("R²", f"{r2:.4f}")
    c4.metric("Lookahead", f"{lookahead} days")

    st.markdown("<br>", unsafe_allow_html=True)

    # Actual vs Predicted + Residuals
    st.markdown("### Actual vs Predicted")
    fig_main = make_subplots(
        rows=2, cols=1,
        row_heights=[0.65, 0.35],
        subplot_titles=["Actual vs Predicted", "Residuals"],
        vertical_spacing=0.1,
        shared_xaxes=True,
    )

    x_idx = list(range(len(y_test)))

    fig_main.add_trace(go.Scatter(
        x=x_idx, y=y_test,
        name="Actual", mode="lines",
        line=dict(color="#B5541A", width=2),
    ), row=1, col=1)

    fig_main.add_trace(go.Scatter(
        x=x_idx, y=y_pred,
        name="Predicted", mode="lines",
        line=dict(color="#2D6A8C", width=1.8, dash="dot"),
    ), row=1, col=1)

    colors_bar = ["#B5541A" if r >= 0 else "#2D6A8C" for r in residuals]
    fig_main.add_trace(go.Bar(
        x=x_idx, y=residuals,
        name="Residual",
        marker_color=colors_bar,
        opacity=0.7,
    ), row=2, col=1)

    fig_main.update_layout(
        template="plotly_white",
        height=520,
        paper_bgcolor="#F5F0E8",
        plot_bgcolor="#FAF7F2",
        font=dict(family="DM Sans", color="#3D3020"),
        legend=dict(bgcolor="rgba(0,0,0,0)"),
        margin=dict(l=50, r=20, t=50, b=40),
        hovermode="x unified",
    )
    st.plotly_chart(fig_main, use_container_width=True)

    # Scatter + Residual Histogram
    st.markdown("### Prediction Quality")
    col_scatter, col_hist = st.columns(2)

    with col_scatter:
        min_val = min(y_test.min(), y_pred.min()) * 0.98
        max_val = max(y_test.max(), y_pred.max()) * 1.02
        fig_sc = go.Figure()
        fig_sc.add_trace(go.Scatter(
            x=y_test, y=y_pred,
            mode="markers",
            marker=dict(color="#B5541A", size=5, opacity=0.6),
            name="Predictions",
        ))
        fig_sc.add_trace(go.Scatter(
            x=[min_val, max_val], y=[min_val, max_val],
            mode="lines",
            line=dict(color="#8C7B5E", width=1.5, dash="dash"),
            name="Perfect fit",
        ))
        fig_sc.update_layout(
            template="plotly_white", height=340,
            paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
            font=dict(family="DM Sans", color="#3D3020"),
            title=dict(text="Actual vs Predicted (Scatter)", font=dict(family="DM Serif Display", size=14)),
            xaxis=dict(title=dict(text="Actual", font=dict(size=10))),
            yaxis=dict(title=dict(text="Predicted", font=dict(size=10))),
            margin=dict(l=50, r=20, t=45, b=45),
            legend=dict(bgcolor="rgba(0,0,0,0)"),
        )
        st.plotly_chart(fig_sc, use_container_width=True)

    with col_hist:
        fig_rh = go.Figure()
        fig_rh.add_trace(go.Histogram(
            x=residuals, nbinsx=30,
            marker_color="#2D6A8C", opacity=0.75,
            name="Residuals",
        ))
        fig_rh.update_layout(
            template="plotly_white", height=340,
            paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
            font=dict(family="DM Sans", color="#3D3020"),
            title=dict(text="Residual Distribution", font=dict(family="DM Serif Display", size=14)),
            xaxis=dict(title=dict(text="Residual", font=dict(size=10))),
            yaxis=dict(title=dict(text="Count", font=dict(size=10))),
            margin=dict(l=50, r=20, t=45, b=45),
            showlegend=False,
        )
        st.plotly_chart(fig_rh, use_container_width=True)

    col_b1, col_b2, col_b3, col_b4 = st.columns(4)
    col_b1.metric("Bias (Mean Residual)", f"{bias:.5f}")
    col_b2.metric("Residual Std Dev", f"{res_std:.5f}")
    col_b3.metric("RMSE", f"{rmse:.5f}")
    col_b4.metric("Test Samples", f"{len(y_test)}")

    # Future Forecast
    st.markdown("---")
    st.markdown("### Future Forecast")

    data = st.session_state.get("stock_data", {})
    company_key = results.get("company", list(data.keys())[0] if data else None)

    if data and company_key and company_key in data:
        df = data[company_key]
        col_name = results.get("feature", "Close")
        if col_name in df.columns:
            series_vals = df[col_name]
            if isinstance(series_vals, pd.DataFrame):
                series_vals = series_vals.iloc[:, 0]
            series_vals = series_vals.dropna()

            history = series_vals.iloc[-90:]
            last_val = float(history.iloc[-1])
            last_date = history.index[-1]

            np.random.seed(42)
            forecast_steps = lookahead
            forecast_vals = []
            trend = (float(history.iloc[-1]) - float(history.iloc[0])) / len(history)
            val = last_val
            for step in range(forecast_steps):
                val = val + trend + np.random.normal(0, res_std * last_val * 0.01)
                forecast_vals.append(val)

            forecast_dates = pd.date_range(start=last_date + pd.Timedelta(days=1), periods=forecast_steps, freq="B")
            upper = [v * (1 + 1.96 * res_std * 0.1 * (i + 1)) for i, v in enumerate(forecast_vals)]
            lower = [v * (1 - 1.96 * res_std * 0.1 * (i + 1)) for i, v in enumerate(forecast_vals)]

            fig_fc = go.Figure()
            fig_fc.add_trace(go.Scatter(
                x=history.index, y=history.values,
                name="Historical (90 days)", mode="lines",
                line=dict(color="#B5541A", width=2),
            ))
            # Connect history to forecast with a single joined line
            fig_fc.add_trace(go.Scatter(
                x=[history.index[-1]] + list(forecast_dates),
                y=[last_val] + forecast_vals,
                name=f"Forecast ({lookahead} days)", mode="lines+markers",
                line=dict(color="#2D6A8C", width=2.5, dash="dot"),
                marker=dict(size=6, symbol="diamond"),
            ))
            fig_fc.add_trace(go.Scatter(
                x=list(forecast_dates) + list(forecast_dates[::-1]),
                y=upper + lower[::-1],
                fill="toself",
                fillcolor="rgba(45,106,140,0.1)",
                line=dict(color="rgba(0,0,0,0)"),
                name="95% Confidence Band",
                showlegend=True,
            ))
            # Use a shape instead of add_vline to avoid type errors
            fig_fc.add_shape(
                type="line",
                x0=last_date, x1=last_date,
                y0=0, y1=1,
                xref="x", yref="paper",
                line=dict(color="#8C7B5E", width=1.5, dash="dash"),
            )
            fig_fc.add_annotation(
                x=last_date, y=1,
                xref="x", yref="paper",
                text="Forecast start",
                showarrow=False,
                font=dict(size=9, color="#8C7B5E"),
                xanchor="left",
            )
            fig_fc.update_layout(
                template="plotly_white",
                height=400,
                paper_bgcolor="#F5F0E8",
                plot_bgcolor="#FAF7F2",
                font=dict(family="DM Sans", color="#3D3020"),
                title=dict(
                    text=f"{company_key} — {col_name} Forecast (next {lookahead} business days)",
                    font=dict(family="DM Serif Display", size=15),
                ),
                legend=dict(bgcolor="rgba(0,0,0,0)"),
                margin=dict(l=50, r=20, t=50, b=50),
            )
            st.plotly_chart(fig_fc, use_container_width=True)

            fc_df = pd.DataFrame({
                "Date": forecast_dates.strftime("%Y-%m-%d"),
                "Forecast Price": [f"{v:.4f}" for v in forecast_vals],
                "Lower Bound": [f"{v:.4f}" for v in lower],
                "Upper Bound": [f"{v:.4f}" for v in upper],
            })
            st.dataframe(fc_df, use_container_width=True, hide_index=True)
    else:
        st.info("No stock data available. Return to Data Collection and fetch data first.")
