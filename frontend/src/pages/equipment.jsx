import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaEdit, FaTrash, FaArrowLeft } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";

export default function Equipment() {
  const [equipments, setEquipments] = useState([]);
  const [form, setForm] = useState({
    NAME: "",
    MODEL: "",
    PURCHASEDATE: "",
    WARRANTYDATE: "",
    CONDITION: "",
    OFFICEID: "",
    SUP_ID: "",
  });
  const [editingId, setEditingId] = useState(null);
  const API_URL = "http://localhost:3000/equipments";
  const navigate = useNavigate();

  const fetchEquipments = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) {
        const formatted = data.equipments.map((eq) => ({
          ...eq,
          PURCHASEDATE: eq.PURCHASEDATE
            ? new Date(eq.PURCHASEDATE).toISOString().slice(0, 10)
            : "",
          WARRANTYDATE: eq.WARRANTYDATE
            ? new Date(eq.WARRANTYDATE).toISOString().slice(0, 10)
            : "",
        }));
        setEquipments(formatted);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEquipments();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        fetchEquipments();
        setForm({
          NAME: "",
          MODEL: "",
          PURCHASEDATE: "",
          WARRANTYDATE: "",
          CONDITION: "",
          OFFICEID: "",
          SUP_ID: "",
        });
        setEditingId(null);
      } else {
        alert(data.message || "Error");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this equipment?"))
      return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) fetchEquipments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (eq) => {
    setForm({
      NAME: eq.NAME,
      MODEL: eq.MODEL,
      PURCHASEDATE: eq.PURCHASEDATE,
      WARRANTYDATE: eq.WARRANTYDATE,
      CONDITION: eq.CONDITION,
      OFFICEID: eq.OFFICEID,
      SUP_ID: eq.SUP_ID,
    });
    setEditingId(eq.EQU_ID);
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header & Back Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-indigo-800 tracking-tight">
            Equipment Management
          </h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-semibold px-4 py-2 rounded-lg transition"
          >
            <FaArrowLeft />
            Back to Dashboard
          </button>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Add Equipment Form */}
          <div className="lg:w-1/3 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 sticky top-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-indigo-700">
              {editingId ? "Update Equipment" : "Add New Equipment"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: "NAME", label: "Name" },
                { name: "MODEL", label: "Model" },
                { name: "PURCHASEDATE", label: "Purchase Date", type: "date" },
                { name: "WARRANTYDATE", label: "Warranty Date", type: "date" },
                { name: "CONDITION", label: "Condition" },
                { name: "OFFICEID", label: "Office ID" },
                { name: "SUP_ID", label: "Supplier ID" },
              ].map(({ name, label, type }) => (
                <div key={name} className="relative">
                  <input
                    type={type || "text"}
                    name={name}
                    placeholder=" "
                    value={form[name]}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 text-gray-900 bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 peer"
                    required
                  />
                  <label
                    htmlFor={name}
                    className="absolute text-gray-500 duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-focus:text-indigo-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 pointer-events-none"
                  >
                    {label}
                  </label>
                </div>
              ))}
              <button
                type="submit"
                className="mt-6 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all w-full transform hover:scale-105"
              >
                {editingId ? (
                  <>
                    <FaEdit /> Update Equipment
                  </>
                ) : (
                  <>
                    <FaPlus /> Add Equipment
                  </>
                )}
              </button>
            </form>
            <div className="mt-8 p-4 bg-indigo-50 rounded-lg text-sm text-indigo-700">
              <div className="flex items-center gap-2">
                <HiOutlineLightBulb className="text-lg" />
                <span className="font-bold">Tip:</span>
              </div>
              <p className="mt-2">
                Use the form to add new equipment or select an existing item
                from the list to update its details.
              </p>
            </div>
          </div>

          {/* Equipment Cards */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {equipments.map((eq) => (
              <div
                key={eq.EQU_ID}
                className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100 relative"
              >
                <h2 className="font-extrabold text-2xl text-indigo-800 mb-2">
                  {eq.NAME}
                </h2>
                <div className="text-sm space-y-1 text-gray-600">
                  <p>
                    <span className="font-semibold">Model:</span> {eq.MODEL}
                  </p>
                  <p>
                    <span className="font-semibold">Purchase Date:</span>{" "}
                    {eq.PURCHASEDATE}
                  </p>
                  <p>
                    <span className="font-semibold">Warranty Date:</span>{" "}
                    {eq.WARRANTYDATE}
                  </p>
                  <p>
                    <span className="font-semibold">Condition:</span>{" "}
                    {eq.CONDITION}
                  </p>
                  <p>
                    <span className="font-semibold">Office ID:</span>{" "}
                    {eq.OFFICEID}
                  </p>
                  <p>
                    <span className="font-semibold">Supplier ID:</span>{" "}
                    {eq.SUP_ID}
                  </p>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => handleEdit(eq)}
                    className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(eq.EQU_ID)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-xl shadow-md transition-all transform hover:scale-105"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
