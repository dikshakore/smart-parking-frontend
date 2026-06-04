import { QRCodeCanvas } from "qrcode.react";



console.log("Payments Page Loaded");

const PaymentModal = ({
  ticket,
  onComplete
}) => {

  if (!ticket) {
    return null;
  }

  return (

    <div className="payment-overlay">

      <div className="payment-popup">

        <h2>
          PARKING TICKET
        </h2>

        <QRCodeCanvas
          value={JSON.stringify(ticket)}
          size={220}
        />

        <p>
          Booking ID:
          {" "}
          {ticket?.bookingId || "-"}
        </p>

        <p>
          Vehicle:
          {" "}
          {ticket?.vehicleNumber || "-"}
        </p>

        <p>
          Entry:
          {" "}
          {
            ticket?.entryTime
              ? new Date(
                  ticket.entryTime
                ).toLocaleString()
              : "-"
          }
        </p>

        <p>
          Exit:
          {" "}
          {
            ticket?.exitTime
              ? new Date(
                  ticket.exitTime
                ).toLocaleString()
              : "-"
          }
        </p>

        <p>
          Hours:
          {" "}
          {ticket?.totalHours || 0}
        </p>

        <p>
          Amount:
          ₹{ticket?.amount || 0}
        </p>

        <button
          onClick={onComplete}
        >
          Payment Completed
        </button>

      </div>

    </div>

  );
};

export default PaymentModal;