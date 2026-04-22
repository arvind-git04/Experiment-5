import './Experiment.css'

function InfoSection() {
  return (
    <div className="info-section">
      <div className="info-card">
        <h3>🎯 Aim</h3>
        <p>To build a student management system using MVC architecture with Node.js, Express, MongoDB, and EJS templates.</p>
      </div>
      <div className="info-card">
        <h3>📋 Objectives</h3>
        <ol>
          <li>Create MVC directory structure</li>
          <li>Implement RESTful routing</li>
          <li>Add validation middleware</li>
          <li>Build EJS templates</li>
          <li>Implement error handling</li>
        </ol>
      </div>
      <div className="info-card">
        <h3>💻 Requirements</h3>
        <ul>
          <li>Node.js 18+</li>
          <li>MongoDB</li>
          <li>Express.js</li>
          <li>EJS templating</li>
          <li>i5+ CPU, 8GB RAM</li>
        </ul>
      </div>
      <div className="info-card">
        <h3>📖 About</h3>
        <p>Uses the MVC pattern to organize code structure and logic, ensuring clean separation of concerns between data (Model), display (View), and business logic (Controller).</p>
      </div>
    </div>
  )
}

/* ── Code Snippets ───────────────────────────── */

const dirStructure = `student-management/
├── controllers/
│   └── studentController.js   ← business logic
├── models/
│   └── Student.js             ← MongoDB schema
├── routes/
│   └── studentRoutes.js       ← RESTful routes
├── middleware/
│   └── validate.js            ← validation middleware
├── views/
│   ├── layout.ejs             ← base template
│   ├── index.ejs              ← list all students
│   ├── create.ejs             ← add student form
│   ├── edit.ejs               ← edit student form
│   └── error.ejs              ← error page
├── public/
│   └── style.css              ← static assets
├── app.js                     ← Express app setup
└── .env                       ← environment variables`

const modelCode = `// models/Student.js  –  Mongoose Schema (Model layer)
import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters'],
  },
  rollNo: {
    type: String,
    required: [true, 'Roll number is required'],
    unique: true,
    trim: true,
    uppercase: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\\S+@\\S+\\.\\S+$/, 'Please enter a valid email'],
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    enum: {
      values: ['B.Tech CSE', 'B.Tech IT', 'B.Tech ECE', 'BCA', 'MCA'],
      message: '{VALUE} is not a valid course',
    },
  },
  semester: {
    type: Number,
    required: true,
    min: [1, 'Semester must be 1–8'],
    max: [8, 'Semester must be 1–8'],
  },
  cgpa: {
    type: Number,
    min: [0, 'CGPA cannot be negative'],
    max: [10, 'CGPA cannot exceed 10'],
    default: 0,
  },
}, { timestamps: true })

export default mongoose.model('Student', studentSchema)`

const controllerCode = `// controllers/studentController.js  –  Controller layer
import Student from '../models/Student.js'

// GET /students  –  list all
export const getAllStudents = async (req, res, next) => {
  try {
    const { search, course } = req.query
    const filter = {}
    if (search) filter.name = { $regex: search, $options: 'i' }
    if (course) filter.course = course

    const students = await Student.find(filter).sort({ createdAt: -1 })
    res.render('index', { students, search, course })
  } catch (err) {
    next(err)
  }
}

// GET /students/new  –  show create form
export const showCreateForm = (_req, res) => {
  res.render('create', { errors: [], data: {} })
}

// POST /students  –  create new student
export const createStudent = async (req, res, next) => {
  try {
    await Student.create(req.body)
    res.redirect('/students')
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message)
      return res.status(400).render('create', { errors, data: req.body })
    }
    next(err)
  }
}

// GET /students/:id/edit  –  show edit form
export const showEditForm = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id)
    if (!student) return res.status(404).render('error', { message: 'Student not found' })
    res.render('edit', { student, errors: [] })
  } catch (err) {
    next(err)
  }
}

// PUT /students/:id  –  update student
export const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id, req.body,
      { new: true, runValidators: true }
    )
    if (!student) return res.status(404).render('error', { message: 'Student not found' })
    res.redirect('/students')
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message)
      const student = await Student.findById(req.params.id)
      return res.status(400).render('edit', { student, errors })
    }
    next(err)
  }
}

// DELETE /students/:id  –  delete student
export const deleteStudent = async (req, res, next) => {
  try {
    await Student.findByIdAndDelete(req.params.id)
    res.redirect('/students')
  } catch (err) {
    next(err)
  }
}`

