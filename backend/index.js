const express  =  require ('express')
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());
const Database = require('better-sqlite3')
const db =  new Database('./tracker.db');
db.prepare(`
    CREATE TABLE IF NOT EXISTS applications(
    id integer primary key autoincrement,
    company TEXT NOT NULL,
    role Text NOT NULL,
    status TEXT DEFAULT 'APPLIED',
    date_applied TEXT,
    note TEXT


       )

    `).run()

    app.get('/applications',(req , res) => {
        const rows = db.prepare('SELECT * FROM applications ORDER BY id DESC').all()
        res.json(rows)
         })
        

    app.post('/applications', (req,res) => {
       const {company , role , status, date_applied, notes} =  req.body
       const stmt = db.prepare('INSERT INTO applications(company, role, status,date_applied,notes)VALUES(?,?,?,?,?)')
       const result = stmt.run(company,role,status,date_applied,notes)
       res.json({id: result.lastInsertRowid})
        })
      
    app.listen(5000,()=>{
        console.log('backend is running on the http:/localhost:5000')
    })