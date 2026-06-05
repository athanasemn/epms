import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Salary() {
  const [employeeNumber, setEmployeeNumber] = useState("");
  const [grossSalary, setGrossSalary] = useState("");
  const [totalDeduction, setTotalDeduction] = useState("");
  const [month, setMonth] = useState("");

  const [salaries, setSalaries] = useState([]);

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await api.get("/salaries");
      setSalaries(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/salaries/${editingId}`, {
          grossSalary,
          totalDeduction,
          month,
        });

        alert("Salary updated");
      } else {
        await api.post("/salaries", {
          employeeNumber,
          grossSalary,
          totalDeduction,
          month,
        });

        alert("Salary created");
      }

      clearForm();
      fetchSalaries();
    } catch (error) {
      console.log(error);
      alert("Operation failed");
    }
  };

  const handleEdit = (salary) => {
    setEditingId(salary.SalaryID);

    setEmployeeNumber(salary.EmployeeNumber);
    setGrossSalary(salary.GrossSalary);
    setTotalDeduction(salary.TotalDeduction);
    setMonth(salary.Month);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/salaries/${id}`);

      alert("Salary deleted");

      fetchSalaries();
    } catch (error) {
      console.log(error);
    }
  };

  const clearForm = () => {
    setEditingId(null);

    setEmployeeNumber("");
    setGrossSalary("");
    setTotalDeduction("");
    setMonth("");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-4">
          Salary Management
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded shadow"
        >

          <input
            type="number"
            placeholder="Employee Number"
            value={employeeNumber}
            onChange={(e) =>
              setEmployeeNumber(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="number"
            placeholder="Gross Salary"
            value={grossSalary}
            onChange={(e) =>
              setGrossSalary(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="number"
            placeholder="Total Deduction"
            value={totalDeduction}
            onChange={(e) =>
              setTotalDeduction(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Month"
            value={month}
            onChange={(e) =>
              setMonth(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded"
          >
            {editingId ? "Update Salary" : "Save Salary"}
          </button>

        </form>

        <div className="mt-8 overflow-x-auto">

          <table className="w-full border">

            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">ID</th>
                <th className="border p-2">Employee</th>
                <th className="border p-2">Gross</th>
                <th className="border p-2">Deduction</th>
                <th className="border p-2">Net</th>
                <th className="border p-2">Month</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {salaries.map((salary) => (
                <tr key={salary.SalaryID}>
                  <td className="border p-2">
                    {salary.SalaryID}
                  </td>

                  <td className="border p-2">
                    {salary.EmployeeNumber}
                  </td>

                  <td className="border p-2">
                    {salary.GrossSalary}
                  </td>

                  <td className="border p-2">
                    {salary.TotalDeduction}
                  </td>

                  <td className="border p-2">
                    {salary.NetSalary}
                  </td>

                  <td className="border p-2">
                    {salary.Month}
                  </td>

                  <td className="border p-2 space-x-2">

                    <button
                      onClick={() =>
                        handleEdit(salary)
                      }
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          salary.SalaryID
                        )
                      }
                      className="bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default Salary;