const routesCode = `// routes/studentRoutes.js  –  RESTful Routes layer
import express from 'express'
import {
  getAllStudents, showCreateForm, createStudent,
  showEditForm,  updateStudent,  deleteStudent,
} from '../controllers/studentController.js'
import { validateStudent } from '../middleware/validate.js'

const router = express.Router()

// RESTful CRUD routes
router.get('/',            getAllStudents)   // list
router.get('/new',         showCreateForm)  // create form
router.post('/',           validateStudent, createStudent)  // create
router.get('/:id/edit',    showEditForm)    // edit form
router.put('/:id',         validateStudent, updateStudent)  // update
router.delete('/:id',      deleteStudent)   // delete

export default router`

const middlewareCode = `// middleware/validate.js  –  Validation Middleware
import { body, validationResult } from 'express-validator'

export const validateStudent = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2–50 characters'),

  body('rollNo')
    .trim()
    .notEmpty().withMessage('Roll number is required')
    .toUpperCase(),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Enter a valid email address')
    .normalizeEmail(),

  body('course')
    .notEmpty().withMessage('Course is required')
    .isIn(['B.Tech CSE','B.Tech IT','B.Tech ECE','BCA','MCA'])
    .withMessage('Invalid course selected'),

  body('semester')
    .notEmpty().withMessage('Semester is required')
    .isInt({ min: 1, max: 8 }).withMessage('Semester must be 1–8'),

  body('cgpa')
    .optional()
    .isFloat({ min: 0, max: 10 }).withMessage('CGPA must be between 0 and 10'),

  // Pass errors to next middleware
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      req.validationErrors = errors.array().map(e => e.msg)
    }
    next()
  },
]`

const appCode = `// app.js  –  Express App Entry Point
import express    from 'express'
import mongoose   from 'mongoose'
import methodOverride from 'method-override'
import path       from 'path'
import dotenv     from 'dotenv'
import studentRoutes from './routes/studentRoutes.js'

dotenv.config()

const app = express()

// ── Connect to MongoDB ───────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err))

// ── Middleware ───────────────────────────────
app.set('view engine', 'ejs')
app.set('views', path.join(process.cwd(), 'views'))
app.use(express.static(path.join(process.cwd(), 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(methodOverride('_method'))   // allows PUT/DELETE from HTML forms

// ── Routes ───────────────────────────────────
app.get('/', (_req, res) => res.redirect('/students'))
app.use('/students', studentRoutes)

// ── Global Error Handler ─────────────────────
app.use((err, _req, res, _next) => {
  console.error(err.stack)
  res.status(500).render('error', {
    message: err.message || 'Something went wrong'
  })
})

// ── Start Server ─────────────────────────────
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(\`🚀 Server running on http://localhost:\${PORT}\`))
`

