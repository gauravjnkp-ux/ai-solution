const pool = require('../config/db');

// POST /api/inquiries — submit a new inquiry
const submitInquiry = async (req, res) => {
  const { firstName, lastName, email, phone, companyName, country, jobTitle, jobDetails } = req.body;

  // Basic validation
  if (!firstName || !lastName || !email || !companyName || !country || !jobTitle || !jobDetails) {
    return res.status(400).json({ message: 'All required fields must be filled.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO inquiries (first_name, last_name, email, phone, company_name, country, job_title, job_details)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [firstName, lastName, email, phone || null, companyName, country, jobTitle, jobDetails]
    );
    return res.status(201).json({ message: 'Inquiry submitted successfully.', inquiry: result.rows[0] });
  } catch (err) {
    console.error('Error submitting inquiry:', err);
    return res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};

// GET /api/inquiries — get all inquiries (admin only)
const getAllInquiries = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM inquiries ORDER BY created_at DESC'
    );
    return res.status(200).json({ inquiries: result.rows });
  } catch (err) {
    console.error('Error fetching inquiries:', err);
    return res.status(500).json({ message: 'Server error.' });
  }
};

// GET /api/inquiries/stats — dashboard stats (admin only)
const getStats = async (req, res) => {
  try {
    const total = await pool.query('SELECT COUNT(*) FROM inquiries');
    const newCount = await pool.query("SELECT COUNT(*) FROM inquiries WHERE status = 'new'");
    const countries = await pool.query('SELECT COUNT(DISTINCT country) FROM inquiries');

    return res.status(200).json({
      total: parseInt(total.rows[0].count),
      new: parseInt(newCount.rows[0].count),
      countries: parseInt(countries.rows[0].count),
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    return res.status(500).json({ message: 'Server error.' });
  }
};

// PATCH /api/inquiries/:id/status — mark as read (admin only)
const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['new', 'read', 'resolved'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status value.' });
  }
  try {
    await pool.query('UPDATE inquiries SET status = $1 WHERE id = $2', [status, id]);
    return res.status(200).json({ message: 'Status updated.' });
  } catch (err) {
    console.error('Error updating status:', err);
    return res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { submitInquiry, getAllInquiries, getStats, updateStatus };
