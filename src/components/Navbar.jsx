import {
  FaParking,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = () => {

  return (
    <div className="navbar">

      {/* LEFT */}

      <div className="logo-section">

        <FaParking
          className="logo-icon"
        />

        <div>

          <h2>
            Smart Parking
          </h2>

          <p
            style={{
              color:"#777",
              fontSize:"14px"
            }}
          >
            Management System
          </p>

        </div>

      </div>

      {/* RIGHT */}

      <div className="admin-section">

        <div
          style={{
            textAlign:"right"
          }}
        >

          <h4>
            Admin
          </h4>

          <p
            style={{
              color:"#777",
              fontSize:"14px"
            }}
          >
            Parking Manager
          </p>

        </div>

        <FaUserCircle
          style={{
            fontSize:"40px",
            color:"#1E40AF"
          }}
        />

      </div>

    </div>
  );
};

export default Navbar;