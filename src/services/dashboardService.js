import API from "./api";

export const getGraphData =
(range) => {

  return API.get( `/payment/graph?range=${range}`);};