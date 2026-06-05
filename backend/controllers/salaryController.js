const db = require("../config/db");
const createSalary = (req, res) => {

  const {
    employeeNumber,
    grossSalary,
    totalDeduction,
    month
  } = req.body;

  const netSalary =
    grossSalary - totalDeduction;

  const sql = `
  INSERT INTO salary
  (
    EmployeeNumber,
    GrossSalary,
    TotalDeduction,
    NetSalary,
    Month
  )
  VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employeeNumber,
      grossSalary,
      totalDeduction,
      netSalary,
      month
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Salary created"
      });

    }
  );
};
const getSalaries = (req, res) => {

  db.query(
    "SELECT * FROM salary",
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};

const updateSalary = (req, res) => {

  const id = req.params.id;

  const {
    grossSalary,
    totalDeduction,
    month
  } = req.body;

  const netSalary =
    grossSalary - totalDeduction;

  const sql = `
  UPDATE salary
  SET
  GrossSalary=?,
  TotalDeduction=?,
  NetSalary=?,
  Month=?
  WHERE SalaryID=?
  `;

  db.query(
    sql,
    [
      grossSalary,
      totalDeduction,
      netSalary,
      month,
      id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Salary updated"
      });

    }
  );

};
const deleteSalary = (req, res) => {

  const id = req.params.id;

  db.query(
    "DELETE FROM salary WHERE SalaryID=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Salary deleted"
      });

    }
  );

};

module.exports = {
  createSalary,
  getSalaries,
  updateSalary,
  deleteSalary
};