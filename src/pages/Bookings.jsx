import {
  useEffect,
  useMemo,
  useState,
} from "react";

import toast from "react-hot-toast";

import {QRCodeCanvas}from "qrcode.react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

import "../assets/styles/Layout.css";
import "../assets/styles/Loader.css";
import "../assets/styles/Bookings.css";

import {
  vehicleEntry,
  vehicleExit,
  getBookings,
} from "../services/bookingService";

import {
  getVehicles,
} from "../services/vehicleService";

const Bookings = () => {

  const [vehicles, setVehicles] =
    useState([]);

  const [bookings, setBookings] =
    useState([]);

  const [vehicleId, setVehicleId] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [viewType, setViewType] =
    useState("ACTIVE");

  const [loading, setLoading] =
    useState(true);

  const [showError, setShowError] =
    useState(false);

  // POPUP STATES

  const [showPopup, setShowPopup] =
    useState(false);

  const [selectedBookingId,
    setSelectedBookingId] =
    useState(null);



    const [showPaymentModal,
setShowPaymentModal] =
useState(false);

const [paymentData,
setPaymentData] =
useState(null);






  // FETCH VEHICLES

  const fetchVehicles =
    async () => {

      try {

        const response =
          await getVehicles();

        setVehicles(
          response.data.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  // FETCH BOOKINGS

  const fetchBookings =
    async () => {

      setLoading(true);

      setShowError(false);

      try {

        const response =
          await getBookings();

        setBookings(
          response.data.data
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

        setShowError(true);
      }
    };

  useEffect(() => {

    fetchVehicles();

    fetchBookings();

  }, []);

  // VEHICLE ENTRY

  const handleEntry =
    async (e) => {

      e.preventDefault();

      try {

        await vehicleEntry({
          vehicleId,
        });

        toast.success(
          "Vehicle Parked Successfully"
        );

        setVehicleId("");

        fetchBookings();

      } catch (error) {

        toast.error(
          error.response.data.message
        );
      }
    };

  // OPEN POPUP

  const handleExit =
    (bookingId) => {

      setSelectedBookingId(
        bookingId
      );

      setShowPopup(true);
    };

  // CONFIRM EXIT

  const confirmExit =
async () => {

  try {

    const booking =
      bookings.find(
        (item)=>
          item._id ===
          selectedBookingId
      );

    const exitTime =
      new Date();

    const totalHours =
      Math.ceil(
        (
          exitTime -
          new Date(
            booking.entryTime
          )
        ) /
        (1000 * 60 * 60)
      );

    let amount = 50;

    if(totalHours > 2){

      amount +=
        (totalHours - 2) * 20;
    }

    setPaymentData({

      bookingId:
        booking._id,

      vehicleNumber:
        booking.vehicleId
          ?.vehicleNumber,

      slotNumber:
        booking.slotId
          ?.slotNumber,

      entryTime:
        booking.entryTime,

      exitTime,

      totalHours,

      amount
    });

    setShowPopup(false);

    setShowPaymentModal(true);

  } catch(error){

    console.log(error);
  }
};


const completePayment =
async () => {

  try {

    await vehicleExit(
      selectedBookingId
    );

    toast.success(
      "Payment Successful"
    );

    setShowPaymentModal(
      false
    );

    fetchBookings();

  } catch(error){

    toast.error(
      "Payment Failed"
    );
  }
};




  // CLOSE POPUP

  const closePopup = () => {

    setShowPopup(false);
  };

  // FILTER BOOKINGS

  const filteredBookings =
    useMemo(() => {

      return bookings.filter(
        (booking) => {

          const matchSearch =

            booking?.vehicleId
              ?.vehicleNumber
              ?.toLowerCase()
              .includes(
                search.toLowerCase()
              );

          const matchStatus =

            viewType === "ACTIVE"
              ? booking.status === "ACTIVE"
              : booking.status === "COMPLETED";

          return (
            matchSearch &&
            matchStatus
          );
        }
      );

    }, [
      bookings,
      search,
      viewType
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
                text="Fetching bookings..."
              />

            </div>

          ) : showError ? (

            <div className="full-loader-container">

              <div className="error-box">

                <p className="error-text">
                  Error while fetching the bookings.
                </p>

              </div>

            </div>

          ) : (

            <div className="page-body">

              <div className="content-card">

                <h2 className="section-title">
                  Manage Parking Bookings
                </h2>

                <div className="two-column">

                  {/* ENTRY FORM */}

                  <div className="form-box">

                    <h3
                      style={{
                        marginBottom:"20px"
                      }}
                    >
                      Create Booking
                    </h3>

                    <form
                      onSubmit={handleEntry}
                    >

                      <label>
                        Select Vehicle
                      </label>

                      <select
                        value={vehicleId}
                        onChange={(e)=>
                          setVehicleId(
                            e.target.value
                          )
                        }
                        required
                      >

                        <option value="">
                          SELECT
                        </option>

                        {vehicles.map(
                          (vehicle)=> (

                            <option
                              key={
                                vehicle._id
                              }
                              value={
                                vehicle._id
                              }
                            >
                              {
                                vehicle.vehicleNumber
                              }
                            </option>

                          )
                        )}

                      </select>

                      <button className="add-btn">
                        Park Vehicle
                      </button>

                    </form>

                  </div>

                  {/* BOOKINGS TABLE */}

                  <div className="table-box">

                    <div className="table-header">

                      <div
                        style={{
                          display:"flex",
                          alignItems:"center",
                          gap:"12px",
                          width:"100%",
                          justifyContent:"space-between",
                          flexWrap:"wrap"
                        }}
                      >

                        <h3>
                          {viewType === "ACTIVE"
                            ? "Active Bookings"
                            : "Completed Bookings"}
                        </h3>

                        <div
                          style={{
                            display:"flex",
                            gap:"10px",
                            alignItems:"center",
                            flexWrap:"wrap"
                          }}
                        >

                          <input
                            type="text"
                            placeholder="Search Vehicle..."
                            className="filter-select"
                            value={search}
                            onChange={(e)=>
                              setSearch(
                                e.target.value
                              )
                            }
                          />

                          <button
                            className={
                              viewType === "ACTIVE"
                                ? "booking-filter-btn active-booking-btn"
                                : "booking-filter-btn inactive"
                            }
                            onClick={()=>
                              setViewType("ACTIVE")
                            }
                          >
                            Active
                          </button>

                          <button
                            className={
                              viewType === "COMPLETED"
                                ? "booking-filter-btn completed-booking-btn"
                                : "booking-filter-btn inactive"
                            }
                            onClick={()=>
                              setViewType("COMPLETED")
                            }
                          >
                            Completed
                          </button>

                        </div>

                      </div>

                    </div>

                    <table>

                      <thead>

                        <tr>

                          <th>
                            VEHICLE
                          </th>

                          <th>
                            SLOT
                          </th>

                          <th>
                            STATUS
                          </th>

                          <th>
                            ENTRY TIME
                          </th>

                          <th>
                            ACTION
                          </th>

                        </tr>

                      </thead>

                      <tbody>

                        {filteredBookings.map(
                          (booking) => (

                            <tr
                              key={booking._id}
                            >

                              <td>
                                {
                                  booking?.vehicleId
                                    ?.vehicleNumber
                                }
                              </td>

                              <td>
                                {
                                  booking?.slotId
                                    ?.slotNumber
                                }
                              </td>

                              <td>

                                <span
                                  className={
                                    booking.status ===
                                    "ACTIVE"
                                      ? "status-occupied"
                                      : "status-available"
                                  }
                                >
                                  {booking.status}
                                </span>

                              </td>

                              <td>
                                {new Date(
                                  booking.entryTime
                                ).toLocaleString()}
                              </td>

                              <td>

                                {
                                  booking.status ===
                                  "ACTIVE" ? (

                                    <button
                                      onClick={() =>
                                        handleExit(
                                          booking._id
                                        )
                                      }
                                      style={{
                                        background:"#F59E0B",
                                        color:"white",
                                        border:"none",
                                        padding:"8px 15px",
                                        borderRadius:"6px",
                                        cursor:"pointer",
                                        fontWeight:"600"
                                      }}
                                    >
                                      Exit
                                    </button>

                                  ) : (

                                    viewType ===
                                    "COMPLETED" && (

                                      <div
                                        style={{
                                          display:"flex",
                                          flexDirection:"column",
                                          gap:"4px"
                                        }}
                                      >

                                        <span
                                          style={{
                                            fontSize:"13px",
                                            fontWeight:"700",
                                            color:"#10B981"
                                          }}
                                        >
                                          Exit Time
                                        </span>

                                        <span
                                          style={{
                                            fontSize:"12px",
                                            color:"#6B7280",
                                            fontWeight:"500",
                                            lineHeight:"18px"
                                          }}
                                        >
                                          {new Date(
                                            booking.exitTime
                                          ).toLocaleString()}
                                        </span>

                                      </div>

                                    )

                                  )
                                }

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

        {/* POPUP */}

        {
          showPopup && (

            <div className="popup-overlay">

              <div className="popup-box">

                <div className="popup-icon">
                  ?
                </div>

                <p className="popup-text">
                  Do you want to exit this booking ?
                </p>

                <div className="popup-buttons">

                  <button
                    className="yes-btn"
                    onClick={confirmExit}
                  >
                    YES
                  </button>

                  <button
                    className="no-btn"
                    onClick={closePopup}
                  >
                    NO
                  </button>

                </div>

              </div>

            </div>

          )
        }

      </div>



      {
showPaymentModal && (

<div
className="payment-overlay"
>

<div
className="payment-box"
>

<h2>
PARKING TICKET
</h2>

<QRCodeCanvas
value={
JSON.stringify(
paymentData
)
}
size={220}
/>

<p>
Booking ID :
{
paymentData.bookingId
}
</p>

<p>
Vehicle :
{
paymentData.vehicleNumber
}
</p>

<p>
Entry :
{
new Date(
paymentData.entryTime
).toLocaleString()
}
</p>

<p>
Exit :
{
new Date(
paymentData.exitTime
).toLocaleString()
}
</p>

<p>
Hours :
{
paymentData.totalHours
}
</p>

<p>
Amount :
₹{
paymentData.amount
}
</p>

<button
onClick={
completePayment
}
className="yes-btn"
>
Payment Completed
</button>

</div>

</div>

)
}










    </div>
  );
};

export default Bookings;