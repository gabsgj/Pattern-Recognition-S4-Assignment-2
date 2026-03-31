import streamlit as st
import pandas as pd
import numpy as np
import plotly.graph_objects as go
from plotly.subplots import make_subplots
from scipy import signal as scipy_signal

COLORS = ["#B5541A", "#2D6A8C", "#5C8A3C", "#8C5A2D", "#4A2D8C", "#8C2D5A", "#2D8C6A", "#8C8C2D", "#2D4A8C"]


def get_series(df, col_name):
    col = df[col_name]
    if isinstance(col, pd.DataFrame):
        col = col.iloc[:, 0]
    return pd.Series(col.values, index=df.index, name=col_name)


def compute_stft(series, window_len, hop):
    x = series.values.astype(float)
    x = (x - x.mean()) / (x.std() + 1e-8)
    f, t, Zxx = scipy_signal.stft(
        x, fs=1.0, window="hann",
        nperseg=window_len, noverlap=window_len - hop
    )
    return f, t, np.abs(Zxx) ** 2


def spectrogram_figure(f, t, Sxx, title, color):
    fig = go.Figure(go.Heatmap(
        z=10 * np.log10(Sxx + 1e-10),
        x=t, y=f,
        colorscale=[
            [0.0, "#F5F0E8"],
            [0.4, "#D4A87A"],
            [0.7, color],
            [1.0, "#1A140A"],
        ],
        colorbar=dict(
            title=dict(text="dB", font=dict(size=10)),
            tickfont=dict(size=9),
            thickness=12, len=0.8,
        ),
    ))
    fig.update_layout(
        template="plotly_white",
        height=300,
        paper_bgcolor="#F5F0E8",
        plot_bgcolor="#FAF7F2",
        font=dict(family="DM Sans", color="#3D3020", size=10),
        margin=dict(l=50, r=60, t=35, b=40),
        title=dict(text=title, font=dict(family="DM Serif Display", size=13)),
        xaxis=dict(title=dict(text="Time Window", font=dict(size=10))),
        yaxis=dict(title=dict(text="Frequency", font=dict(size=10))),
    )
    return fig


