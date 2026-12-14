# 🎓 Event Registration System

**A campus event management web app, inspired by student club life at Vellore Institute of Technology, Chennai Campus**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?logo=streamlit&logoColor=white)

## Overview
Students can browse events and register online. Organisers can manage events and participants from a single view.

## Features
- Event cards with date, venue and live seat count
- Registration with duplicate and seat limit checks
- Organiser view to add events and remove participants
- CSV export of the participant list
- Responsive layout

## Sample Events
| Event | Date | Venue |
|---|---|---|
| Tech Quiz | 18 February 2022 | Mahatma Gandhi Auditorium |
| Cultural Night | 8 April 2022 | AB1 Amphitheatre |

## Run Locally
Open `index.html` in a browser, or run the Streamlit version:

```bash
pip install -r requirements.txt
python -m streamlit run app.py
```

## Project Structure
```
├── index.html         # Page layout
├── style.css          # Styling
├── app.js             # Application logic
├── app.py             # Streamlit wrapper
├── requirements.txt   # Python dependency
└── vit-logo.png       # Logo
```

## Limitations
Data is stored in the visitor's browser, and the organiser view has no login.

## Roadmap
- Database backend
- Organiser authentication
- QR code tickets

## Author
**Mohamed Riyaz S**
Committee Member, Event Managers Club
[LinkedIn](https://www.linkedin.com/in/mohamed-riyaz-s07/) · [GitHub](https://github.com/Riyaz077)

---
*Student demo project, not an official VIT website. Participant data is fictional. The VIT name and logo belong to the institute.*
