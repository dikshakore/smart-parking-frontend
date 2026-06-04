import {
  useEffect,
  useMemo,
  useState,
} from "react";

import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

import "../assets/styles/Layout.css";
import "../assets/styles/Loader.css";

import {
  addVehicle,
  getVehicles,
  deleteVehicle,
} from "../services/vehicleService";

const Vehicles = () => {

  const [vehicles, setVehicles] = useState([]);

  const [vehicleNumber,setVehicleNumber] = useState("");

  const [ownerName,setOwnerName] = useState("");

  const [mobileNo,setMobileNo] = useState("");

  const [vehicleType,setVehicleType] = useState("");

  const [search, setSearch] = useState("");

  const [typeFilter,setTypeFilter] = useState("ALL");

  // LOADER STATES

  const [loading, setLoading] = useState(true);

  const [showError, setShowError] = useState(false);

  // FETCH VEHICLES

  const fetchVehicles =
    async () => {

      setLoading(true);

      setShowError(false);

      const timer = setTimeout(() => {

        setShowError(true);

      }, 6000);

      try {

        const response =
          await getVehicles();

        clearTimeout(timer);

        setVehicles(
          response.data.data
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setTimeout(() => {

          setLoading(false);

        }, 6000);
      }
    };

  useEffect(() => {

    fetchVehicles();

  }, []);

  // ADD VEHICLE

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await addVehicle({

          vehicleNumber,

          ownerName,

          mobileNo,

          vehicleType,
        });

        toast.success(
          "Vehicle Added Successfully"
        );

        setVehicleNumber("");
        setOwnerName("");
        setMobileNo("");
        setVehicleType("");

        fetchVehicles();

      } catch (error) {

        toast.error(
          error.response.data.message
        );
      }
    };

  // DELETE VEHICLE

  const handleDelete =
    async (id) => {

      try {

        await deleteVehicle(id);

        toast.success(
          "Vehicle Deleted Successfully"
        );

        fetchVehicles();

      } catch (error) {

        toast.error(
          "Delete Failed"
        );
      }
    };

  // FILTER VEHICLES

  const filteredVehicles =
    useMemo(() => {

      return vehicles.filter(
        (vehicle) => {

          const matchSearch =

            vehicle.vehicleNumber
              .toLowerCase()
              .includes(
                search.toLowerCase()
              ) ||

            vehicle.ownerName
              .toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchType =
            typeFilter === "ALL"
              ? true
              : vehicle.vehicleType === typeFilter;

          return (
            matchSearch &&
            matchType
          );
        }
      );

    }, [
      vehicles,
      search,
      typeFilter
    ]);

  return (

    <div className="page-container">

      <Sidebar />

      <div className="page-content">

        <Navbar />

        {
          loading ? (

            <div className="full-loader-container">

              <Loader
                text="Fetching parking vehicles..."
              />

            </div>

          ) : showError ? (

            <div className="full-loader-container">

              <div className="error-box">

                <p className="error-text">
                  Error while fetching the vehicles.
                </p>

              </div>

            </div>

          ) : (

            <div className="page-body">

              <div className="content-card">

                <h2 className="section-title">
                  Manage Your Parking Vehicles
                </h2>

                <div className="two-column">

                  {/* FORM */}

                  <div className="form-box">

                    <h3
                      style={{
                        marginBottom:"20px"
                      }}
                    >
                      Add Parking Vehicle
                    </h3>

                    <form
                      onSubmit={handleSubmit}
                    >

                      <label>
                        Vehicle Number
                      </label>

                      <input
                        type="text"
                        value={
                          vehicleNumber
                        }
                        onChange={(e)=>
                          setVehicleNumber(
                            e.target.value
                          )
                        }
                        required
                      />

                      <label>
                        Owner Name
                      </label>

                      <input
                        type="text"
                        value={ownerName}
                        onChange={(e)=>
                          setOwnerName(
                            e.target.value
                          )
                        }
                        required
                      />

                      <label>
                        Mobile Number
                      </label>

                      <input
                        type="text"
                        value={mobileNo}
                        onChange={(e)=>
                          setMobileNo(
                            e.target.value
                          )
                        }
                        required
                      />

                      <label>
                        Vehicle Type
                      </label>

                      <select
                        value={vehicleType}
                        onChange={(e)=>
                          setVehicleType(
                            e.target.value
                          )
                        }
                        required
                      >

                        <option value="">
                          SELECT
                        </option>

                        <option value="CAR">
                          CAR
                        </option>

                        <option value="BIKE">
                          BIKE
                        </option>

                        <option value="TRUCK">
                          TRUCK
                        </option>

                      </select>

                      <button className="add-btn">
                        Add Vehicle
                      </button>

                    </form>

                  </div>

                  {/* TABLE */}

                  <div className="table-box">

                    <div className="table-header">

                      <h3>
                        Your Vehicles
                      </h3>

                      <div
                        style={{
                          display:"flex",
                          gap:"10px"
                        }}
                      >

                        <input
                          type="text"
                          placeholder="Search..."
                          className="filter-select"
                          value={search}
                          onChange={(e)=>
                            setSearch(
                              e.target.value
                            )
                          }
                        />

                        <select
                          className="filter-select"
                          value={typeFilter}
                          onChange={(e)=>
                            setTypeFilter(
                              e.target.value
                            )
                          }
                        >

                          <option value="ALL">
                            ALL
                          </option>

                          <option value="CAR">
                            CAR
                          </option>

                          <option value="BIKE">
                            BIKE
                          </option>

                          <option value="TRUCK">
                            TRUCK
                          </option>

                        </select>

                      </div>

                    </div>

                    <table>

                      <thead>

                        <tr>

                          <th>
                            VEHICLE NUMBER
                          </th>

                          <th>
                            OWNER NAME
                          </th>

                          <th>
                            MOBILE NUMBER
                          </th>

                          <th>
                            TYPE
                          </th>

                          <th>
                            ACTION
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {filteredVehicles.map(
                          (vehicle)=> (

                            <tr
                              key={
                                vehicle._id
                              }
                            >

                              <td>
                                {
                                  vehicle.vehicleNumber
                                }
                              </td>

                              <td>
                                {
                                  vehicle.ownerName
                                }
                              </td>

                              <td>
                                {
                                  vehicle.mobileNo
                                }
                              </td>

                              <td>
                                {
                                  vehicle.vehicleType
                                }
                              </td>

                              <td>

                                <button
                                  onClick={()=>
                                    handleDelete(
                                      vehicle._id
                                    )
                                  }
                                  style={{
                                    background:"#F59E0B",
                                    color:"white",
                                    border:"none",
                                    padding:"8px 14px",
                                    borderRadius:"5px",
                                    cursor:"pointer"
                                  }}
                                >
                                  Delete
                                </button>

                              </td>

                            </tr>

                          )
                        )}

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>
  );
};

export default Vehicles;