const ejsTemplate = `<%- /* views/index.ejs  –  View layer (list all students) */ %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Student Management</title>
  <link rel="stylesheet" href="/style.css" />
</head>
<body>
  <div class="container">
    <h1>📚 Student Management System</h1>

    <%- /* Search & Filter form */ %>
    <form method="GET" action="/students" class="filter-form">
      <input type="text" name="search" placeholder="Search by name..."
             value="<%= search || '' %>" />
      <select name="course">
        <option value="">All Courses</option>
        <% ['B.Tech CSE','B.Tech IT','B.Tech ECE','BCA','MCA'].forEach(c => { %>
          <option value="<%= c %>" <%= course === c ? 'selected' : '' %>><%= c %></option>
        <% }) %>
      </select>
      <button type="submit">Filter</button>
      <a href="/students">Clear</a>
    </form>

    <a href="/students/new" class="btn-add">+ Add Student</a>

    <%- /* Students Table */ %>
    <% if (students.length === 0) { %>
      <p class="empty">No students found.</p>
    <% } else { %>
    <table>
      <thead>
        <tr>
          <th>#</th><th>Name</th><th>Roll No</th>
          <th>Course</th><th>Sem</th><th>CGPA</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <% students.forEach((s, i) => { %>
        <tr>
          <td><%= i + 1 %></td>
          <td><%= s.name %></td>
          <td><%= s.rollNo %></td>
          <td><%= s.course %></td>
          <td><%= s.semester %></td>
          <td><%= s.cgpa %></td>
          <td>
            <a href="/students/<%= s._id %>/edit">Edit</a>
            <form method="POST" action="/students/<%= s._id %>?_method=DELETE"
                  style="display:inline"
                  onsubmit="return confirm('Delete this student?')">
              <button type="submit">Delete</button>
            </form>
          </td>
        </tr>
        <% }) %>
      </tbody>
    </table>
    <% } %>
  </div>
</body>
</html>`

const setupCmds = [
  { cmd: 'npm init -y', desc: 'Initialise Node project' },
  { cmd: 'npm install express mongoose ejs method-override express-validator dotenv', desc: 'Install all dependencies' },
  { cmd: 'echo "MONGO_URI=mongodb://localhost:27017/studentdb\\nPORT=3000" > .env', desc: 'Create .env with MongoDB URI' },
  { cmd: 'mongod --dbpath ./data/db', desc: 'Start MongoDB server (separate terminal)' },
  { cmd: 'node app.js', desc: 'Start Express server on http://localhost:3000' },
]

const apiRoutes = [
  { method: 'GET',    path: '/students',          color: 'blue',   desc: 'List all students (with search & filter)' },
  { method: 'GET',    path: '/students/new',       color: 'blue',   desc: 'Show create student form' },
  { method: 'POST',   path: '/students',           color: 'green',  desc: 'Create new student (with validation)' },
  { method: 'GET',    path: '/students/:id/edit',  color: 'blue',   desc: 'Show edit form for a student' },
  { method: 'PUT',    path: '/students/:id',       color: 'orange', desc: 'Update student record' },
  { method: 'DELETE', path: '/students/:id',       color: 'red',    desc: 'Delete student permanently' },
]

const expectedOutputs = [
  { icon: '🏗️', label: 'Architecture', value: 'MVC Pattern',    color: 'blue'   },
  { icon: '🗄️', label: 'Database',     value: 'MongoDB',        color: 'green'  },
  { icon: '✅', label: 'Validation',   value: 'Middleware',     color: 'orange' },
  { icon: '🌐', label: 'Views',        value: 'EJS Templates',  color: 'purple' },
]

const mvcLayers = [
  { icon: '🌐', layer: 'View (EJS)',       color: 'blue',   items: ['index.ejs — list students', 'create.ejs — add form', 'edit.ejs — edit form', 'error.ejs — error page'] },
  { icon: '⚙️', layer: 'Controller',       color: 'green',  items: ['getAllStudents()', 'createStudent()', 'updateStudent()', 'deleteStudent()'] },
  { icon: '🗄️', layer: 'Model (Mongoose)', color: 'orange', items: ['Student schema', 'Validation rules', 'MongoDB queries', 'timestamps'] },
]

