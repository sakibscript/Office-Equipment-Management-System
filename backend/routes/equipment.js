// const express = require("express");
// const { getConnection } = require("../config/db");
// const oracledb = require("oracledb");

// const router = express.Router();

// // ✅ Add Equipment
// router.post("/", async (req, res) => {
//   const {
//     Name,
//     Model,
//     PurchaseDate,
//     WarrantyDate,
//     Condition,
//     OfficeID,
//     SUP_ID,
//   } = req.body;

//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `INSERT INTO Equipment
//        (EQU_ID, Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID)
//        VALUES (EQUIPMENT_SEQ.NEXTVAL, :Name, :Model, TO_DATE(:PurchaseDate,'YYYY-MM-DD'),
//                TO_DATE(:WarrantyDate,'YYYY-MM-DD'), :Condition, :OfficeID, :SUP_ID)`,
//       { Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment added successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Get All Equipment
// router.get("/", async (req, res) => {
//   let connection;
//   try {
//     connection = await getConnection();

//     const result = await connection.execute(
//       `SELECT EQU_ID, Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID
//        FROM Equipment`,
//       [],
//       { outFormat: oracledb.OUT_FORMAT_OBJECT } // important!
//     );

//     // Convert DATE fields to YYYY-MM-DD strings
//     const equipments = result.rows.map((eq) => ({
//       ...eq,
//       PURCHASEDATE: eq.PURCHASEDATE
//         ? eq.PURCHASEDATE.toISOString().slice(0, 10)
//         : "",
//       WARRANTYDATE: eq.WARRANTYDATE
//         ? eq.WARRANTYDATE.toISOString().slice(0, 10)
//         : "",
//     }));

//     res.json({ success: true, equipments });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Update Equipment by ID
// router.put("/:id", async (req, res) => {
//   const { id } = req.params;
//   const {
//     Name,
//     Model,
//     PurchaseDate,
//     WarrantyDate,
//     Condition,
//     OfficeID,
//     SUP_ID,
//   } = req.body;

//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `UPDATE Equipment
//        SET Name = :Name, Model = :Model,
//            PurchaseDate = TO_DATE(:PurchaseDate,'YYYY-MM-DD'),
//            WarrantyDate = TO_DATE(:WarrantyDate,'YYYY-MM-DD'),
//            Condition = :Condition, OfficeID = :OfficeID, SUP_ID = :SUP_ID
//        WHERE EQU_ID = :id`,
//       {
//         Name,
//         Model,
//         PurchaseDate,
//         WarrantyDate,
//         Condition,
//         OfficeID,
//         SUP_ID,
//         id,
//       },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment updated successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Delete Equipment by ID
// router.delete("/:id", async (req, res) => {
//   const { id } = req.params;
//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `DELETE FROM Equipment WHERE EQU_ID = :id`,
//       { id },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // module.exports = router;
// const express = require("express");
// const { getConnection } = require("../config/db");
// const oracledb = require("oracledb");

// const router = express.Router();

// // ✅ Add Equipment
// router.post("/", async (req, res) => {
//   const {
//     Name,
//     Model,
//     PurchaseDate,
//     WarrantyDate,
//     Condition,
//     OfficeID,
//     SUP_ID,
//   } = req.body;

//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `INSERT INTO Equipment
//        (EQU_ID, Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID)
//        VALUES (EQUIPMENT_SEQ.NEXTVAL, :Name, :Model, TO_DATE(:PurchaseDate,'YYYY-MM-DD'),
//                TO_DATE(:WarrantyDate,'YYYY-MM-DD'), :Condition, :OfficeID, :SUP_ID)`,
//       { Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment added successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Get All Equipment
// router.get("/", async (req, res) => {
//   let connection;
//   try {
//     connection = await getConnection();

//     const result = await connection.execute(
//       `SELECT EQU_ID, Name, Model, PurchaseDate, WarrantyDate, Condition, OfficeID, SUP_ID
//        FROM Equipment`,
//       [],
//       { outFormat: oracledb.OUT_FORMAT_OBJECT } // important!
//     );

//     // Convert DATE fields to YYYY-MM-DD strings
//     const equipments = result.rows.map((eq) => ({
//       ...eq,
//       PURCHASEDATE: eq.PURCHASEDATE
//         ? eq.PURCHASEDATE.toISOString().slice(0, 10)
//         : "",
//       WARRANTYDATE: eq.WARRANTYDATE
//         ? eq.WARRANTYDATE.toISOString().slice(0, 10)
//         : "",
//     }));

