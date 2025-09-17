import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaRegFileAlt } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";

export default function Report() {
  const [reports, setReports] = useState([]);
  const [form, setForm] = useState({
    S_ID: "",
    Description: "",
    ReportDate: "",
  });

  const navigate = useNavigate();
  const API_URL = "http://localhost:3000/reports";

  // Fetch all reports
  const fetchReports = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) {
        setReports(data.reports);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new report
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        fetchReports();
        setForm({ S_ID: "", Description: "", ReportDate: "" });
      } else {
        alert(data.error || "Error adding report");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header & Back Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-teal-700 tracking-tight">
            Reports Management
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
          {/* Add Report Form */}
          <div className="lg:w-1/3 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 sticky top-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-teal-600 flex items-center gap-2">
              <FaRegFileAlt /> Add New Report
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: "S_ID", label: "Staff ID", type: "text" },
                { name: "ReportDate", label: "Report Date", type: "date" },
              ].map(({ name, label, type }) => (
                <div key={name} className="relative">
                  <input
                    type={type}
                    name={name}
                    placeholder=" "
                    value={form[name]}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 peer"
                    required
                  />
                  <label
                    htmlFor={name}
                    className="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-teal-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 pointer-events-none"
                  >
                    {label}
                  </label>
                </div>
              ))}
              <div className="relative">
                <textarea
                  name="Description"
                  placeholder=" "
                  value={form.Description}
                  onChange={handleChange}
                  className="block w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 peer min-h-[100px] resize-none"
                  required
                />
                <label
                  htmlFor="Description"
                  className="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-teal-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 pointer-events-none"
                >
                  Report Description
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all w-full transform hover:scale-105"
              >
                <FaPlus /> Add Report
              </button>
            </form>
            <div className="mt-8 p-4 bg-teal-50 rounded-lg text-sm text-teal-700">
              <div className="flex items-center gap-2">
                <HiOutlineLightBulb className="text-lg" />
                <span className="font-bold">Tip:</span>
              </div>
              <p className="mt-2">
                All reports are automatically logged with the current system's
                ID. You just need to provide the Staff ID and a description.
              </p>
            </div>
          </div>

          {/* Reports Table */}
          <div className="lg:w-2/3 overflow-hidden rounded-3xl shadow-2xl">
            <table className="min-w-full bg-white">
              <thead className="bg-teal-600 text-white">
                <tr>
                  <th className="py-4 px-6 text-left font-bold text-sm">ID</th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Staff ID
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Description
                  </th>
                  <th className="py-4 px-6 text-left font-bold text-sm">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reports.map((rep) => (
                  <tr
                    key={rep.R_ID}
                    className="hover:bg-gray-100 transition-all duration-200"
                  >
                    <td className="py-4 px-6 text-sm">{rep.R_ID}</td>
                    <td className="py-4 px-6 text-sm">{rep.S_ID}</td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {rep.DESCRIPTION}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">
                      {new Date(rep.REPORTDATE).toLocaleDateString()}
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
