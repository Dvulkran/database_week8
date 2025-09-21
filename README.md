# Student Records Management System

A full-stack web application for managing student and course records with a React frontend and Node.js/Express backend connected to a MySQL database.

## 🚀 Features

- **Student Management**: Add, view, edit, and delete student records
- **Course Management**: Add, view, edit, and delete course records
- **Real-time Updates**: Changes are immediately reflected in the UI
- **Responsive Design**: Clean, modern interface that works on all devices
- **Data Validation**: Input validation and error handling
- **Database Integration**: MySQL database with automatic table creation

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool and development server
- **CSS3** - Styling and responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL2** - MySQL database driver
- **CORS** - Cross-origin resource sharing
- **bcryptjs** - Password hashing (ready for future auth)
- **jsonwebtoken** - JWT authentication (ready for future auth)
- **dotenv** - Environment variable management

### Database
- **MySQL** - Relational database management system

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 14.0.0 or higher)
- **MySQL** (version 5.7 or higher)
- **Git** (for cloning the repository)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd database-assignment
```

### 2. Database Setup

1. **Install MySQL** if you haven't already
2. **Create a database** for the project:
   ```sql
   CREATE DATABASE student_records;
   ```
3. **Create a `.env` file** in the `backend` directory:
   ```bash
   cd backend
   touch .env
   ```
4. **Add your database credentials** to the `.env` file:
   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=student_records
   PORT=3000
   ```

### 3. Install Dependencies

**Backend dependencies:**
```bash
cd backend
npm install
```

**Frontend dependencies:**
```bash
cd ../ecommerce
npm install
```

### 4. Start the Application

**Option 1: Start both servers manually**

1. **Start the backend server:**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will be available at `http://localhost:3000`

2. **Start the frontend development server:**
   ```bash
   cd ecommerce
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

**Option 2: Use the start scripts (if available)**

```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend  
cd ecommerce && npm run dev
```

## 📁 Project Structure

```
database-assignment/
├── backend/                 # Node.js/Express backend
│   ├── node_modules/       # Backend dependencies
│   ├── package.json        # Backend package configuration
│   ├── server.js           # Main server file
│   └── .env               # Environment variables (create this)
├── ecommerce/              # React frontend
│   ├── public/             # Static assets
│   ├── src/                # React source code
│   │   ├── App.jsx         # Main React component
│   │   ├── App.css         # Main styles
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── package.json        # Frontend package configuration
│   └── vite.config.js      # Vite configuration
└── README.md               # This file
```

## 🔧 API Endpoints

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course
- `PUT /api/courses/:id` - Update a course
- `DELETE /api/courses/:id` - Delete a course

### Health Check
- `GET /api/health` - Check server and database status

## 🗄️ Database Schema

### Students Table
```sql
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Courses Table
```sql
CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎯 Usage

1. **Open your browser** and navigate to `http://localhost:5173`
2. **Switch between tabs** to manage Students or Courses
3. **Add new records** using the form at the top
4. **Edit existing records** by clicking the "Edit" button
5. **Delete records** by clicking the "Delete" button (with confirmation)

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
- Ensure MySQL is running
- Check your `.env` file has correct credentials
- Verify the database exists

**Port Already in Use:**
- Backend: Change `PORT` in `.env` file
- Frontend: Vite will automatically use the next available port

**CORS Issues:**
- The backend is configured to allow all origins in development
- For production, update CORS settings in `server.js`

**Module Not Found:**
- Run `npm install` in both `backend` and `ecommerce` directories
- Ensure you're in the correct directory when running commands

### Getting Help

1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MySQL is running and accessible
4. Check that both servers are running on different ports

## 🔮 Future Enhancements

- User authentication and authorization
- Student-course enrollment system
- Advanced search and filtering
- Data export functionality
- Email notifications
- Admin dashboard
- API rate limiting
- Input sanitization and validation improvements

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy coding! 🎉**
