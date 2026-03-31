import streamlit as st
import pandas as pd
import numpy as np
import plotly.graph_objects as go
import plotly.express as px
from plotly.subplots import make_subplots
import yfinance as yf
from datetime import date, timedelta

COMPANIES = {
    "Reliance Industries": "RELIANCE.NS",
    "TCS": "TCS.NS",
    "Infosys": "INFY.NS",
    "HDFC Bank": "HDFCBANK.NS",
    "ICICI Bank": "ICICIBANK.NS",
    "Wipro": "WIPRO.NS",
    "Apple": "AAPL",
    "Microsoft": "MSFT",
    "Google": "GOOGL",
}

COLORS = ["#B5541A", "#2D6A8C", "#5C8A3C", "#8C5A2D", "#4A2D8C", "#8C2D5A", "#2D8C6A", "#8C8C2D", "#2D4A8C"]


@st.cache_data(show_spinner=False)
def fetch_data(tickers_json: str, start: str, end: str):
    import json
    tickers = json.loads(tickers_json)
    dfs = {}
    for name, ticker in tickers.items():
        try:
            df = yf.download(ticker, start=start, end=end, progress=False, auto_adjust=True)
            if not df.empty:
                if isinstance(df.columns, pd.MultiIndex):
                    df.columns = df.columns.get_level_values(0)
                cols = [c for c in ['Close', 'Volume', 'High', 'Low', 'Open'] if c in df.columns]
                df = df[cols].copy()
                df.index = pd.to_datetime(df.index)
                dfs[name] = df
        except Exception as e:
            st.warning(f"Could not fetch {name}: {e}")
    return dfs


def get_series(df, col_name):
    col = df[col_name]
    if isinstance(col, pd.DataFrame):
        col = col.iloc[:, 0]
    return pd.Series(col.values, index=df.index, name=col_name)


