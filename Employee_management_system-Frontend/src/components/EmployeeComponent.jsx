import React, { useState } from "react";
import {
  createEmployee,
  updateEmployee,
} from "../services/EmployeeService";

import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  // Validation errors state
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const navigator = useNavigate();
  const { id } = useParams();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee({
      ...employee,
      [name]: value,
    });
  };

  // Validation function
  const validateForm = () => {
    let valid = true;

    const errorsCopy = {
      firstName: "",
      lastName: "",
      email: "",
    };

    if (!employee.firstName.trim()) {
      errorsCopy.firstName = "First Name is required";
      valid = false;
    }

    if (!employee.lastName.trim()) {
      errorsCopy.lastName = "Last Name is required";
      valid = false;
    }

    if (!employee.email.trim()) {
      errorsCopy.email = "Email is required";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    if (validateForm()) {

      if (id) {
        // Update Employee
        updateEmployee(id, employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => {
            console.error(error);
          });

      } else {
        // Create Employee
        createEmployee(employee)
          .then((response) => {
            console.log(response.data);
            navigator("/employees");
          })
          .catch((error) => {
            console.error(error);
          });
      }
    }
  };

  function pageTitle() {
    if (id) {
      return <h2 className="text-center">Update Employee</h2>;
    } else {
      return <h2 className="text-center">Add Employee</h2>;
    }
  }

  return (
    <div className="container">
      <br />
      <br />

      <div className="row">
        <div className="card col-md-6 offset-md-3">

          {pageTitle()}

          <div className="card-body">
            <form onSubmit={saveEmployee}>

              {/* First Name */}
              <div className="form-group mb-2">
                <label className="form-label">
                  First Name:
                </label>

                <input
                  type="text"
                  placeholder="Enter Employee First Name"
                  name="firstName"
                  value={employee.firstName}
                  className="form-control"
                  onChange={handleChange}
                />

                {errors.firstName && (
                  <div className="text-danger">
                    {errors.firstName}
                  </div>
                )}
              </div>

              {/* Last Name */}
              <div className="form-group mb-2">
                <label className="form-label">
                  Last Name:
                </label>

                <input
                  type="text"
                  placeholder="Enter Employee Last Name"
                  name="lastName"
                  value={employee.lastName}
                  className="form-control"
                  onChange={handleChange}
                />

                {errors.lastName && (
                  <div className="text-danger">
                    {errors.lastName}
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="form-group mb-2">
                <label className="form-label">
                  Email:
                </label>

                <input
                  type="email"
                  placeholder="Enter employee email"
                  name="email"
                  value={employee.email}
                  className="form-control"
                  onChange={handleChange}
                />

                {errors.email && (
                  <div className="text-danger">
                    {errors.email}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-success"
              >
                Submit
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;