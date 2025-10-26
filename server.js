const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // this serves index.html and manager.html

// In-memory storage for leave requests
let leaves = [];
let idCounter = 1;

// Route to apply for leave
app.post('/apply', (req, res) => {
  const leave = { id: idCounter++, status: 'Pending', ...req.body };
  leaves.push(leave);
  res.json({ message: 'Leave application submitted successfully!' });
});

// Route to get all leaves (for manager)
app.get('/leaves', (req, res) => {
  res.json(leaves);
});

// Route to update leave status (approve/reject)
app.post('/update', (req, res) => {
  const { id, status } = req.body;
  const leave = leaves.find(l => l.id === id);
  if (leave) {
    leave.status = status;
    res.json({ message: 'Leave status updated successfully!' });
  } else {
    res.status(404).json({ message: 'Leave not found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
