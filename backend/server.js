
const db = require("./db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// HOME & DATABASE
// ===============================

app.get("/", (req, res) => {
  res.json({
    message: "Smart Fisheries Management System API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend connected successfully",
  });
});

app.get("/api/db-test", (req, res) => {
  db.query("SHOW TABLES", (err, results) => {
    if (err) {
      return res.status(500).json({
        status: "error",
        message: err.message,
      });
    }

    res.json({
      status: "success",
      message: "MySQL database connected!",
      tables: results,
    });
  });
});

// ===============================
// POND MANAGEMENT
// ===============================

// GET all ponds
app.get("/api/ponds", (req, res) => {
  db.query("SELECT * FROM ponds", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD pond
app.post("/api/ponds", (req, res) => {
  const { pond_name, location, area, fish_type } = req.body;

  const sql =
    "INSERT INTO ponds (pond_name, location, area, fish_type) VALUES (?, ?, ?, ?)";

  db.query(sql, [pond_name, location, area, fish_type], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      status: "success",
      message: "Pond added successfully!",
      pondId: result.insertId,
    });
  });
});

// COUNT ponds
app.get("/api/ponds/count", (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM ponds", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ total: results[0].total });
  });
});

// UPDATE pond
app.put("/api/ponds/:id", (req, res) => {
  const { pond_name, location, area, fish_type } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE ponds
    SET pond_name = ?, location = ?, area = ?, fish_type = ?
    WHERE id = ?
  `;

  db.query(sql, [pond_name, location, area, fish_type, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Pond not found" });
    }

    res.json({
      status: "success",
      message: "Pond updated successfully!",
    });
  });
});

// DELETE pond
app.delete("/api/ponds/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM ponds WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Pond not found" });
    }

    res.json({
      status: "success",
      message: "Pond deleted successfully!",
    });
  });
});

// ===============================
// FISH STOCK MANAGEMENT
// ===============================

// GET all fish stocks
app.get("/api/fish-stocks", (req, res) => {
  db.query("SELECT * FROM fish_stocks", (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD fish stock
app.post("/api/fish-stocks", (req, res) => {
  const {
    pond_id,
    fish_name,
    quantity,
    average_weight,
    stocking_date,
  } = req.body;

  const sql = `
    INSERT INTO fish_stocks
    (pond_id, fish_name, quantity, average_weight, stocking_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [pond_id, fish_name, quantity, average_weight, stocking_date],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        status: "success",
        message: "Fish stock added successfully!",
        fishStockId: result.insertId,
      });
    }
  );
});

// UPDATE fish stock
app.put("/api/fish-stocks/:id", (req, res) => {
  const { id } = req.params;

  const {
    pond_id,
    fish_name,
    quantity,
    average_weight,
    stocking_date,
  } = req.body;

  const sql = `
    UPDATE fish_stocks
    SET pond_id = ?, fish_name = ?, quantity = ?,
        average_weight = ?, stocking_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [pond_id, fish_name, quantity, average_weight, stocking_date, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Fish stock not found" });
      }

      res.json({
        status: "success",
        message: "Fish stock updated successfully!",
      });
    }
  );
});

// DELETE fish stock
app.delete("/api/fish-stocks/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM fish_stocks WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Fish stock not found" });
    }

    res.json({
      status: "success",
      message: "Fish stock deleted successfully!",
    });
  });
});

// ===============================
// FEEDING RECORDS MANAGEMENT
// ===============================

// GET all feeding records
app.get("/api/feeding-records", (req, res) => {
  const sql = `
    SELECT feeding_records.*, ponds.pond_name
    FROM feeding_records
    JOIN ponds ON feeding_records.pond_id = ponds.id
    ORDER BY feeding_records.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD feeding record
app.post("/api/feeding-records", (req, res) => {
  const { pond_id, feed_name, quantity, feeding_date } = req.body;

  const sql = `
    INSERT INTO feeding_records
    (pond_id, feed_name, quantity, feeding_date)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [pond_id, feed_name, quantity, feeding_date],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        status: "success",
        message: "Feeding record added successfully!",
        feedingRecordId: result.insertId,
      });
    }
  );
});

// UPDATE feeding record
app.put("/api/feeding-records/:id", (req, res) => {
  const { pond_id, feed_name, quantity, feeding_date } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE feeding_records
    SET pond_id = ?, feed_name = ?, quantity = ?, feeding_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [pond_id, feed_name, quantity, feeding_date, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Feeding record not found" });
      }

      res.json({
        status: "success",
        message: "Feeding record updated successfully!",
      });
    }
  );
});

// DELETE feeding record
app.delete("/api/feeding-records/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM feeding_records WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Feeding record not found" });
      }

      res.json({
        status: "success",
        message: "Feeding record deleted successfully!",
      });
    }
  );
});

// ===============================
// WATER QUALITY MANAGEMENT
// ===============================

// GET all water quality records
app.get("/api/water-quality", (req, res) => {
  const sql = `
    SELECT water_quality.*, ponds.pond_name
    FROM water_quality
    JOIN ponds ON water_quality.pond_id = ponds.id
    ORDER BY water_quality.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD water quality record
app.post("/api/water-quality", (req, res) => {
  const {
    pond_id,
    ph,
    temperature,
    dissolved_oxygen,
    ammonia,
    measurement_date,
  } = req.body;

  const sql = `
    INSERT INTO water_quality
    (pond_id, ph, temperature, dissolved_oxygen, ammonia, measurement_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [pond_id, ph, temperature, dissolved_oxygen, ammonia, measurement_date],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        status: "success",
        message: "Water quality record added successfully!",
        waterQualityId: result.insertId,
      });
    }
  );
});

// UPDATE water quality record
app.put("/api/water-quality/:id", (req, res) => {
  const { id } = req.params;

  const {
    pond_id,
    ph,
    temperature,
    dissolved_oxygen,
    ammonia,
    measurement_date,
  } = req.body;

  const sql = `
    UPDATE water_quality
    SET pond_id = ?, ph = ?, temperature = ?,
        dissolved_oxygen = ?, ammonia = ?, measurement_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [pond_id, ph, temperature, dissolved_oxygen, ammonia, measurement_date, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Water quality record not found" });
      }

      res.json({
        status: "success",
        message: "Water quality updated successfully!",
      });
    }
  );
});

// DELETE water quality record
app.delete("/api/water-quality/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM water_quality WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Water quality record not found" });
      }

      res.json({
        status: "success",
        message: "Water quality record deleted successfully!",
      });
    }
  );
});

