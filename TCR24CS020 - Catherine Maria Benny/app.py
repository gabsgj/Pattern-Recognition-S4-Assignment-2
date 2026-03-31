import streamlit as st
import importlib

st.set_page_config(
    page_title="FinSignal — Financial Time Series Forecasting",
    page_icon="📈",
    layout="wide",
    initial_sidebar_state="expanded",
)

st.markdown(
    '<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">',
    unsafe_allow_html=True,
)

st.markdown("""
<style>
html, body, [class*="css"] { font-family: 'DM Sans', sans-serif; }
.stApp { background-color: #F5F0E8; }
[data-testid="stSidebar"] { background-color: #EDE8DC !important; border-right: 1px solid #D4CFC4; }
[data-testid="stSidebar"] * { color: #2C2416 !important; }
[data-testid="stSidebar"] .stRadio > label { font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: #8C7B5E !important; }
[data-testid="stSidebar"] .stRadio div[role="radio"][aria-checked="true"] label { color: #B5541A !important; font-weight: 600; }
h1, h2, h3, h4, h5, h6 { font-family: 'DM Serif Display', serif; color: #1A140A; }
p, li, span, div { color: #3D3020; }
code, pre { font-family: 'DM Mono', monospace; }
.stButton > button { background-color: #B5541A !important; color: #FAF7F2 !important; border: none !important; border-radius: 4px !important; font-family: 'DM Sans', sans-serif !important; font-weight: 500 !important; letter-spacing: 0.04em !important; padding: 0.5rem 1.4rem !important; }
.stButton > button:hover { background-color: #8C3E10 !important; }
.stTabs [data-baseweb="tab-list"] { border-bottom: 2px solid #D4CFC4; background: transparent; gap: 0.25rem; }
.stTabs [data-baseweb="tab"] { font-family: 'DM Sans', sans-serif; font-weight: 500; color: #8C7B5E !important; background: transparent; border-radius: 4px 4px 0 0; padding: 0.5rem 1rem; border: none; }
.stTabs [aria-selected="true"] { color: #B5541A !important; border-bottom: 2px solid #B5541A !important; background: transparent !important; }
[data-testid="metric-container"] { background-color: #EDE8DC; border: 1px solid #D4CFC4; border-radius: 6px; padding: 1rem; }
[data-testid="metric-container"] label { color: #8C7B5E !important; font-size: 0.78rem !important; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
[data-testid="metric-container"] [data-testid="stMetricValue"] { color: #1A140A !important; font-family: 'DM Serif Display', serif !important; font-size: 1.6rem !important; }
[data-baseweb="select"] span { color: #1c1c1e !important; }
[data-baseweb="select"] div { color: #1c1c1e !important; }
[data-baseweb="select"] input { color: #1c1c1e !important; }
[data-baseweb="menu"] { background: #ffffff !important; }
[data-baseweb="menu"] li { color: #1c1c1e !important; background: #ffffff !important; }
[data-baseweb="menu"] li:hover { background: #f5f5f5 !important; }
[role="option"] { color: #1c1c1e !important; background: #ffffff !important; }
ul[data-baseweb="menu"] li * { color: #1c1c1e !important; }
div[data-testid="stSelectbox"] div { color: #1c1c1e !important; }
div[data-testid="stMultiSelect"] div { color: #1c1c1e !important; }
[data-testid="stExpander"] { border: 1px solid #D4CFC4; border-radius: 6px; background: #EDE8DC; }
[data-testid="stExpander"] summary { font-family: 'DM Sans', sans-serif; font-weight: 500; color: #3D3020 !important; }
.stTextInput input, .stNumberInput input { background-color: #FAF7F2 !important; border-color: #D4CFC4 !important; color: #1A140A !important; border-radius: 4px; }
[data-testid="stDataFrame"] { border: 1px solid #D4CFC4; border-radius: 6px; }
hr { border-color: #D4CFC4; }
.sidebar-brand { font-family: 'DM Serif Display', serif; font-size: 1.5rem; color: #B5541A; margin-bottom: 0.25rem; display: block; }
.sidebar-sub { font-family: 'DM Sans', sans-serif; font-size: 0.75rem; color: #8C7B5E; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 1.5rem; display: block; }
</style>
""", unsafe_allow_html=True)

with st.sidebar:
    st.markdown('<span class="sidebar-brand">FinSignal</span>', unsafe_allow_html=True)
    st.markdown('<span class="sidebar-sub">Financial Forecasting</span>', unsafe_allow_html=True)

    page = st.radio(
        "Navigation",
        ["Overview", "Data Collection", "Signal Processing", "CNN Model", "Predictions", "Analysis"],
        label_visibility="visible",
    )

    st.markdown("---")
    st.markdown(
        '<p style="font-size:0.72rem;color:#8C7B5E;">Pattern Recognition for<br>Financial Time Series Forecasting<br><br>Assignment 2</p>',
        unsafe_allow_html=True,
    )

page_map = {
    "Overview":          "_pages.overview",
    "Data Collection":   "_pages.data",
    "Signal Processing": "_pages.signal_proc",
    "CNN Model":         "_pages.cnn_model",
    "Predictions":       "_pages.predictions",
    "Analysis":          "_pages.analysis",
}

try:
    pg = importlib.import_module(page_map[page])
    importlib.reload(pg)
    pg.show()
except Exception as e:
    st.error(f"Page load error: {e}")
    import traceback
    st.code(traceback.format_exc())
