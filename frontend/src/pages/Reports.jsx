import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Reports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {

    try {

      const response =
        await api.get("/reports/payroll");

      setReports(response.data);

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        <h2 className="text-2xl font-bold mb-6">
          Monthly Payroll Report
        </h2>

        <table className="w-full border">

          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">
                First Name
              </th>

              <th className="border p-2">
                Last Name
              </th>

              <th className="border p-2">
                Position
              </th>

              <th className="border p-2">
                Department
              </th>

              <th className="border p-2">
                Net Salary
              </th>

              <th className="border p-2">
                Month
              </th>
            </tr>
          </thead>

          <tbody>

            {reports.map((item, index) => (

              <tr key={index}>

                <td className="border p-2">
                  {item.FirstName}
                </td>

                <td className="border p-2">
                  {item.LastName}
                </td>

                <td className="border p-2">
                  {item.Position}
                </td>

                <td className="border p-2">
                  {item.DepartmentName}
                </td>

                <td className="border p-2">
                  {item.NetSalary}
                </td>

                <td className="border p-2">
                  {item.Month}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Reports;