// ===============================
// EXPENSES MANAGEMENT
// ===============================

// GET all expenses
app.get("/api/expenses", (req, res) => {
  const sql = `
    SELECT expenses.*, ponds.pond_name
    FROM expenses
    LEFT JOIN ponds ON expenses.pond_id = ponds.id
    ORDER BY expenses.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD expense
app.post("/api/expenses", (req, res) => {
  const {
    pond_id,
    expense_type,
    amount,
    expense_date,
    description,
  } = req.body;

  const sql = `
    INSERT INTO expenses
    (pond_id, expense_type, amount, expense_date, description)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      pond_id || null,
      expense_type,
      amount,
      expense_date,
      description || null,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        status: "success",
        message: "Expense added successfully!",
        expenseId: result.insertId,
      });
    }
  );
});

// UPDATE expense
app.put("/api/expenses/:id", (req, res) => {
  const { id } = req.params;

  const {
    pond_id,
    expense_type,
    amount,
    expense_date,
    description,
  } = req.body;

  const sql = `
    UPDATE expenses
    SET pond_id = ?, expense_type = ?, amount = ?,
        expense_date = ?, description = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      pond_id || null,
      expense_type,
      amount,
      expense_date,
      description || null,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Expense not found" });
      }

      res.json({
        status: "success",
        message: "Expense updated successfully!",
      });
    }
  );
});

// DELETE expense
app.delete("/api/expenses/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM expenses WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({
      status: "success",
      message: "Expense deleted successfully!",
    });
  });
});

// GET total expenses
app.get("/api/expenses/total", (req, res) => {
  const sql = `
    SELECT COALESCE(SUM(amount), 0) AS total
    FROM expenses
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ total: results[0].total });
  });
});

// ===============================
// SALES MANAGEMENT
// ===============================

// GET all sales
app.get("/api/sales", (req, res) => {
  const sql = `
    SELECT
      sales.*,
      ponds.pond_name,
      (sales.quantity * sales.price_per_kg) AS total_amount
    FROM sales
    LEFT JOIN ponds ON sales.pond_id = ponds.id
    ORDER BY sales.sale_date DESC, sales.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ADD sale
app.post("/api/sales", (req, res) => {
  const {
    pond_id,
    fish_name,
    quantity,
    price_per_kg,
    sale_date,
  } = req.body;

  if (
    !fish_name ||
    quantity === undefined ||
    price_per_kg === undefined ||
    !sale_date
  ) {
    return res.status(400).json({
      error: "Fish name, quantity, price per kg and sale date are required",
    });
  }

  const sql = `
    INSERT INTO sales
    (pond_id, fish_name, quantity, price_per_kg, sale_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [pond_id || null, fish_name, quantity, price_per_kg, sale_date],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        status: "success",
        message: "Sale added successfully!",
        saleId: result.insertId,
      });
    }
  );
});

// UPDATE sale
app.put("/api/sales/:id", (req, res) => {
  const { id } = req.params;
  const {
    pond_id,
    fish_name,
    quantity,
    price_per_kg,
    sale_date,
  } = req.body;

  const sql = `
    UPDATE sales
    SET pond_id = ?, fish_name = ?, quantity = ?,
        price_per_kg = ?, sale_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [pond_id || null, fish_name, quantity, price_per_kg, sale_date, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Sale not found" });
      }

      res.json({
        status: "success",
        message: "Sale updated successfully!",
      });
    }
  );
});

// DELETE sale
app.delete("/api/sales/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM sales WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Sale not found" });
    }

    res.json({
      status: "success",
      message: "Sale deleted successfully!",
    });
  });
});

// GET total sales revenue
app.get("/api/sales/total", (req, res) => {
  const sql = `
    SELECT COALESCE(SUM(quantity * price_per_kg), 0) AS total_revenue
    FROM sales
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      total_revenue: results[0].total_revenue,
    });
  });
});

// GET current month's revenue
app.get("/api/sales/monthly-revenue", (req, res) => {
  const sql = `
    SELECT COALESCE(SUM(quantity * price_per_kg), 0) AS monthly_revenue
    FROM sales
    WHERE YEAR(sale_date) = YEAR(CURDATE())
      AND MONTH(sale_date) = MONTH(CURDATE())
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      monthly_revenue: results[0].monthly_revenue,
    });
  });
});

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
