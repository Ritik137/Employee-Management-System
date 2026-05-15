import axios from "axios";
// import listEmployees from "../components/ListEmployeeComponent";

const REST_API_URL = "http://localhost:8089/api/employees";

export const listEmployees = () => axios.get(REST_API_URL);

export const createEmployee = (employee) => axios.post(REST_API_URL, employee);

export const updateEmployee = (employeeId, employee) => axios.put(`${REST_API_URL}/${employeeId}`, employee);

export const deletEmployee = (employeeId) => axios.delete(REST_API_URL + "/" + employeeId);