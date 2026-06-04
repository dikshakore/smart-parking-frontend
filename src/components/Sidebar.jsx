import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  FaHome,
  FaParking,
  FaCar,
  FaClipboardList,
  FaMoneyBillWave,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {

  const navigate = useNavigate();

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    navigate("/");
  };

  return (
    <div className="sidebar">

      {/* LOGO */}

      <div>

        <h2 className="logo">
          Parking Admin
        </h2>

        {/* MENU */}

        <div className="sidebar-menu">

          {/* DASHBOARD */}

          <NavLink
            to="/dashboard"
            className={({isActive})=>
              isActive
                ? "active-link"
                : ""
            }
          >

            <FaHome />

            Dashboard

          </NavLink>

          {/* SLOTS */}

          <NavLink
            to="/slots"
            className={({isActive})=>
              isActive
                ? "active-link"
                : ""
            }
          >

            <FaParking />

            Slots

          </NavLink>

          {/* VEHICLES */}

          <NavLink
            to="/vehicles"
            className={({isActive})=>
              isActive
                ? "active-link"
                : ""
            }
          >

            <FaCar />

            Vehicles

          </NavLink>

          {/* BOOKINGS */}

          <NavLink
            to="/bookings"
            className={({isActive})=>
              isActive
                ? "active-link"
                : ""
            }
          >

            <FaClipboardList />

            Bookings

          </NavLink>

          {/* PAYMENTS */}

          <NavLink
            to="/payments"
            className={({isActive})=>
              isActive
                ? "active-link"
                : ""
            }
          >

            <FaMoneyBillWave />

            Payments

          </NavLink>

        </div>

      </div>

      {/* LOGOUT */}

      <button
        className="logout-btn"
        onClick={handleLogout}
      >

        <FaSignOutAlt />

        Logout

      </button>

    </div>
  );
};

export default Sidebar;