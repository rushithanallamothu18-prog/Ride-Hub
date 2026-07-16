# RideHub - Premium Car Rental System

RideHub is a modern, full-stack car rental application designed with a premium dark-themed user interface and a robust Spring Boot backend. It offers users a seamless experience to register, log in, browse premium cars, perform real-time searches, and manage their personal booking history securely.

---

## 🚀 Key Features

* **Premium Blended UI**: Sleek, modern authentication screen featuring a split-screen design with a high-definition Audi RS7 side panel that blends smoothly into the dark-themed form panel.
* **Backend Authentication**: Secure login and sign-up powered by a Spring Boot backend controller validating user credentials.
* **Personalized Booking History**: Real-time storage of booking details linked to individual users. Users only view their own bookings, fully isolated from other accounts.
* **Real-time Search Filter**: Instant catalog search in the dashboard Hero section, filtering cars by model name or vehicle class.
* **Responsive Layouts**: Desktop grid displays and optimized mobile stacking views, complete with circular floating **Back Navigation Arrows** on all pages except the entry login screen.
* **Expanded Premium Catalog**: Added sports cars, electric luxury cars, and SUVs including the Audi RS7, Tesla Model S, Ford Mustang, and Range Rover Vogue.

---

## 🛠️ Technology Stack

### Backend
* **Language/Framework**: Java 21 / Spring Boot 4.1
* **Data Persistence**: Spring Data JPA & Hibernate ORM
* **Database**: MySQL Database
* **Build Tool**: Maven

### Frontend
* **Core**: React 19 / Vite 8
* **Styling**: Vanilla CSS (Modern CSS variables, Flexbox/Grid, and responsive media queries)
* **Icons**: React Icons (FaArrowLeft, FaEye, FaEyeSlash, etc.)
* **Navigation**: React Router DOM 7

---

## ⚙️ Project Structure

```text
├── carrentalsystem/            # Java Spring Boot Backend Code
│   ├── src/main/java/...       # Entities, Repositories, Services, Controllers
│   ├── src/main/resources/     # Application settings (DB Credentials)
│   └── pom.xml                 # Maven Configurations
│
└── car-rental-frontend/        # React + Vite Frontend Code
    ├── src/                    # Components, Pages, Context, Styles
    ├── public/                 # Static Assets
    └── package.json            # Node Configurations
```

---

## 🚦 How to Run Locally

### Prerequisites
* **Java**: JDK 21 or later
* **Node.js**: Node 18+ and npm
* **MySQL**: running instance on your machine

### 1. Database Setup
1. Create a MySQL database named `car_rental_system`:
   ```sql
   CREATE DATABASE car_rental_system;
   ```
2. Open `carrentalsystem/src/main/resources/application.properties` and verify your credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/car_rental_system
   spring.datasource.username=YOUR_MYSQL_USERNAME
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

### 2. Run Backend Server
Navigate to the backend directory and compile/start the application:
```powershell
cd carrentalsystem
.\mvnw.cmd spring-boot:run
```
The server will boot up on port `8080` and Hibernate will auto-create the necessary tables (`users` and `bookings`) in your MySQL database.

### 3. Run Frontend App
In a new terminal window, navigate to the frontend directory, install dependencies, and launch Vite dev server:
```powershell
cd car-rental-frontend
npm install
npm run dev
```
Open `http://localhost:5173` (or the port specified in terminal) in your browser.

---

## 🏁 Git Initialization & Push Commands

To initialize the git repository and push it to GitHub:

```powershell
# 1. Initialize git in workspace root
git init

# 2. Add files
git add .

# 3. Commit changes
git commit -m "first commit - Complete RideHub authentication, user booking history, and search features"

# 4. Set branch and remote url
git branch -M main
git remote add origin https://github.com/rushithanallamothu18-prog/Ride-Hub.git

# 5. Push to GitHub
git push -u origin main
```
