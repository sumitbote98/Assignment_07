# Course Management System – Database Connectivity

## 1. Project Description

This project implements database connectivity for a Course Management System using Node.js and MySQL.


## 2. Technologies Used

- Node.js
- MySQL2
- dotenv

## 3. Folder Structure

```text
server/
│
├── config/
│   └── db_connection.js
│
├── main.js
├── .env
├── package.json
└── README.md
```

## 4. Database Connection

The `db_connection.js` file is used to connect the Node.js application with the MySQL database using `mysql2/promise`.

The `.env` file stores database configuration details.

## 5. Database Functions

### Users Management 

1. getAllUsers()
2. getUserById(userId)
3. getUserByEmail(email)
4. createUser(name, email, password, phone, designation, role)
5. updateUser(userId, name, phone, designation)
6. updateUserStatus(userId, status)
7. deleteUser(userId)

### Courses Management 

1. getAllCourses()
2. getCourseById(courseId)
3. createCourse(courseName, description, startDate, endDate, totalPlannedHours)
4. updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours)
5. updateCourseStatus(courseId, status)
6. deleteCourse(courseId)
7. getCoursesByStatus(status)

### Modules Management 

1. getAllModules()
2. getModuleById(moduleId)
3. getModulesByCourse(courseId)
4. createModule(courseId, moduleName, description, plannedHours)
5. updateModule(moduleId, moduleName, description, plannedHours)
6. updateModuleStatus(moduleId, status)
7. deleteModule(moduleId)

## 6. Installation

Install the required packages:

```bash
npm install mysql2 dotenv nodemon
```

## 7. Environment Configuration

Create a `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sunbeam_cms
```

Replace `your_password` with your MySQL password.

## 8. Run the Project

Run the following command:

```bash
nodemon main.js
```

## 9. Testing

The `main.js` file contains database functions and testing code.

It tests SELECT operations for:

- Users
- Courses
- Modules

## 10. Conclusion

Database connectivity is successfully implemented using Node.js and MySQL.

A total of 21 database functions are created for Users, Courses and Modules management.