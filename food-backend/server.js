const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MySQL connection
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'piyusha@123#',
  database: 'food_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
db.getConnection((err, connection) => {
  if (err) {
    console.error('MySQL Pool Connection Failed:', err);
    process.exit(1);
  }
  console.log('MySQL Pool Ready');
  connection.release();
});





// Multer storage
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// 🔥 THIS IS THE CODE YOU ASKED ABOUT
// Add food
app.post('/api/foods', upload.single('image'), (req, res) => {
  try {
    const { name, desc, type } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const image = req.file.filename;

    const sql = `
      INSERT INTO foods (name, description, image, type)
      VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, desc, image, type], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      res.json({ message: 'Food added successfully' });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});



// Get all foods
app.get('/api/foods', (req, res) => {
  db.query('SELECT * FROM foods', (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

app.delete('/api/foods/:id', (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM foods WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send({ message: 'Food deleted successfully' });
  });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
