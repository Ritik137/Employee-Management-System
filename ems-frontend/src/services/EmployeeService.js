import axios from "axios";
// import listEmployees from "../components/ListEmployeeComponent";

const REST_API_URL = 'http://localhost:8089/api/employees';

export const listEmployees = () =>axios.get(REST_API_URL);
