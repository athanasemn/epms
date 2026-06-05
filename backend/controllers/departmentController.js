const db = require("../config/db");

const createDepartment = (req, res) => {
  const {
    departmentCode,
    departmentName
  } = req.body;

  const sql = `
    INSERT INTO department
    (
      DepartmentCode,
      DepartmentName
    )
    VALUES (?, ?)
  `;

  db.query(
    sql,
    [
      departmentCode,
      departmentName
    ],
    (err, result) => {

      if (err) {
        console.log(err);

        return res.status(500).json({
          message: err.sqlMessage
        });
      }

      res.json({
        message: "Department added successfully"
      });

    }
  );
};

module.exports = {
  createDepartment
};