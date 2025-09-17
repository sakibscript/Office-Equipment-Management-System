import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaTools, FaTrash } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";

export default function Service() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    EQU_ID: "",
    MaintenanceDate: "",
    Cost: "",
    DeviceCondition: "",
  });

  const navigate = useNavigate();

  const fetchServices = async () => {
    try {
      const res = await fetch("http://localhost:3000/services");
      const data = await res.json();
      if (data.success) {
        const formatted = data.servicings.map((s) => ({
          ...s,
          MaintenanceDate: s.MaintenanceDate
            ? new Date(s.MaintenanceDate).toISOString().slice(0, 10)
            : "",
        }));
        setServices(formatted);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        fetchServices();
        setForm({
          EQU_ID: "",
          MaintenanceDate: "",
          Cost: "",
          DeviceCondition: "",
        });
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this service?")) return;
    try {
      const res = await fetch(`http://localhost:3000/services/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) fetchServices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header & Back Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-green-700 tracking-tight">
            Service Management
          </h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-semibold px-4 py-2 rounded-lg transition-all"
          >
            <FaArrowLeft />
            Back to Dashboard
          </button>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Add Service Form */}
          <div className="lg:w-1/3 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 sticky top-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-green-600 flex items-center gap-2">
              <FaTools /> Add New Service
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: "EQU_ID", label: "Equipment ID", type: "text" },
                {
                  name: "MaintenanceDate",
                  label: "Maintenance Date",
                  type: "date",
                },
                { name: "Cost", label: "Cost", type: "number" },
                {
                  name: "DeviceCondition",
                  label: "Device Condition",
                  type: "text",
                },
              ].map(({ name, label, type }) => (
                <div key={name} className="relative">
                  <input
                    type={type}
                    name={name}
                    placeholder=" "
                    value={form[name]}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-green-500 peer"
                    required
                  />
                  <label
                    htmlFor={name}
                    className="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-green-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 pointer-events-none"
                  >
                    {label}
                  </label>
                </div>
              ))}
              <button
                type="submit"
                className="mt-6 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all w-full transform hover:scale-105"
              >
                <FaPlus /> Add Service
              </button>
            </form>
            <div className="mt-8 p-4 bg-green-50 rounded-lg text-sm text-green-700">
              <div className="flex items-center gap-2">
                <HiOutlineLightBulb className="text-lg" />
                <span className="font-bold">Tip:</span>
              </div>
              <p className="mt-2">
                All maintenance costs are recorded in your local currency.
                Please enter only the numerical value.
              </p>
            </div>
          </div>

          {/* Service Table */}
          <div className="lg:w-2/3 overflow-hidden rounded-3xl shadow-2xl">
            <table className="min-w-full bg-white">
              <thead className="bg-green-600 text-white">
                <tr>
                  <th className="py-4 px-6 text-left font-bold text-sm">ID</th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Equipment ID
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Date
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Cost
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Condition
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {services.map((service) => (
                  <tr
                    key={service.SER_ID}
                    className="hover:bg-gray-100 transition-all duration-200"
                  >
                    <td className="py-4 px-6 text-sm">{service.SER_ID}</td>
                    <td className="py-4 px-6 text-sm">{service.EQU_ID}</td>
                    <td className="py-4 px-6 text-sm">
                      {service.MAINTENANCEDATE}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      ${service.COST}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {service.DEVICECONDITION}
                    </td>
                    <td className="py-4 px-6 text-sm">
                      <button
                        onClick={() => handleDelete(service.SER_ID)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition-all transform hover:scale-105"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
