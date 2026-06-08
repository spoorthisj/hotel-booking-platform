# Online Hotel Booking Platform

Static HTML/CSS frontend served by an Express backend with MySQL booking storage and email confirmations.

## Local run

```bash
npm install
npm start
```

Open `http://localhost:4000`.

## Environment variables

Set these values locally or in your hosting provider:

```bash
PORT=4000
DB_HOST=your-mysql-host
DB_PORT=3306
DB_USER=your-mysql-user
DB_PASSWORD=your-mysql-password
DB_NAME=hotel_booking
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```

## MySQL table

Create the database and table before using the booking form:

```sql
CREATE DATABASE IF NOT EXISTS hotel_booking;
USE hotel_booking;

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  guests INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deploy on Render

1. Push this project to GitHub.
2. Create a MySQL database on a provider such as Railway, Aiven, or PlanetScale.
3. Run the SQL table setup on that database.
4. In Render, create a new Web Service from the GitHub repo.
5. Use:
   - Build command: `npm install`
   - Start command: `npm start`
6. Add the environment variables listed above in Render.
7. Deploy and open the Render URL.
