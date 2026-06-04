import {
  useEffect,
  useMemo,
  useState,
} from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

import "../assets/styles/Layout.css";
import "../assets/styles/Loader.css";
import "../assets/styles/Payments.css";

import {
  getPayments,
} from "../services/paymentService";

const Payments = () => {

  const [payments, setPayments] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [totalRevenue,
    setTotalRevenue] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [showError, setShowError] =
    useState(false);

  const fetchPayments =
    async () => {

      try {

        setLoading(true);

        const response =
          await getPayments();

        console.log(
          "Payments Data:",
          response.data
        );

        const paymentData =
          response.data.data || [];

        setPayments(
          paymentData
        );

        let revenue = 0;

        paymentData.forEach(
          (payment) => {

            revenue +=
              payment.amount || 0;
          }
        );

        setTotalRevenue(
          revenue
        );

        setLoading(false);

      } catch (error) {

        console.log(error);

        setLoading(false);

        setShowError(true);
      }
    };

  useEffect(() => {

    fetchPayments();

  }, []);

  const filteredPayments =
    useMemo(() => {

      return payments.filter(
        (payment) =>

          (
            payment?.bookingId
              ?.vehicleId
              ?.vehicleNumber || ""
          )
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );

    }, [payments, search]);

  return (

    <div className="page-container">

      <Sidebar />

      <div className="page-content">

        <Navbar />

        {
          loading ? (

            <div className="full-loader-container">

              <Loader
                text="Fetching payments..."
              />

            </div>

          ) : showError ? (

            <div className="full-loader-container">

              <div className="error-box">

                <p className="error-text">
                  Error while fetching payments.
                </p>

              </div>

            </div>

          ) : (

            <div className="page-body">

              <div className="content-card">

                <div
                  className="payment-header"
                >

                  <div>

                    <h2 className="section-title">
                      Payment History
                    </h2>

                    <p className="payment-subtitle">
                      Completed parking payments
                    </p>

                  </div>

                  <div
                    className="revenue-box"
                  >

                    <h4>
                      Total Revenue
                    </h4>

                    <h2>
                      ₹{totalRevenue}
                    </h2>

                  </div>

                </div>

                <div
                  className="payment-search"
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

                </div>

                <div
                  className="payment-table-wrapper"
                >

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
                          TOTAL HOURS
                        </th>

                        <th>
                          AMOUNT
                        </th>

                        <th>
                          PAYMENT STATUS
                        </th>

                        <th>
                          EXIT TIME
                        </th>

                      </tr>

                    </thead>

                    <tbody>

                      {
                        filteredPayments
                          .length === 0 ? (

                          <tr>

                            <td
                              colSpan="6"
                              style={{
                                textAlign:
                                  "center",
                                padding:
                                  "20px"
                              }}
                            >
                              No Payments Found
                            </td>

                          </tr>

                        ) : (

                          filteredPayments.map(
                            (
                              payment
                            ) => (

                              <tr
                                key={
                                  payment._id
                                }
                              >

                                <td>
                                  {
                                    payment
                                      ?.bookingId
                                      ?.vehicleId
                                      ?.vehicleNumber
                                      || "-"
                                  }
                                </td>

                                <td>
                                  {
                                    payment
                                      ?.bookingId
                                      ?.slotId
                                      ?.slotNumber
                                      || "-"
                                  }
                                </td>

                                <td>
                                  {
                                    payment
                                      ?.bookingId
                                      ?.totalHours
                                      || 0
                                  } Hours
                                </td>

                                <td
                                  style={{
                                    color:
                                      "#f26522",
                                    fontWeight:
                                      "700"
                                  }}
                                >
                                  ₹{
                                    payment.amount
                                    || 0
                                  }
                                </td>

                                <td>

                                  <span
                                    className="payment-paid"
                                  >
                                    PAID
                                  </span>

                                </td>

                                <td>

                                  {
                                    payment
                                      ?.bookingId
                                      ?.exitTime
                                      ? new Date(
                                          payment
                                            .bookingId
                                            .exitTime
                                        )
                                          .toLocaleString()
                                      : "-"
                                  }

                                </td>

                              </tr>

                            )
                          )

                        )
                      }

                    </tbody>

                  </table>

                </div>

              </div>

            </div>

          )
        }

      </div>

    </div>
  );
};

export default Payments;