//     res.json({ success: true, equipments });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Update Equipment by ID
// router.put("/:id", async (req, res) => {
//   const { id } = req.params;
//   const {
//     Name,
//     Model,
//     PurchaseDate,
//     WarrantyDate,
//     Condition,
//     OfficeID,
//     SUP_ID,
//   } = req.body;

//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `UPDATE Equipment
//        SET Name = :Name, Model = :Model,
//            PurchaseDate = TO_DATE(:PurchaseDate,'YYYY-MM-DD'),
//            WarrantyDate = TO_DATE(:WarrantyDate,'YYYY-MM-DD'),
//            Condition = :Condition, OfficeID = :OfficeID, SUP_ID = :SUP_ID
//        WHERE EQU_ID = :id`,
//       {
//         Name,
//         Model,
//         PurchaseDate,
//         WarrantyDate,
//         Condition,
//         OfficeID,
//         SUP_ID,
//         id,
//       },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment updated successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// // ✅ Delete Equipment by ID
// router.delete("/:id", async (req, res) => {
//   const { id } = req.params;
//   let connection;
//   try {
//     connection = await getConnection();

//     await connection.execute(
//       `DELETE FROM Equipment WHERE EQU_ID = :id`,
//       { id },
//       { autoCommit: true }
//     );

//     res.json({ success: true, message: "Equipment deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   } finally {
//     if (connection) await connection.close();
//   }
// });

// module.exports = router;
const express = require("express");
const { getConnection } = require("../config/db");
const oracledb = require("oracledb");

const router = express.Router();

// ✅ Add Equipment
router.post("/", async (req, res) => {
  const {
    NAME,
    MODEL,
    PURCHASEDATE,
    WARRANTYDATE,
    CONDITION,
    OFFICEID,
    SUP_ID,
  } = req.body;

  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `INSERT INTO Equipment
       (EQU_ID, NAME, MODEL, PURCHASEDATE, WARRANTYDATE, "CONDITION", OFFICEID, SUP_ID)
       VALUES (EQUIPMENT_SEQ.NEXTVAL, :NAME, :MODEL, TO_DATE(:PURCHASEDATE,'YYYY-MM-DD'),
               TO_DATE(:WARRANTYDATE,'YYYY-MM-DD'), :CONDITION, :OFFICEID, :SUP_ID)`,
      { NAME, MODEL, PURCHASEDATE, WARRANTYDATE, CONDITION, OFFICEID, SUP_ID },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Equipment added successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ Get All Equipment
router.get("/", async (req, res) => {
  let connection;
  try {
    connection = await getConnection();

    const result = await connection.execute(
      `SELECT EQU_ID, NAME, MODEL, PURCHASEDATE, WARRANTYDATE, "CONDITION", OFFICEID, SUP_ID
       FROM Equipment`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    const equipments = result.rows.map((eq) => ({
      ...eq,
      PURCHASEDATE: eq.PURCHASEDATE
        ? eq.PURCHASEDATE.toISOString().slice(0, 10)
        : "",
      WARRANTYDATE: eq.WARRANTYDATE
        ? eq.WARRANTYDATE.toISOString().slice(0, 10)
        : "",
    }));

    res.json({ success: true, equipments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ Update Equipment by ID
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const {
    NAME,
    MODEL,
    PURCHASEDATE,
    WARRANTYDATE,
    CONDITION,
    OFFICEID,
    SUP_ID,
  } = req.body;

  let connection;
  try {
    connection = await getConnection();

    const result = await connection.execute(
      `UPDATE Equipment
       SET "NAME" = :NAME,
           "MODEL" = :MODEL,
           "PURCHASEDATE" = TO_DATE(:PURCHASEDATE, 'YYYY-MM-DD'),
           "WARRANTYDATE" = TO_DATE(:WARRANTYDATE, 'YYYY-MM-DD'),
           "CONDITION" = :CONDITION,
           "OFFICEID" = :OFFICEID,
           "SUP_ID" = :SUP_ID
       WHERE "EQU_ID" = :id`,
      {
        NAME,
        MODEL,
        PURCHASEDATE,
        WARRANTYDATE,
        CONDITION,
        OFFICEID,
        SUP_ID,
        id,
      },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Equipment not found" });
    }

    res.json({ success: true, message: "Equipment updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

// ✅ Delete Equipment by ID
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  let connection;
  try {
    connection = await getConnection();

    await connection.execute(
      `DELETE FROM Equipment WHERE EQU_ID = :id`,
      { id },
      { autoCommit: true }
    );

    res.json({ success: true, message: "Equipment deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  } finally {
    if (connection) await connection.close();
  }
});

module.exports = router;
