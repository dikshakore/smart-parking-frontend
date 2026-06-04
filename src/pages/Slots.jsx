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
  createSlot,
  getSlots,
  deleteSlot
} from "../services/slotService";

const Slots = () => {

  const [slots, setSlots] =
    useState([]);

  const [slotNumber, setSlotNumber] =
    useState("");

  const [floor, setFloor] =
    useState("");

  const [slotType, setSlotType] =
    useState("");

  const [filter, setFilter] =
    useState("ALL");

  const [typeFilter,
    setTypeFilter] =
    useState("ALL");

  // LOADER STATES

  const [loading, setLoading] =
    useState(true);

  const [showError, setShowError] =
    useState(false);

  // FETCH SLOTS

  const fetchSlots = async () => {

    setLoading(true);

    setShowError(false);

    try {

      // SHOW LOADER
      await new Promise(
        (resolve) =>
          setTimeout(resolve, 2000)
      );

      const response =
        await getSlots();

      setSlots(response.data.data);

      setLoading(false);

    } catch (error) {

      console.log(error);

      setTimeout(() => {

        setLoading(false);

        setShowError(true);

      }, 6000);
    }
  };

  useEffect(() => {

    fetchSlots();

  }, []);

  // ADD SLOT

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await createSlot({
        slotNumber,
        floor,
        slotType,
      });

      toast.success(
        "Slot Added Successfully"
      );

      setSlotNumber("");

      setFloor("");

      setSlotType("");

      fetchSlots();

    } catch (error) {

      toast.error(
        error?.response?.data?.message ||
        "Server Not Running"
      );
    }
  };

 const handleDeleteSlot = async (id) => {

  const confirmDelete =
    window.confirm(
      "Are you sure you want to delete this slot?"
    );

  if (!confirmDelete) return;

  try {

    await deleteSlot(id);

    toast.success(
      "Slot Deleted Successfully"
    );

    fetchSlots();

  } catch (error) {

    toast.error(
      error?.response?.data?.message ||
      "Delete Failed"
    );
  }
};




  // FILTER

  const filteredSlots = useMemo(() => {

    return slots.filter(
      (slot) => {

        const matchStatus =
          filter === "ALL"
            ? true
            : slot.status === filter;

        const matchType =
          typeFilter === "ALL"
            ? true
            : slot.slotType === typeFilter;

        return (
          matchStatus &&
          matchType
        );
      }
    );

  }, [
    slots,
    filter,
    typeFilter
  ]);

  return (

    <div className="page-container">

      <Sidebar />

      <div className="page-content">

        <Navbar />

        <div
          className="page-body"
          style={{
            minHeight:"100vh"
          }}
        >

          {
            loading ? (

              <div className="full-loader-container">

                <Loader
                  text="Fetching parking slots..."
                />

              </div>

            ) : showError ? (

              <div className="full-loader-container">

                <div className="error-box">

                  <p className="error-text">
                    Error while fetching the slots.
                  </p>

                </div>

              </div>

            ) : (

              <div className="content-card">

                <h2 className="section-title">
                  Manage Your Parking Slots
                </h2>

                <div className="two-column">

                  {/* FORM */}

                  <div className="form-box">

                    <h3
                      style={{
                        marginBottom:"20px"
                      }}
                    >
                      Add Your Parking Slots
                    </h3>

                    <form
                      onSubmit={handleSubmit}
                    >

                      <label>
                        Slot Number
                      </label>

                      <input
                        type="text"
                        value={slotNumber}
                        onChange={(e)=>
                          setSlotNumber(
                            e.target.value
                          )
                        }
                        required
                      />

                      <label>
                        Floor Number
                      </label>

                      <input
                        type="number"
                        value={floor}
                        onChange={(e)=>
                          setFloor(
                            e.target.value
                          )
                        }
                        required
                      />

                      <label>
                        Slot Type
                      </label>

                      <select
                        value={slotType}
                        onChange={(e)=>
                          setSlotType(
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
                        Add Slot
                      </button>

                    </form>

                  </div>

                  {/* TABLE */}

                  <div className="table-box">

                    <div className="table-header">

                      <h3>
                        Your Slots
                      </h3>

                      <div
                        style={{
                          display:"flex",
                          gap:"10px"
                        }}
                      >

                        <select
                          className="filter-select"
                          value={filter}
                          onChange={(e)=>
                            setFilter(
                              e.target.value
                            )
                          }
                        >

                          <option value="ALL">
                            All Status
                          </option>

                          <option value="AVAILABLE">
                            Available
                          </option>

                          <option value="OCCUPIED">
                            Occupied
                          </option>

                        </select>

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
                            All Types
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
                            SLOT NUMBER
                          </th>

                          <th>
                            FLOOR NUMBER
                          </th>

                          <th>
                            SLOT TYPE
                          </th>

                          <th>
                            STATUS
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {filteredSlots.map(
                          (slot) => (

                            <tr
                              key={slot._id}
                            >

                              <td>
                                {
                                  slot.slotNumber
                                }
                              </td>

                              <td>
                                {slot.floor}
                              </td>

                              <td>
                                {
                                  slot.slotType
                                }
                              </td>

                              <td>

                                <span
                                  className={
                                    slot.status ===
                                    "AVAILABLE"
                                      ? "status-available"
                                      : "status-occupied"
                                  }
                                >
                                  {
                                    slot.status
                                  }
                                </span>

                              </td>

                            </tr>

                          )
                        )}

                      </tbody>

                    </table>

                  </div>

                </div>

              </div>

            )
          }

        </div>

      </div>

    </div>
  );
};

export default Slots;