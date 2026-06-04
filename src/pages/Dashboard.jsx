import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../assets/styles/Layout.css";

import {
  FaDollarSign,
  FaParking,
  FaCar,
  FaCalendarWeek,
  FaHistory,
  FaChartLine,
  FaChartPie,
  FaChartBar,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const Dashboard = () => {
  const [range, setRange] = useState("7");

  const revenueData = [
    { date: "May 24", revenue: 1250, transactions: 45 },
    { date: "May 25", revenue: 1480, transactions: 52 },
    { date: "May 26", revenue: 1320, transactions: 48 },
    { date: "May 27", revenue: 1690, transactions: 61 },
    { date: "May 28", revenue: 1840, transactions: 67 },
    { date: "May 29", revenue: 2120, transactions: 78 },
    { date: "May 30", revenue: 1980, transactions: 72 },
  ];

  const paymentMethods = [
    { name: "Credit Card", value: 12500 },
    { name: "Debit Card", value: 8900 },
    { name: "Digital Wallet", value: 15300 },
    { name: "Cash", value: 4200 },
  ];

  const colors = [
    "#6366F1",
    "#10B981",
    "#F59E0B",
    "#EF4444",
  ];

  return (
    <div className="page-container">
      <Sidebar />

      <div className="page-content">
        <Navbar />

        <div className="page-body">

          <h2 className="section-title">
            Dashboard Overview
          </h2>

          {/* STATS CARDS */}

          <div className="dashboard-grid">

            <div className="dashboard-card">
              <div>
                <p>Total Revenue</p>
                <h2>₹20,160</h2>
              </div>
              <FaDollarSign className="dashboard-icon" />
            </div>

            <div className="dashboard-card">
              <div>
                <p>Parking Slots</p>
                <h2>20</h2>
              </div>
              <FaParking className="dashboard-icon" />
            </div>

            <div className="dashboard-card">
              <div>
                <p>Active Vehicles</p>
                <h2>4</h2>
              </div>
              <FaCar className="dashboard-icon" />
            </div>

            <div className="dashboard-card">
              <div>
                <p>Today's Bookings</p>
                <h2>18</h2>
              </div>
              <FaCalendarWeek className="dashboard-icon" />
            </div>

          </div>

          {/* REVENUE CHART */}

          <div className="content-card" style={{ marginTop: "25px" }}>
            <h3 style={{ marginBottom: "20px" }}>
              <FaHistory /> Payment Revenue Trend
            </h3>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366F1"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* TWO CHARTS */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginTop: "25px",
            }}
          >

            {/* PIE CHART */}

            <div className="content-card">
              <h3 style={{ marginBottom: "20px" }}>
                <FaChartPie /> Payment Methods
              </h3>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={paymentMethods}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {paymentMethods.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={colors[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* BAR CHART */}

            <div className="content-card">
              <h3 style={{ marginBottom: "20px" }}>
                <FaChartBar /> Daily Transactions
              </h3>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="transactions"
                    fill="#6366F1"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

          </div>

          {/* PARKING SYSTEM OVERVIEW */}

          <div
            className="content-card"
            style={{ marginTop: "25px" }}
          >
            <h3
              style={{
                marginBottom: "20px",
              }}
            >
              Parking System Overview
            </h3>

            <table>
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Active Vehicles</td>
                  <td>4</td>
                </tr>

                <tr>
                  <td>Parking Slots</td>
                  <td>20</td>
                </tr>

                <tr>
                  <td>Registered Vehicles</td>
                  <td>10</td>
                </tr>

                <tr>
                  <td>Revenue</td>
                  <td>₹20,160</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;