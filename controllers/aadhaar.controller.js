const db = require('../db');

exports.searchAadhaar = async (req, res) => {
  try {
    const { aadhaar_number, gender, dob, city, state } = req.query;

    
      //  🔐 AADHAAR NUMBER ONLY MODE
    
    if (aadhaar_number !== undefined) {
      const cleanAadhaar = String(aadhaar_number).trim();

      console.log("AADHAAR SEARCH 👉", cleanAadhaar);

      // STRICT validation
      if (!/^\d{12}$/.test(cleanAadhaar)) {
        return res.status(400).json({
          message: 'Invalid Aadhaar number. Must be exactly 12 digits'
        });
      }

      const sql = `
        SELECT 
          u.tid,
          u.first_name,
          u.last_name,
          u.dob,
          u.gender,
          u.aadhaar_number,
          c.city_name,
          s.state_name
        FROM aadhaar_users u
        JOIN city_master c ON u.city_id = c.tid
        JOIN state_master s ON u.state_id = s.tid
        WHERE u.aadhaar_number = ?
        LIMIT 1
      `;

      const [rows] = await db.promise().execute(sql, [cleanAadhaar]);

      console.log("AADHAAR RESULT COUNT 👉", rows.length);

      // ✅ ALWAYS single object OR null
      return res.json(rows[0] || null);
    }

   
      //  🔎 MULTI FILTER MODE
    
    let sql = `
      SELECT 
        u.tid,
        u.first_name,
        u.last_name,
        u.dob,
        u.gender,
        u.aadhaar_number,
        c.city_name,
        s.state_name
      FROM aadhaar_users u
      JOIN city_master c ON u.city_id = c.tid
      JOIN state_master s ON u.state_id = s.tid
      WHERE 1=1
    `;

    const params = [];

    if (gender) {
      sql += ' AND u.gender = ?';
      params.push(gender);
    }

    if (dob) {
      sql += ' AND DATE(u.dob) = ?';
      params.push(dob);
    }

    if (city) {
      sql += ' AND c.city_name = ?';
      params.push(city);
    }

    if (state) {
      sql += ' AND s.state_name = ?';
      params.push(state);
    }

    const [rows] = await db.promise().execute(sql, params);
    res.json(rows);

  } catch (err) {
    console.error('❌ Error:', err);
    res.status(500).json({ message: 'Server Error' });
  }
};