def show():
    st.markdown("# Signal Processing")
    st.markdown(
        '<p style="color:#8C7B5E;font-size:1rem;">Task 2 — Fourier Transform, Spectrograms, STFT Analysis</p>',
        unsafe_allow_html=True,
    )
    st.markdown("---")

    data = st.session_state.get("stock_data", {})
    if not data:
        st.warning("No data loaded. Please go to **Data Collection** first and fetch stock data.")
        return

    # ── Controls ──────────────────────────────────────────────────────────────
    col1, col2, col3, col4 = st.columns(4)

    with col1:
        company = st.selectbox("Company", list(data.keys()))

    with col2:
        df = data[company]
        avail_features = [c for c in ["Close", "Open", "High", "Low", "Volume"] if c in df.columns]
        feature = st.selectbox("Feature", avail_features)

    with col3:
        window_len = st.slider("Window Length (L)", min_value=16, max_value=128, value=64, step=8)

    with col4:
        hop = st.slider("Hop Size (H)", min_value=4, max_value=window_len // 2, value=max(8, window_len // 4), step=4)

    # ── Prepare Series ────────────────────────────────────────────────────────
    series = get_series(df, feature)
    series = series.dropna()

    colors_map = {name: COLORS[i % len(COLORS)] for i, name in enumerate(data)}
    c = colors_map.get(company, COLORS[0])

    # ── Tabs ─────────────────────────────────────────────────────────────────
    t1, t2, t3, t4 = st.tabs([
        "📉 Time Domain",
        "🎵 Frequency Spectrum",
        "🔥 Spectrogram",
        "🏢 All Companies",
    ])

    # ── TAB 1: Time Domain ────────────────────────────────────────────────────
    with t1:
        x_vals = series.values.astype(float)
        x_norm = (x_vals - x_vals.mean()) / (x_vals.std() + 1e-8)

        fig_td = make_subplots(
            rows=2, cols=1,
            subplot_titles=[f"{company} — {feature} (Raw)", "Z-Score Normalised"],
            vertical_spacing=0.12,
        )
        fig_td.add_trace(
            go.Scatter(x=series.index, y=x_vals, line=dict(color=c, width=1.3), name="Raw"),
            row=1, col=1,
        )
        fig_td.add_trace(
            go.Scatter(x=series.index, y=x_norm, line=dict(color="#2D6A8C", width=1.3), name="Normalised"),
            row=2, col=1,
        )
        fig_td.update_layout(
            template="plotly_white", height=480,
            paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
            font=dict(family="DM Sans", color="#3D3020"),
            showlegend=False,
            margin=dict(l=50, r=20, t=50, b=40),
        )
        st.plotly_chart(fig_td, use_container_width=True)

        col_a, col_b, col_c, col_d = st.columns(4)
        col_a.metric("Data Points", f"{len(series):,}")
        col_b.metric("Mean", f"{x_vals.mean():.2f}")
        col_c.metric("Std Dev", f"{x_vals.std():.2f}")
        col_d.metric("Range", f"{x_vals.max() - x_vals.min():.2f}")

    # ── TAB 2: Frequency Spectrum ─────────────────────────────────────────────
    with t2:
        x_vals = series.values.astype(float)
        x_z = (x_vals - x_vals.mean()) / (x_vals.std() + 1e-8)
        N = len(x_z)
        fft_vals = np.abs(np.fft.rfft(x_z))
        freqs = np.fft.rfftfreq(N, d=1.0)

        dom_freq_idx = np.argmax(fft_vals[1:]) + 1
        dom_freq = freqs[dom_freq_idx]

        fig_fft = go.Figure()
        fig_fft.add_trace(go.Scatter(
            x=freqs[1:], y=fft_vals[1:],
            line=dict(color=c, width=1.5),
            fill="tozeroy",
            fillcolor=f"rgba({','.join(str(int(c.lstrip('#')[i:i+2], 16)) for i in (0,2,4))},0.1)",
            name="Amplitude",
        ))
        fig_fft.add_vline(
            x=dom_freq,
            line=dict(color="#8C1A1A", width=1.5, dash="dash"),
            annotation=dict(
                text=f"Dom. Freq: {dom_freq:.4f}",
                font=dict(color="#8C1A1A", size=10),
            ),
        )
        fig_fft.update_layout(
            template="plotly_white", height=380,
            paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
            font=dict(family="DM Sans", color="#3D3020"),
            title=dict(text=f"{company} — FFT Amplitude Spectrum", font=dict(family="DM Serif Display", size=15)),
            xaxis=dict(title=dict(text="Frequency (cycles/day)", font=dict(size=11))),
            yaxis=dict(title=dict(text="Amplitude", font=dict(size=11))),
            margin=dict(l=50, r=20, t=50, b=50),
        )
        st.plotly_chart(fig_fft, use_container_width=True)

        col_a, col_b, col_c = st.columns(3)
        col_a.metric("Dominant Frequency", f"{dom_freq:.5f} cycles/day")
        period = 1.0 / dom_freq if dom_freq > 0 else float("inf")
        col_b.metric("Dominant Period", f"{period:.1f} days")
        spectral_energy = float(np.sum(fft_vals ** 2))
        col_c.metric("Total Spectral Energy", f"{spectral_energy:.1f}")

    # ── TAB 3: Spectrogram ────────────────────────────────────────────────────
    with t3:
        if len(series) < window_len:
            st.warning(f"Series too short ({len(series)} points) for window length {window_len}.")
        else:
            f_arr, t_arr, Sxx = compute_stft(series, window_len, hop)
            fig_spec = spectrogram_figure(f_arr, t_arr, Sxx, f"{company} — {feature} Spectrogram", c)
            st.plotly_chart(fig_spec, use_container_width=True)

            col_a, col_b, col_c, col_d = st.columns(4)
            col_a.metric("Time Frames", f"{len(t_arr)}")
            col_b.metric("Freq Bins", f"{len(f_arr)}")
            col_c.metric("Window Length", f"{window_len}")
            col_d.metric("Hop Size / Overlap", f"{hop} / {window_len - hop}")

            with st.expander("📖 STFT Theory"):
                st.markdown(
                    r"""
                    **Short-Time Fourier Transform:**

                    $$\mathrm{STFT}(t, f) = \int_{-\infty}^{\infty} X(\tau)\, w(\tau - t)\, e^{-j2\pi f\tau}\, d\tau$$

                    **Spectrogram:**

                    $$S(t, f) = |\mathrm{STFT}(t, f)|^2$$

                    **Sliding Window:**

                    $$X_{1:L},\; X_{1+H:L+H},\; X_{1+2H:L+2H},\; \ldots$$

                    **Resolution Trade-off:**
                    - Larger window $L$ → better **frequency** resolution, worse time resolution
                    - Smaller window $L$ → better **time** resolution, worse frequency resolution
                    """
                )

    # ── TAB 4: All Companies ──────────────────────────────────────────────────
    with t4:
        st.markdown("#### Spectrograms — All Fetched Companies")
        valid = [(name, df) for name, df in data.items() if feature in df.columns]
        n = len(valid)
        if n == 0:
            st.warning(f"Feature '{feature}' not available in any company data.")
            return

        cols_per_row = 2
        rows = (n + cols_per_row - 1) // cols_per_row
        grid_cols = st.columns(cols_per_row)

        for idx, (name, dfi) in enumerate(valid):
            col_idx = idx % cols_per_row
            s = get_series(dfi, feature).dropna()
            if len(s) < window_len:
                with grid_cols[col_idx]:
                    st.warning(f"{name}: not enough data")
                continue
            f_i, t_i, Sxx_i = compute_stft(s, window_len, hop)
            ci = COLORS[idx % len(COLORS)]
            fig_i = spectrogram_figure(f_i, t_i, Sxx_i, name, ci)
            with grid_cols[col_idx]:
                st.plotly_chart(fig_i, use_container_width=True)