export default function Experiment1() {
  return (
    <div className="experiment">
      <div className="exp-heading">
        <span className="exp-tag">Experiment 5.1</span>
        <h2>Student Management System (MVC)</h2>
      </div>

      <InfoSection />

      {/* Expected Output */}
      <div className="output-block">
        <h3 className="block-title">✅ Expected Output</h3>
        <div className="output-cards">
          {expectedOutputs.map((o, i) => (
            <div key={i} className={`out-card ${o.color}`}>
              <div className="out-icon">{o.icon}</div>
              <div className="out-label">{o.label}</div>
              <div className="out-value">{o.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* MVC Layers */}
      <div className="output-block">
        <h3 className="block-title">🏗️ MVC Architecture Layers</h3>
        <div className="mvc-layers">
          {mvcLayers.map((l, i) => (
            <div key={i} className={`mvc-layer ${l.color}`}>
              <div className="mvc-layer-title">{l.icon} {l.layer}</div>
              <ul className="mvc-layer-items">
                {l.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mvc-flow">
          <span className="mvc-flow-item blue-bg">Browser Request</span>
          <span className="mvc-arrow">→</span>
          <span className="mvc-flow-item green-bg">Route</span>
          <span className="mvc-arrow">→</span>
          <span className="mvc-flow-item orange-bg">Middleware</span>
          <span className="mvc-arrow">→</span>
          <span className="mvc-flow-item green-bg">Controller</span>
          <span className="mvc-arrow">⇅</span>
          <span className="mvc-flow-item orange-bg">Model (DB)</span>
          <span className="mvc-arrow">→</span>
          <span className="mvc-flow-item blue-bg">View (EJS)</span>
        </div>
      </div>

      {/* Directory Structure */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📁 Directory Structure</span>
          <span className="code-badge">MVC Layout</span>
        </div>
        <pre className="code-pre"><code>{dirStructure}</code></pre>
      </div>

      {/* REST API Routes */}
      <div className="output-block">
        <h3 className="block-title">🌐 RESTful Routes</h3>
        <div className="api-list">
          {apiRoutes.map((ep, i) => (
            <div key={i} className="api-row">
              <span className={`api-method ${ep.color}`}>{ep.method}</span>
              <code className="api-path">{ep.path}</code>
              <span className="api-desc">{ep.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Setup Commands */}
      <div className="output-block">
        <h3 className="block-title">🖥️ Setup & Run Commands</h3>
        <div className="cmd-list">
          {setupCmds.map((c, i) => (
            <div key={i} className="cmd-row">
              <span className="cmd-num">{i + 1}</span>
              <div className="cmd-body">
                <code className="cmd-code">{c.cmd}</code>
                <span className="cmd-desc">{c.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 models/Student.js</span>
          <span className="code-badge">Model Layer</span>
        </div>
        <pre className="code-pre"><code>{modelCode}</code></pre>
      </div>

      {/* Controller */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 controllers/studentController.js</span>
          <span className="code-badge">Controller Layer</span>
        </div>
        <pre className="code-pre"><code>{controllerCode}</code></pre>
      </div>

      {/* Routes */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 routes/studentRoutes.js</span>
          <span className="code-badge">Routes Layer</span>
        </div>
        <pre className="code-pre"><code>{routesCode}</code></pre>
      </div>

      {/* Middleware */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 middleware/validate.js</span>
          <span className="code-badge">Validation Middleware</span>
        </div>
        <pre className="code-pre"><code>{middlewareCode}</code></pre>
      </div>

      {/* app.js */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 app.js</span>
          <span className="code-badge">App Entry Point</span>
        </div>
        <pre className="code-pre"><code>{appCode}</code></pre>
      </div>

      {/* EJS View */}
      <div className="code-block-wrap">
        <div className="code-header">
          <span className="code-filename">📄 views/index.ejs</span>
          <span className="code-badge">View Layer (EJS)</span>
        </div>
        <pre className="code-pre"><code>{ejsTemplate}</code></pre>
      </div>
    </div>
  )
}
