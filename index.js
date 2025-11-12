const express = require('express')
const mysql = require('mysql2');
const app = express()
app.use(express.json());
const port = 3000
//SELECT `id`, `email`, `password` FROM `usuarios` WHERE 1 esta es la base de datos
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'ev01'
});

//pagina de login
app.get('/login', async (req, res) => {
  const { email, password } = req.query
  const [rows] = await pool.promise()
  .query('SELECT id, email, password FROM usuarios WHERE email = ? AND password = ?', [email, password]);  
  if (rows.length > 0) {
    res.send('login exitoso')
  } else {
    res.send('login fallido')
  }
})

//pagina de registro 
app.get('/register',async (req, res) => {
  const { email, password } = req.query
  const [rows] = await pool.promise()
  .query('INSERT INTO usuarios (email, password) VALUES (?, ?)',
     [email, password]);  
  if (rows.affectedRows > 0) {
    res.send('registro exitoso')
  } else {
    res.send('registro fallido')
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
