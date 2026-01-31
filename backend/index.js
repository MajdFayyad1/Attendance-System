import express from 'express';
import cors from 'cors';
import mysql from 'mysql';
import multer from 'multer';
import path from 'path';
import session from 'express-session';
import { fileURLToPath } from "url";
import { count } from 'console';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use(session({ secret: "secret-key", resave: false, saveUninitialized: false, cookie: { httpOnly: true, maxAge: 3600000 } }));


// Multer config to store file as Name_ID.jpg
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "..", "uploads")),
  filename: (req, file, cb) => {
    try {
      const studentName = req.body.name?.replace(/\s+/g, "_") || "unknown";
      const studentID = req.body.id || "noid";
      const ext = path.extname(file.originalname) || ".jpg";
      cb(null, `${studentName}_${studentID}${ext}`);
    } catch (err) {
      cb(err, null);
    }
  }
});

const upload = multer({ storage });


app.use(session({
  secret: "secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60
  }
}));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",        
    password: "",          
    database: "attendance_system"  
});

db.connect(err => {
    if (err) console.log("Error in database connection", err);
    else console.log("Connected to database!");
});

app.post('/login1', (req, res) => {
  const { username, password } = req.body;
  const sql = `SELECT ID, Name, password FROM student WHERE Name = ? AND password = ?`;
  db.query(sql, [username, password], (err, result) => {
    if (err) return res.json({ success: false, message: "DB error" });
    if (result.length > 0) {
      // 🔹 SAVE LOGGED-IN USER IN SESSION
      req.session.user = {
        id: result[0].ID,
        name: result[0].Name,
        password : result[0],password,
        role: "student"
      };
      console.log("SESSION AFTER LOGIN:", req.session); // should now show user
      return res.json({ success: true });
    } else {
      return res.json({ success: false, message: "Invalid username or password" });
    }
  });
});

app.post('/login2', (req, res) => {
  const { username, password } = req.body;
  const sql = `SELECT ID, Name, password FROM instructor WHERE Name = ? AND password = ?`;
  db.query(sql, [username, password], (err, result) => {
    if (err) return res.json({ success: false, message: "DB error" });
    if (result.length > 0) {
      // 🔹 SAVE LOGGED-IN USER IN SESSION
      req.session.user = {
        id: result[0].ID,
        name: result[0].Name,
        password : result[0].password,
        role: "instructor"
      };
      console.log("SESSION AFTER LOGIN:", req.session); // should now show user
      return res.json({ success: true });
    } else {
      return res.json({ success: false, message: "Invalid username or password" });
    }
  });
});

app.get("/me", (req, res) => {
  console.log("SESSION:", req.session); // check what session contains
  if (!req.session.user) {
    return res.status(401).json({ message: "Not logged in" });
  }
  res.json(req.session.user); // must be {id, name, role}
});

app.post('/login3', (req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    const sql = `SELECT Name,password FROM staff WHERE Name = ? AND password = ?`;
    db.query(sql,[username,password],(err,result)=>{
        if(err)
            return res.json({success : false,message : 'Error in connection!'});
        else if(result.length>0)
            return res.json({success : true});
        else 
            return res.json({success : false,message : 'Invalid username or password!'});
    });
});

app.get('/display1',(req,res)=>{
    const sql = `SELECT ID,Name,password,RoleID,image FROM student`;
    db.query(sql,(err,result)=>{
        if(err)
            return res.json({success : false,message : "Database error!"});
        else
            return res.json({success : true,data : result});
    });
});

app.get('/display2',(req,res)=>{
    const sql = `SELECT ID,Name,password,RoleID FROM instructor`;
    db.query(sql,(err,result)=>{
        if(err)
            return res.json({success : false,message : "Database error!"});
        else
            return res.json({success : true,data : result});
    });
});

app.get('/display3',(req,res)=>{
  const sql =  `SELECT CourseID,CourseName FROM course`;
  db.query(sql,(err,result)=>{
    if(err) return res.json({success : false});
    else 
      return res.json({success : true, data : result});
  });
});

