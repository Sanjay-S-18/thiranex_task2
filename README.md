# 🚀 TaskFlow Manager

TaskFlow Manager is a simple task management web application built using Node.js, Express, SQLite, HTML, CSS, and JavaScript.

## Features

* Add new tasks
* View all tasks
* Store tasks in SQLite database
* Responsive UI
* REST API using Express.js

## Technologies Used

* HTML5
* CSS3
* JavaScript
* Node.js
* Express.js
* SQLite3

## Project Structure

```text
Task_Flow_Manager
│
├── public
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── database.db
└── README.md
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/taskflow-manager.git
```

2. Navigate to project folder

```bash
cd taskflow-manager
```

3. Install dependencies

```bash
npm install
```

4. Start the server

```bash
npm start
```

5. Open in browser

```text
http://localhost:3000
```

## API Endpoints

### Get Tasks

```http
GET /tasks
```

### Add Task

```http
POST /tasks
```

Request Body:

```json
{
  "title": "Learn Node.js",
  "status": "Pending"
}
```

## Author

Sanjay S
