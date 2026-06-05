const db = require("../config/db");

const createEmployee = (req, res) => {

  const {
    employeeNumber,
    firstName,
    lastName,
    position,
    address,
    telephone,
    gender,
    hiredDate,
    departmentCode
  } = req.body;

  const sql = `
  INSERT INTO employee
  (
    EmployeeNumber,
    FirstName,
    LastName,
    Position,
    Address,
    Telephone,
    Gender,
    HiredDate,
    DepartmentCode
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employeeNumber,
      firstName,
      lastName,
      position,
      address,
      telephone,
      gender,
      hiredDate,
      departmentCode
    ],
    (err, result) => {

      if (err) {
  console.log(err);

  return res.status(500).json({
    message: err.sqlMessage,
  });
}
      res.json({
        message: "Employee added successfully"
      });

    }
  );
};

module.exports = {
  createEmployee
};