app.post("/addST", upload.single("image"), (req, res) => {
  try {
    const { id, name, password, roleID } = req.body;
    if (!req.file) return res.status(400).send("Image is required");
    const imagePath = path.join("uploads", req.file.filename);
    const sql = "INSERT INTO student (ID, Name, password, RoleID, image) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [id, name, password, roleID, imagePath], (err) => {
      if (err) return res.status(500).send(err);
      res.send("Student added successfully!");
    });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post('/addINS',(req,res)=>{
    const ID = req.body.ID;
    const Name =req.body.Name;
    const Password = req.body.Password;
    const Role = req.body.Role;
    const sql = `INSERT INTO instructor (ID, Name, Password, RoleID) VALUES (?, ?, ?, ?)`;
    db.query(sql, [ID,Name,Password,Role], (err) => {
        if(err) return res.send(err);
        res.send('Instructor added successfully!');
    });
});

app.post('/addCourse',(req,res)=>{
  const id = req.body.ID;
  const name = req.body.Name;
  const Iid = req.body.INS_ID
  const sql = "INSERT INTO course (CourseID,CourseName,instructorID) VALUES (?, ?, ?)";
  db.query(sql,[id,name,Iid],(err) =>{
    if(err) return res.send(err);
    res.send('Course added successfully');
  });
});

app.delete('/delete/:id', (req, res) => {
  const id = req.params.id;
  const delSql = "DELETE FROM student WHERE ID = ?";
  db.query(delSql, [id], (err, result) => {
    if (err) return res.send(err);
    if (result.affectedRows === 0) {
      return res.send("student not found");
    }
    res.send("Student deleted successfully");
  });
}); 

app.delete('/delete1/:id', (req, res) => {
  const id = req.params.id;
  const delSql = "DELETE FROM instructor WHERE ID = ?";
  db.query(delSql, [id], (err, result) => {
    if (err) return res.send(err);
    if (result.affectedRows === 0) {
      return res.send("Instructor not found");
    }
    res.send("Instructor deleted successfully");
  });
});

app.delete("/deleteCourse/:id", (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM course WHERE CourseID = ?';
    db.query(sql,[id],(err,result)=>{
      if(err) return res.send(err);
      if(result.affectedRows === 0){
        return res.send("Course not found");
      }
      return res.send('Course deleted successfully');
    });  
});

app.post("/register-course", (req, res) => {
  const { studentID, courseID } = req.body;
  const sql = `INSERT INTO student_courses (StudentID, CourseID)VALUES (?, ?)`;
  db.query(sql, [studentID, courseID], (err) => {
    if (err) return res.status(400).send("Already registered");
    res.send("Course registered");
  });
});

app.delete("/drop-course/:studentID/:courseID", (req, res) => {
  const { studentID, courseID } = req.params;
  const sql = `DELETE FROM student_courses WHERE StudentID = ? AND CourseID = ?`;
  db.query(sql, [studentID, courseID], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.affectedRows === 0) {
      return res.status(404).send("Course not found");
    }
    res.send("Course dropped successfully");
  });
});

app.get("/student-courses/:studentID", (req, res) => {
  const { studentID } = req.params;
  const sql = `SELECT c.CourseID, c.CourseName FROM course c JOIN student_courses sc ON c.CourseID = sc.CourseID WHERE sc.StudentID = ?`;
  db.query(sql, [studentID], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get("/courses", (req, res) => {
  db.query("SELECT CourseID,CourseName FROM course", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({data : result});
  });
});

app.get("/instructor-courses/:instructorID", (req, res) => {
  const { instructorID } = req.params;
  const sql = `SELECT CourseID, CourseName FROM course WHERE InstructorID = ?`;
  db.query(sql, [instructorID], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.get("/my-courses/:studentID", (req, res) => {
  const sql = `
    SELECT c.id, c.name, c.start_time, c.end_time
    FROM course c
    JOIN student_courses sc ON c.id = sc.CourseID
    WHERE sc.StudentID = ?`;
  db.query(sql, [req.params.studentID], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.post("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send("Logout failed");
    res.send("Logged out successfully");
  });
});

app.get("/course/:courseId/students", (req, res) => {
  const { courseId } = req.params;

  const sql = `SELECT s.ID, s.Name FROM student s JOIN student_courses sc ON s.ID = sc.StudentID WHERE sc.CourseID = ?`;
  db.query(sql, [courseId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(5000 , () =>{
  console.log("Connected to backend!");
});