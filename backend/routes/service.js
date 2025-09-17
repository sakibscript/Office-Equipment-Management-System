const express = require("express");
const { getConnection } = require("../config/db");
const oracledb = require("oracledb");

const router = express.Router();

// ✅ Add Servicing Record
router.post("/", async (req, res) => {
  const { EQU_ID, MaintenanceDate, Cost, DeviceCondition } = req.body;

  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `INSERT INTO Servicing (SER_ID, EQU_ID, MaintenanceDate, Cost, DeviceCondition)
   VALUES (SERVICING_SEQ.NEXTVAL, :EQU_ID, TO_DATE(:MaintenanceDate, 'YYYY-MM-DD'), :Cost, :DeviceCondition)`,
      { EQU_ID, MaintenanceDate, Cost, DeviceCondition },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Servicing record added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ Get All Servicing Records
router.get("/", async (req, res) => {
  let connection;
  try {
    connection = await getConnection();

    const result = await connection.execute(
      `SELECT SER_ID, EQU_ID, TO_CHAR(MaintenanceDate, 'YYYY-MM-DD') AS MaintenanceDate,
              Cost, DeviceCondition
       FROM Servicing`,
      {}, // no bind params
      { outFormat: oracledb.OUT_FORMAT_OBJECT } // use the constant
    );

    res.json({ success: true, servicings: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});
// ✅ Update Servicing by ID
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { EQU_ID, MaintenanceDate, Cost, DeviceCondition } = req.body;

  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `UPDATE Servicing
       SET EQU_ID = :EQU_ID,
           MaintenanceDate = TO_DATE(:MaintenanceDate, 'YYYY-MM-DD'),
           Cost = :Cost,
           DeviceCondition = :DeviceCondition
       WHERE SER_ID = :id`,
      { EQU_ID, MaintenanceDate, Cost, DeviceCondition, id },
      { autoCommit: true }
    );

    res.json({
      success: true,
      message: "Servicing record updated successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ Delete Servicing by ID
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `DELETE FROM Servicing WHERE SER_ID = :id`,
      { id },
      { autoCommit: true }
    );

    res.json({
      success: true,
      message: "Servicing record deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

module.exports = router;
