import streamlit as st


def show():
    st.markdown("# FinSignal")
    st.markdown(
        '<p style="font-family:\'DM Sans\',sans-serif;font-size:1.05rem;color:#8C7B5E;">'
        "Pattern Recognition for Financial Time Series Forecasting"
        "</p>",
        unsafe_allow_html=True,
    )
    st.markdown("---")

    tab_about, tab_howto = st.tabs(["📋 About", "🚀 How To Use"])

    # ── ABOUT ─────────────────────────────────────────────────────────────────
    with tab_about:
        col_left, col_right = st.columns([3, 2], gap="large")

        with col_left:
            st.markdown("### Project Objective")
            st.markdown(
                """
                This application explores how **time–frequency signal processing** and
                **deep learning** can be combined to predict stock prices using financial
                time series data.

                Financial time series are treated as multivariate signals that are
                transformed into spectrogram representations, which are then fed into a
                Convolutional Neural Network (CNN) for regression-based forecasting.
                """
            )

            st.markdown("### Signal Model")
            st.markdown(
                r"""
                Financial data is modelled as a multivariate signal vector:

                $$X(t) = [p(t),\; r(t),\; g(t),\; s(t),\; d(t)]$$

                | Symbol | Meaning |
                |--------|---------|
                | $p(t)$ | Stock price at time $t$ |
                | $r(t)$ | Revenue at time $t$ |
                | $g(t)$ | Growth / profit at time $t$ |
                | $s(t)$ | Sensex / market index |
                | $d(t)$ | USD-INR exchange rate |
                """
            )

            st.markdown("### Time-Frequency Transformation")
            st.markdown(
                r"""
                Financial signals are **non-stationary** — their statistical properties change
                over time. The Short-Time Fourier Transform (STFT) is applied to capture
                time-varying frequency content:

                $$\mathrm{STFT}(t, f) = \int_{-\infty}^{\infty} X(\tau)\, w(\tau - t)\, e^{-j2\pi f\tau}\, d\tau$$

                The spectrogram is then:

                $$S(t, f) = |\mathrm{STFT}(t, f)|^2$$

                - **Low-frequency components** → long-term trends
                - **High-frequency components** → short-term fluctuations
                """
            )

            st.markdown("### Prediction Model")
            st.markdown(
                r"""
                The CNN model $f_\theta$ maps a spectrogram patch to a future price:

                $$\hat{p}(t + \Delta t) = f_\theta(S_t)$$
                """
            )

        with col_right:
            st.markdown("### System Pipeline")
            st.markdown(
                """
                <div style="background:#EDE8DC;border:1px solid #D4CFC4;border-radius:8px;padding:1.5rem;font-family:'DM Mono',monospace;font-size:0.82rem;">
                <div style="color:#B5541A;font-weight:600;margin-bottom:1rem;">Processing Flow</div>
                <div style="display:flex;flex-direction:column;gap:0.6rem;">
                  <div style="background:#FAF7F2;border:1px solid #D4CFC4;border-radius:4px;padding:0.6rem 1rem;color:#1A140A;">
                    📊 &nbsp;<strong>Time Series Data</strong><br>
                    <span style="color:#8C7B5E;font-size:0.75rem;">Yahoo Finance / NSE / BSE</span>
                  </div>
                  <div style="text-align:center;color:#B5541A;">↓</div>
                  <div style="background:#FAF7F2;border:1px solid #D4CFC4;border-radius:4px;padding:0.6rem 1rem;color:#1A140A;">
                    🪟 &nbsp;<strong>Sliding Window</strong><br>
                    <span style="color:#8C7B5E;font-size:0.75rem;">Window length L, Hop size H</span>
                  </div>
                  <div style="text-align:center;color:#B5541A;">↓</div>
                  <div style="background:#FAF7F2;border:1px solid #D4CFC4;border-radius:4px;padding:0.6rem 1rem;color:#1A140A;">
                    🔁 &nbsp;<strong>STFT Transform</strong><br>
                    <span style="color:#8C7B5E;font-size:0.75rem;">Hann window, complex spectrum</span>
                  </div>
                  <div style="text-align:center;color:#B5541A;">↓</div>
                  <div style="background:#FAF7F2;border:1px solid #D4CFC4;border-radius:4px;padding:0.6rem 1rem;color:#1A140A;">
                    🖼️ &nbsp;<strong>Spectrogram S(t,f)</strong><br>
                    <span style="color:#8C7B5E;font-size:0.75rem;">2D image representation</span>
                  </div>
                  <div style="text-align:center;color:#B5541A;">↓</div>
                  <div style="background:#FAF7F2;border:1px solid #D4CFC4;border-radius:4px;padding:0.6rem 1rem;color:#1A140A;">
                    🧠 &nbsp;<strong>CNN Regression</strong><br>
                    <span style="color:#8C7B5E;font-size:0.75rem;">Conv2D → BN → Pool → Dense</span>
                  </div>
                  <div style="text-align:center;color:#B5541A;">↓</div>
                  <div style="background:#B5541A;border-radius:4px;padding:0.6rem 1rem;color:#FAF7F2;">
                    📈 &nbsp;<strong>p̂(t + Δt)</strong><br>
                    <span style="font-size:0.75rem;opacity:0.8;">Future price prediction</span>
                  </div>
                </div>
                </div>
                """,
                unsafe_allow_html=True,
            )

            st.markdown("### Assignment Tasks")
            tasks = [
                ("Task 1", "Data Preparation", "Collect & normalize time series for ≥3 companies"),
                ("Task 2", "Signal Processing", "Apply FFT, generate & visualize spectrograms"),
                ("Task 3", "Model Development", "Design, train CNN, predict prices"),
                ("Task 4", "Analysis", "Compare predictions, evaluate MSE, feature analysis"),
            ]
            for code, title, desc in tasks:
                st.markdown(
                    f"""<div style="background:#FAF7F2;border-left:3px solid #B5541A;border-radius:0 4px 4px 0;
                    padding:0.6rem 0.9rem;margin-bottom:0.5rem;">
                    <span style="color:#B5541A;font-size:0.75rem;font-weight:600;text-transform:uppercase;
                    letter-spacing:0.06em;">{code}</span><br>
                    <strong style="color:#1A140A;">{title}</strong><br>
                    <span style="color:#8C7B5E;font-size:0.82rem;">{desc}</span>
                    </div>""",
                    unsafe_allow_html=True,
                )

    # ── HOW TO USE ────────────────────────────────────────────────────────────
    with tab_howto:
        col1, col2 = st.columns([2, 1], gap="large")

        with col1:
            st.markdown("### Step-by-Step Guide")

            steps = [
                (
                    "Step 1 — Collect Data",
                    "Data Collection",
                    [
                        "Navigate to **Data Collection** in the sidebar.",
                        "Select at least 3 companies from the multiselect.",
                        "Choose a date range (recommend: 3–5 years).",
                        "Click **Fetch Data**.",
                        "Review summary cards, charts, and correlation matrix.",
                    ],
                ),
                (
                    "Step 2 — Analyse Signals",
                    "Signal Processing",
                    [
                        "Go to **Signal Processing**.",
                        "Select a company and feature (e.g. Close price).",
                        "Adjust window length and hop size sliders.",
                        "Explore Time Domain, Frequency Spectrum, and Spectrogram tabs.",
                        "View all-company spectrograms in the last tab.",
                    ],
                ),
                (
                    "Step 3 — Train the CNN",
                    "CNN Model",
                    [
                        "Navigate to **CNN Model**.",
                        "Set hyperparameters: window, hop, lookahead, epochs, dropout.",
                        "Click **Train Model**.",
                        "Monitor the live loss curve during training.",
                        "Training results are saved automatically to session state.",
                    ],
                ),
                (
                    "Step 4 — Inspect Predictions",
                    "Predictions",
                    [
                        "Go to **Predictions**.",
                        "View metric cards (MSE, MAE, R²).",
                        "Explore actual vs predicted overlays and residuals.",
                        "Check the future forecast chart with confidence bands.",
                    ],
                ),
                (
                    "Step 5 — Deep Analysis",
                    "Analysis",
                    [
                        "Navigate to **Analysis**.",
                        "Model Evaluation tab: 6 metrics + cumulative error.",
                        "Feature Analysis: spectral entropy & dominant frequencies.",
                        "Signal Insights: resolution trade-off comparison.",
                        "Report tab: full summary and auto-generated findings.",
                    ],
                ),
            ]

            for i, (title, page_name, bullets) in enumerate(steps):
                with st.expander(f"{'✅' if i < 2 else '🔲'} {title}", expanded=(i == 0)):
                    for b in bullets:
                        st.markdown(f"- {b}")

        with col2:
            st.markdown("### Sample Inputs")
            st.markdown(
                """
                <div style="background:#1A140A;border-radius:8px;padding:1.25rem;
                font-family:'DM Mono',monospace;font-size:0.78rem;color:#EDE8DC;">
                <div style="color:#B5541A;margin-bottom:0.75rem;font-size:0.8rem;">
                // Data Collection</div>
                Companies: TCS, HDFC Bank, Infosys<br>
                Start Date: 2020-01-01<br>
                End Date:   2024-12-31<br><br>
                <div style="color:#B5541A;margin-bottom:0.75rem;">
                // Signal Processing</div>
                Feature:       Close<br>
                Window Length: 64<br>
                Hop Size:      16<br><br>
                <div style="color:#B5541A;margin-bottom:0.75rem;">
                // CNN Model</div>
                Epochs:        30<br>
                Lookahead:     5<br>
                Dropout:       0.3<br>
                </div>
                """,
                unsafe_allow_html=True,
            )

            st.markdown("### Expected Outputs")
            outputs = [
                "📊 Normalized multi-stock price chart",
                "🔥 Correlation heatmap",
                "🎵 STFT spectrograms per company",
                "🧠 CNN training loss curve",
                "📈 Actual vs Predicted overlay",
                "🔮 5-day future forecast",
                "📋 Full evaluation report",
            ]
            for o in outputs:
                st.markdown(
                    f'<div style="background:#EDE8DC;border:1px solid #D4CFC4;border-radius:4px;'
                    f'padding:0.4rem 0.75rem;margin-bottom:0.35rem;font-size:0.85rem;color:#3D3020;">'
                    f'{o}</div>',
                    unsafe_allow_html=True,
                )
