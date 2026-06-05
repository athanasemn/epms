import { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Employee() {
  const [employeeNumber, setEmployeeNumber] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [position, setPosition] = useState("");
  const [address, setAddress] = useState("");
  const [telephone, setTelephone] = useState("");
  const [gender, setGender] = useState("");
  const [hiredDate, setHiredDate] = useState("");
  const [departmentCode, setDepartmentCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/employees", {
        employeeNumber,
        firstName,
        lastName,
        position,
        address,
        telephone,
        gender,
        hiredDate,
        departmentCode,
      });

      alert(response.data.message);

      setEmployeeNumber("");
      setFirstName("");
      setLastName("");
      setPosition("");
      setAddress("");
      setTelephone("");
      setGender("");
      setHiredDate("");
      setDepartmentCode("");
    } catch (error) {
      console.log(error);
      alert("Failed to save employee");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded shadow">

        <h2 className="text-2xl font-bold mb-6">
          Employee Form
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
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
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) =>
              setFirstName(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) =>
              setLastName(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Position"
            value={position}
            onChange={(e) =>
              setPosition(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Telephone"
            value={telephone}
            onChange={(e) =>
              setTelephone(e.target.value)
            }
            className="border p-2 rounded"
          />

          <select
            value={gender}
            onChange={(e) =>
              setGender(e.target.value)
            }
            className="border p-2 rounded"
            required
          >
            <option value="">
              Select Gender
            </option>
            <option value="Male">
              Male
            </option>
            <option value="Female">
              Female
            </option>
          </select>

          <input
            type="date"
            value={hiredDate}
            onChange={(e) =>
              setHiredDate(e.target.value)
            }
            className="border p-2 rounded"
            required
          />

          <select
            value={departmentCode}
            onChange={(e) =>
              setDepartmentCode(e.target.value)
            }
            className="border p-2 rounded"
            required
          >
            <option value="">
              Select Department
            </option>
            <option value="CW">
              Carwash
            </option>
            <option value="ST">
              Stock
            </option>
            <option value="MC">
              Mechanic
            </option>
            <option value="ADMS">
              Administration Staff
            </option>
          </select>

          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded"
          >
            Save Employee
          </button>

        </form>

      </div>
    </>
  );
}

export default Employee;