def show():
    st.markdown("# Data Collection")
    st.markdown(
        '<p style="color:#8C7B5E;font-size:1rem;">Task 1 — Collect, align, and normalize financial time series data</p>',
        unsafe_allow_html=True,
    )
    st.markdown("---")

    # ── Controls ──────────────────────────────────────────────────────────────
    with st.container():
        col_sel, col_start, col_end, col_btn = st.columns([3, 1.5, 1.5, 1])

        with col_sel:
            selected = st.multiselect(
                "Select Companies (minimum 3)",
                list(COMPANIES.keys()),
                default=["TCS", "Infosys", "HDFC Bank"],
            )

        with col_start:
            start_date = st.date_input("Start Date", value=date(2020, 1, 1))

        with col_end:
            end_date = st.date_input("End Date", value=date(2024, 12, 31))

        with col_btn:
            st.markdown("<br>", unsafe_allow_html=True)
            fetch_btn = st.button("Fetch Data", use_container_width=True)

    if len(selected) < 3:
        st.info("Please select at least 3 companies.")
        return

    if fetch_btn or "stock_data" in st.session_state:
        if fetch_btn:
            import json
            tickers_to_fetch = {k: COMPANIES[k] for k in selected}
            with st.spinner("Fetching data from Yahoo Finance…"):
                data = fetch_data(json.dumps(tickers_to_fetch), str(start_date), str(end_date))
            if not data:
                st.error("No data was fetched. Please check your selection and try again.")
                return
            st.session_state["stock_data"] = data
            st.session_state["selected_companies"] = selected

        data = st.session_state.get("stock_data", {})
        if not data:
            return

        # ── Summary Cards ─────────────────────────────────────────────────────
        st.markdown("### Summary")
        cols = st.columns(len(data))
        color_map = {name: COLORS[i % len(COLORS)] for i, name in enumerate(data)}

        for i, (name, df) in enumerate(data.items()):
            close = get_series(df, "Close")
            latest = float(close.iloc[-1])
            first = float(close.iloc[0])
            total_ret = (latest - first) / first * 100
            trading_days = len(close)

            with cols[i]:
                st.markdown(
                    f"""<div style="background:#EDE8DC;border-top:3px solid {color_map[name]};
                    border-radius:6px;padding:1rem;text-align:center;">
                    <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.07em;
                    color:#8C7B5E;font-weight:600;margin-bottom:0.4rem;">{name}</div>
                    <div style="font-family:'DM Serif Display',serif;font-size:1.5rem;color:#1A140A;">
                    {latest:,.2f}</div>
                    <div style="font-size:0.82rem;color:{'#2D6A3A' if total_ret >= 0 else '#8C1A1A'};
                    font-weight:500;">{'▲' if total_ret >= 0 else '▼'} {abs(total_ret):.1f}%</div>
                    <div style="font-size:0.75rem;color:#8C7B5E;margin-top:0.2rem;">
                    {trading_days} trading days</div>
                    </div>""",
                    unsafe_allow_html=True,
                )

        st.markdown("<br>", unsafe_allow_html=True)

        # ── Normalized Time Series ────────────────────────────────────────────
        st.markdown("### Normalized Price Series")
        fig_ts = go.Figure()
        for i, (name, df) in enumerate(data.items()):
            close = get_series(df, "Close")
            normalized = (close - close.iloc[0]) / close.iloc[0] * 100
            fig_ts.add_trace(go.Scatter(
                x=normalized.index,
                y=normalized.values,
                name=name,
                line=dict(color=color_map[name], width=1.8),
                hovertemplate=f"<b>{name}</b><br>Date: %{{x|%Y-%m-%d}}<br>Return: %{{y:.2f}}%<extra></extra>",
            ))

        fig_ts.update_layout(
            template="plotly_white",
            height=380,
            paper_bgcolor="#F5F0E8",
            plot_bgcolor="#FAF7F2",
            font=dict(family="DM Sans", color="#3D3020"),
            legend=dict(bgcolor="rgba(0,0,0,0)", font=dict(size=11)),
            yaxis=dict(title=dict(text="Cumulative Return (%)", font=dict(size=11))),
            xaxis=dict(title=dict(text="Date", font=dict(size=11))),
            margin=dict(l=50, r=20, t=30, b=50),
            hovermode="x unified",
        )
        st.plotly_chart(fig_ts, use_container_width=True)

        # ── Per-Company Data Tabs ─────────────────────────────────────────────
        st.markdown("### Raw Data Preview")
        company_tabs = st.tabs(list(data.keys()))

        for tab, (name, df) in zip(company_tabs, data.items()):
            with tab:
                c1, c2 = st.columns([1.5, 1])
                with c1:
                    close = get_series(df, "Close")
                    fig_raw = go.Figure()
                    fig_raw.add_trace(go.Scatter(
                        x=close.index, y=close.values,
                        line=dict(color=color_map[name], width=1.5),
                        name="Close",
                        fill="tozeroy",
                        fillcolor=f"rgba{tuple(int(color_map[name].lstrip('#')[i:i+2],16) for i in (0,2,4)) + (0.08,)}",
                    ))
                    fig_raw.update_layout(
                        template="plotly_white", height=280,
                        paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
                        font=dict(family="DM Sans", color="#3D3020"),
                        margin=dict(l=40, r=10, t=20, b=40),
                        showlegend=False,
                        title=dict(text=f"{name} — Close Price", font=dict(family="DM Serif Display", size=14)),
                    )
                    st.plotly_chart(fig_raw, use_container_width=True)

                with c2:
                    if "Volume" in df.columns:
                        vol = get_series(df, "Volume")
                        fig_vol = go.Figure(go.Bar(
                            x=vol.index, y=vol.values,
                            marker_color=color_map[name], opacity=0.7,
                            name="Volume",
                        ))
                        fig_vol.update_layout(
                            template="plotly_white", height=280,
                            paper_bgcolor="#F5F0E8", plot_bgcolor="#FAF7F2",
                            font=dict(family="DM Sans", color="#3D3020"),
                            margin=dict(l=40, r=10, t=20, b=40),
                            showlegend=False,
                            title=dict(text="Volume", font=dict(family="DM Serif Display", size=14)),
                        )
                        st.plotly_chart(fig_vol, use_container_width=True)

                st.dataframe(
                    df.tail(20).style.format("{:.2f}"),
                    use_container_width=True,
                    height=200,
                )

        # ── Correlation Matrix ────────────────────────────────────────────────
        st.markdown("### Correlation Matrix (Close Prices)")
        try:
            close_dict = {}
            for name, df in data.items():
                s = get_series(df, "Close")
                close_dict[name] = s

            combined = pd.DataFrame(close_dict)
            combined = combined.dropna()
            corr = combined.corr()

            fig_corr = go.Figure(go.Heatmap(
                z=corr.values,
                x=corr.columns.tolist(),
                y=corr.index.tolist(),
                colorscale=[
                    [0.0, "#EDE8DC"],
                    [0.5, "#D4A87A"],
                    [1.0, "#B5541A"],
                ],
                zmin=-1, zmax=1,
                text=[[f"{v:.2f}" for v in row] for row in corr.values],
                texttemplate="%{text}",
                textfont=dict(size=11),
                hoverongaps=False,
            ))
            fig_corr.update_layout(
                template="plotly_white",
                height=380,
                paper_bgcolor="#F5F0E8",
                plot_bgcolor="#FAF7F2",
                font=dict(family="DM Sans", color="#3D3020"),
                margin=dict(l=60, r=20, t=40, b=60),
                title=dict(text="Pearson Correlation — Daily Close Prices", font=dict(family="DM Serif Display", size=15)),
            )
            st.plotly_chart(fig_corr, use_container_width=True)

        except Exception as e:
            st.warning(f"Could not compute correlation matrix: {e}")
