# 🎓 Event Registration System

**A Campus Event Management & Registration Platform inspired by student club activities at Vellore Institute of Technology (VIT), Chennai Campus.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?logo=streamlit&logoColor=white)
![Status](https://img.shields.io/badge/Project-Completed-success)

## 📌 Project Overview

The **Event Registration System** is a web-based campus event management application designed to simplify how students discover, explore and register for college events.

Inspired by student clubs, technical societies and cultural activities at VIT Chennai, the platform provides a centralized interface where students can browse upcoming events, check availability and complete registrations.

It also includes an organiser interface that enables event coordinators to manage event listings, monitor registrations and maintain participant records efficiently.

The project demonstrates practical web development concepts, client-side data management and the implementation of event registration workflows.

## ✨ Key Features

### 🎟️ Student Portal
- **Event Discovery:** Browse available technical, cultural and campus events through interactive event cards.
- **Event Information:** View event descriptions, schedules, dates, venues and registration availability.
- **Online Registration:** Register for events through a simple and user-friendly interface.
- **Live Seat Availability:** View remaining seats and registration capacity.
- **Duplicate Registration Prevention:** Prevent multiple registrations by the same participant for an event.
- **Seat Limit Validation:** Automatically restrict registrations when an event reaches its maximum capacity.

### 🛠️ Organiser Dashboard
- **Event Management:** Add and manage campus event listings.
- **Participant Management:** View registered participants for individual events.
- **Registration Monitoring:** Track participant registrations and available seats.
- **Participant Removal:** Remove individual registrations when required.
- **CSV Export:** Export participant information for reporting and administrative purposes.

### 🎨 User Interface & Experience
- Responsive layout for desktop and mobile devices.
- Structured event cards with essential information.
- Simple navigation between student and organiser interfaces.
- Clean and accessible interface for an improved registration experience.

## 🗓️ Sample Campus Events

The application includes sample events inspired by campus activities.

| Event | Date | Venue |
|---|---|---|
| Tech Quiz | 18 February 2022 | Mahatma Gandhi Auditorium |
| Cultural Night | 8 April 2022 | AB1 Amphitheatre |

*These are illustrative sample events and do not represent current campus schedules.*

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure and content |
| CSS3 | Styling, layouts and responsive design |
| JavaScript | Registration logic, validation and interactions |
| Python | Streamlit application integration |
| Streamlit | Web application interface |
| CSV | Participant data export |

## ⚙️ Application Workflow

1. **Browse Events:** Students explore the available campus events.
2. **Select an Event:** Students review event details, venue and available seats.
3. **Register:** Participants submit their registration information.
4. **Validate:** The application checks for duplicate registrations and seat availability.
5. **Confirm:** Successful registrations are recorded and seat availability is updated.
6. **Manage:** Organisers access participant records and manage registrations.
7. **Export:** Organisers download participant information in CSV format.

## 🚀 Getting Started

### Prerequisites

- Python 3.9 or later (for the Streamlit version).
- A modern web browser.
- Git (optional, for cloning the repository).

### 1. Clone the Repository

```bash
git clone https://github.com/Riyaz077/Event-Registration-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Event-Registration-System
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

**Streamlit Version:**

```bash
python -m streamlit run app.py
```

**HTML Version:**

Alternatively, open `index.html` directly in your preferred web browser.

## 📂 Project Structure

```text
Event-Registration-System/
│
├── index.html          # Main webpage structure
├── style.css           # Styling and responsive layouts
├── app.js              # Registration and event management logic
├── app.py              # Streamlit application
├── requirements.txt    # Python dependencies
├── vit-logo.png        # Campus branding asset
│
└── README.md           # Project documentation
```

## ⚠️ Current Limitations

- Participant information is stored locally in the visitor's browser.
- Organiser access does not currently include authentication.
- There is no centralized database for persistent multi-user access.
- Registration data is not synchronized across different devices.
- The project is intended as a demonstration application rather than a production-ready event management system.

## 🔮 Future Enhancements

- Integration with a centralized database such as MySQL or PostgreSQL.
- Secure organiser authentication and role-based access control.
- Automated email registration confirmations.
- QR-code-based event tickets and attendance verification.
- Event search, filtering and category-based discovery.
- Registration analytics and organiser reporting dashboard.
- Cloud deployment for centralized access.

## 👨‍💻 Author

**Mohamed Riyaz S.**

Committee Member – Event Managers Club | Event Organiser

Interested in technology, event coordination, software development and building practical digital solutions.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mohamed-riyaz-s07/)
[![GitHub](https://img.shields.io/badge/GitHub-Riyaz077-181717?logo=github&logoColor=white)](https://github.com/Riyaz077)

---

*Academic student demonstration project. This application is independently developed and is not an official VIT website or institutional platform. All participant information is fictional. VIT names and logos are the property of their respective owners.*
