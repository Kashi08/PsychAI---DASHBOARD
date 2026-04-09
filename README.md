# 🧠 PsychAI — The Mental Health Companion App

**AI-powered mental wellness platform for students and professionals.**  
Built with Streamlit · Claude API · Twilio · Plotly

---

## Quick Start

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Configure API keys
cp .env.example .env
# Edit .env and fill in your keys (see Setup Guide PDF)

# 3. Run the app
streamlit run app.py
```

- **Patient view:** http://localhost:8501  
- **Clinician dashboard:** http://localhost:8501?view=psychologist

---

## Features

| Feature | Description |
|---|---|
| 💬 AI Therapy Chat | Claude-powered empathetic conversations |
| 📊 Mood Tracker | Daily logging with Plotly trend charts |
| 📓 Journal | CBT-guided prompts with export |
| 🧘 Mindfulness | 4-7-8 breathing + exercise library |
| 📅 Scheduler | Book therapist sessions |
| 🚨 Crisis SOS | Twilio emergency guardian calls |
| 🩺 Clinician Dashboard | Live patient monitoring + CSV reports |

---

## Required API Keys

| Service | Purpose | Get at |
|---|---|---|
| Anthropic | AI chat | console.anthropic.com |
| Twilio | Emergency calls | console.twilio.com |

See **PsychAI_Setup_Guide.pdf** for full instructions.

---

*SRM University Delhi-NCR · Kashish Thareja & Shresth · 2026*
