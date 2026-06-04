import axios from "axios";

const API =
  "http://localhost:5000/api/payment";

// GET ALL PAYMENTS

export const getPayments =
  () => {

    return axios.get(
      `${API}/all`
    );
  };