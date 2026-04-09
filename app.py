"""
PsychAI – The Mental Health Companion App
Main Streamlit Application Entry Point
Authors: Kashish Thareja, Shresth | SRM University Delhi-NCR
"""

import streamlit as st
import os
from dotenv import load_dotenv

load_dotenv()

st.set_page_config(
    page_title="PsychAI – Mental Health Companion",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# ── Route to patient vs clinician view ──
import urllib.parse
query_params = st.query_params
view_mode = query_params.get("view", "patient")

# ── Initialize session state ──
if "chat_history" not in st.session_state:
    st.session_state.chat_history = []
if "mood_logs" not in st.session_state:
    st.session_state.mood_logs = []
if "journal_entries" not in st.session_state:
    st.session_state.journal_entries = []
if "crisis_triggered" not in st.session_state:
    st.session_state.crisis_triggered = False
if "user_name" not in st.session_state:
    st.session_state.user_name = "User"
if "streak" not in st.session_state:
    st.session_state.streak = 0
if "wellness_score" not in st.session_state:
    st.session_state.wellness_score = 75

# ── Load CSS ──
css_path = os.path.join(os.path.dirname(__file__), "static", "css", "style.css")
if os.path.exists(css_path):
    with open(css_path) as f:
        st.markdown(f"<style>{f.read()}</style>", unsafe_allow_html=True)

# ── Route views ──
if view_mode == "psychologist":
    from views.clinician_dashboard import render_clinician_dashboard
    render_clinician_dashboard()
else:
    from views.patient_app import render_patient_app
    render_patient_app()
