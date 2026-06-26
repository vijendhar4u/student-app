// =================================================================
// 1. IMPORTING ALL THE REQUIRED TOOLS
// =================================================================

// Express helps us build the web server and handle requests
const express = require('express');

// CORS allows our frontend HTML files to safely communicate with this backend
const cors = require('cors');

// SQLite3 allows us to save data into a local file named 'school.db'
const sqlite3 = require('sqlite3').verbose();

// Bcryptjs scrambles user passwords so they are safe from hackers
const bcrypt = require('bcryptjs');

// JSON Web Token gives logged-in users a secure "digital entry badge"
const jwt = require('jsonwebtoken');

// Create our server application engine
const app = express();

// Set our local server port number to 5000
const PORT = 5000;

// The secret password key used to sign our digital security tokens
const JWT_SECRET = "my_super_secret_key_123";


// =================================================================
// 2. CONFIGURING SERVER SETTINGS (MIDDLEWARE)
// =================================================================

// Enable CORS so the browser does not block our frontend requests
app.use(cors());

// Tell our server to automatically read incoming data as JSON format
app.use(express.json());


// =================================================================
// 3. SETTING UP THE LOCAL DATABASE FILE & TABLES
// =================================================================

// Open or create a file called 'school.db' in this current project folder
const db = new sqlite3.Database('./school.db', (err) => {
    if (err) {
        console.error("❌ Database connection error:", err.message);
    } else {
        console.log("✅ Connected to the SQLite database successfully.");
    }
});

// Create tables one by one inside our database file
db.serialize(() => {
    
    // Create the 'users' table to store account login credentials
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )`);

    // Create the 'students' table to store actual student records
    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        roll_number TEXT UNIQUE NOT NULL,
        grade TEXT NOT NULL
    )`);
});


// =================================================================
// 4. ACCOUNT & LOGIN ROUTES (AUTHENTICATION)
// =================================================================

// Pathway to Register a new account (Creates a user)
app.post('/api/register', async (req, res) => {
    // Extract the username and password sent from the frontend form
    const { username, password } = req.body;

    // Check if the user left any inputs empty
    if (!username || !password) {
        return res.status(400).json({ error: "Please enter all fields" });
    }

    try {
        // Scramble (hash) the password using bcrypt for maximum safety
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // SQL command to insert the new user record
        const query = `INSERT INTO users (username, password) VALUES (?, ?)`;
        
        // Execute the SQL command safely using parameters [?, ?]
        db.run(query, [username, hashedPassword], function (err) {
            if (err) {
                // If the username already exists in the database, send an error
                if (err.message.includes("UNIQUE constraint failed")) {
                    return res.status(400).json({ error: "Username already exists" });
                }
                return res.status(500).json({ error: err.message });
            }
            // If everything is perfect, send back a success status
            res.status(201).json({ message: "User registered successfully!" });
        });
    } catch (err) {
        res.status(500).json({ error: "Server error during registration" });
    }
});

// Pathway to Login (Verifies credentials)
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Please enter all fields" });
    }

    // SQL command to find the user matching the typed username
    const query = `SELECT * FROM users WHERE username = ?`;
    
    db.get(query, [username], async (err, user) => {
        if (err) return res.status(500).json({ error: err.message });
        
        // If the user does not exist in our database record, stop here
        if (!user) return res.status(400).json({ error: "User does not exist" });

        // Compare the typed password with the scrambled password in the database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

        // Generate a temporary digital security badge (Token) that expires in 1 hour
        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });

        // Send the token back to the frontend to keep the session active
        res.json({
            token: token,
            message: "Login successful!"
        });
    });
});


// =================================================================
// 5. STUDENT RECORDS ROUTES (CRUD OPERATIONS)
// =================================================================

// 1. CREATE: Add a new student record
app.post('/api/students', (req, res) => {
    const { name, roll_number, grade } = req.body;

    if (!name || !roll_number || !grade) {
        return res.status(400).json({ error: "All student fields are required" });
    }

    const query = `INSERT INTO students (name, roll_number, grade) VALUES (?, ?, ?)`;
    
    db.run(query, [name, roll_number, grade], function (err) {
        if (err) {
            if (err.message.includes("UNIQUE constraint failed")) {
                return res.status(400).json({ error: "Roll number must be unique" });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            message: "Student added successfully!", 
            studentId: this.lastID 
        });
    });
});

// 2. READ: Get the list of all students
app.get('/api/students', (req, res) => {
    const query = `SELECT * FROM students`;
    
    db.all(query, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        // Send back the array list of all rows (students) to the frontend
        res.json(rows);
    });
});

// 3. UPDATE: Edit an existing student by using their unique ID
app.put('/api/students/:id', (req, res) => {
    const { name, roll_number, grade } = req.body;
    const studentId = req.params.id; // Extracts the target ID from the URL pathway

    const query = `UPDATE students SET name = ?, roll_number = ?, grade = ? WHERE id = ?`;
    
    db.run(query, [name, roll_number, grade, studentId], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: "Student not found" });
        
        res.json({ message: "Student updated successfully!" });
    });
});

// 4. DELETE: Erase a student record from the database by using their ID
app.delete('/api/students/:id', (req, res) => {
    const studentId = req.params.id;

    const query = `DELETE FROM students WHERE id = ?`;
    
    db.run(query, [studentId], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: "Student not found" });

        res.json({ message: "Student deleted successfully from database!" });
    });
});


// =================================================================
// 6. ACTIVATING THE WEB SERVER
// =================================================================

// Run our server application so it listens for commands on Port 5000
app.listen(PORT, () => {
    console.log(`🚀 Server is running locally on http://localhost:${PORT}`);
});
