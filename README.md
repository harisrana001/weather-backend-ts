# Weather App

A full-stack weather application built with "React Native (Expo)" and "Node.js".

Users can:

* Search cities worldwide
* View current weather conditions
* View a 5-day forecast
* Save favourite cities
* Automatically detect location on app launch
* Access previously loaded weather data offline

The app uses "Open-Meteo API", which is free and does not require an API key.

---

# Project Structure


weather-app              → React Native mobile app
weather-backend-ts       → Node.js backend API


---

# Requirements

## General

* Node.js 18+
* npm 9+

## iOS

* Expo Go installed on iPhone

## Android

* Android Studio emulator
  or
* Physical Android device

---

# Backend Setup

Navigate to backend:

Run following commands in terminal

git clone https://github.com/YOUR_USERNAME/weather-backend-ts.git

cd weather-backend-ts

npm install

-------------------------

Create environment file:

Run following command in terminal
cp .env.example .env


------------------------
# Backend Environment Variables

.env

PORT=3000
NODE_ENV=development
CACHE_TTL_SECONDS=600

---------------------------
Start the server:

Run
npm run dev


Backend runs at:

http://localhost:3000

Check server status:

http://localhost:3000/health



# Mobile App Setup

Clone the mobile project:

Run
git clone https://github.com/YOUR_USERNAME/weather-app.git

cd weather-app

npm install

---------------------------------

Create environment file:

Run
cp .env.example .env

---------------------------------

Set backend URL:


EXPO_PUBLIC_API_URL=http://localhost:3000


### Physical Device / Android Emulator

Replace localhost with your computer's local IP:

Example:


EXPO_PUBLIC_API_URL=http://192.xxx.x.xx:3000


Find your IP:

Windows:

Open cmd and run ipconfig and look for ipv4, copy that


Mac/Linux:

bash
ifconfig
```

Make sure your phone and computer are connected to the same Wi-Fi network.

---------------------------------------------

# Running the App

## iOS (Expo Go)

Start Expo:

Run

npx expo start
```

Scan the QR code using your iPhone camera.


## Android Emulator

Start an emulator from Android Studio, then run:

Run

npx expo run:android

--------------------------------

## Android Physical Device

Enable:

* Developer Options
* USB Debugging

Connect your device and run:

Run 

npx expo run:android


---

## Expo Go (Alternative)

You can also run:

```bash
npx expo start
```

Install Expo Go from the Play Store and scan the QR code.

---------------------------------------

---

# Technology Stack

## Backend

* Node.js
* Express
* TypeScript
* Axios
* Node Cache
* Express Validator

## Mobile

* React Native
* Expo SDK 54
* Expo Router
* TanStack Query
* React Native Paper
* AsyncStorage
* Expo Location

---

# Status

No known issues.
