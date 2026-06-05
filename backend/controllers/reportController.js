const db = require("../config/db");

const getPayrollReport = (req, res) => {

  const sql = `
    SELECT
      e.FirstName,
      e.LastName,
      e.Position,
      d.DepartmentName,
      s.NetSalary,
      s.Month
    FROM employee e
    INNER JOIN department d
      ON e.DepartmentCode = d.DepartmentCode
    INNER JOIN salary s
      ON e.EmployeeNumber = s.EmployeeNumber
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);

      return res.status(500).json({
        message: err.sqlMessage
      });
    }

    res.json(result);

  });

};

module.exports = {
  getPayrollReport
};