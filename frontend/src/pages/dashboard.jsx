import { useNavigate } from "react-router-dom";
import {
  FaTools,
  FaClipboardList,
  FaFileInvoiceDollar,
  FaCogs,
  FaSignOutAlt,
  FaBuilding,
} from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

export default function Dashboard() {
  const navigate = useNavigate();

  // Get system info from localStorage
  const systemName = localStorage.getItem("systemName") || "System";
  const officeID = localStorage.getItem("officeID") || "-";

  const cards = [
    {
      title: "Equipment",
      description: "Manage and track all system equipment.",
      icon: <FaCogs className="text-4xl text-indigo-600" />,
      link: "/equipment",
      bg: "bg-white",
      hover: "hover:bg-indigo-50",
    },
    {
      title: "Servicing",
      description: "Schedule and record service appointments.",
      icon: <FaTools className="text-4xl text-green-600" />,
      link: "/service",
      bg: "bg-white",
      hover: "hover:bg-green-50",
    },
    {
      title: "Reports",
      description: "Generate and view system performance reports.",
      icon: <FaClipboardList className="text-4xl text-yellow-600" />,
      link: "/reports",
      bg: "bg-white",
      hover: "hover:bg-yellow-50",
    },
    {
      title: "Bills",
      description: "Access and manage billing and invoices.",
      icon: <FaFileInvoiceDollar className="text-4xl text-red-600" />,
      link: "/bills",
      bg: "bg-white",
      hover: "hover:bg-red-50",
    },
  ];

  // Logout function
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-100 rounded-full">
              <FaBuilding className="text-2xl text-indigo-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Welcome, {systemName}
              </h1>
              <p className="text-gray-500 font-medium">Office ID: {officeID}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg shadow-sm transition-all duration-200 ease-in-out hover:bg-gray-300"
          >
            <FaSignOutAlt />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              onClick={() => navigate(card.link)}
              className={`cursor-pointer ${card.bg} ${card.hover} transform transition duration-300 rounded-2xl shadow-lg p-8 flex flex-col items-start border border-gray-200`}
            >
              <div className="p-4 rounded-xl bg-gray-100 mb-4">{card.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {card.title}
              </h2>
              <p className="text-sm text-gray-500 mb-4">{card.description}</p>
              <div className="flex items-center text-indigo-600 font-semibold gap-2">
                Go to {card.title}
                <FiExternalLink />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
