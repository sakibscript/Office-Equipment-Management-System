const express = require("express");
const { getConnection } = require("../config/db");
const router = express.Router();

// ✅ Create Bill
router.post("/", async (req, res) => {
  const { R_ID, PaymentType, Amount, Status } = req.body;

  let connection;
  try {
    connection = await getConnection();
    await connection.execute(
      `INSERT INTO Bill (BILL_ID, R_ID, PaymentType, Amount, Status)
       VALUES (bill_seq.NEXTVAL, :R_ID, :PaymentType, :Amount, :Status)`,
      { R_ID, PaymentType, Amount, Status },
      { autoCommit: true }
    );
    res.json({ success: true, message: "Bill created successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ List Bills
router.get("/", async (req, res) => {
  let connection;
  try {
    connection = await getConnection();
    const result = await connection.execute(
      `SELECT BILL_ID, R_ID, PaymentType, Amount, Status FROM Bill`
    );
    res.json({ success: true, bills: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

module.exports = router;
