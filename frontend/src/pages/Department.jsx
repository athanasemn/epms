import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Department() {

  const [departmentCode, setDepartmentCode] = useState("");
  const [departmentName, setDepartmentName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await api.post(
        "/departments",
        {
          departmentCode,
          departmentName
        }
      );

      alert(response.data.message);

      setDepartmentCode("");
      setDepartmentName("");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to save department"
      );

    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold mb-6">
          Department Form
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Department Code"
            value={departmentCode}
            onChange={(e) =>
              setDepartmentCode(
                e.target.value
              )
            }
            className="border p-2 w-full rounded"
            required
          />

          <input
            type="text"
            placeholder="Department Name"
            value={departmentName}
            onChange={(e) =>
              setDepartmentName(
                e.target.value
              )
            }
            className="border p-2 w-full rounded"
            required
          />

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save Department
          </button>

        </form>

      </div>
    </>
  );
}

export default Department;