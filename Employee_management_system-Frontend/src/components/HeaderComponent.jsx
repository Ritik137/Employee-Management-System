import React from "react";

const HeaderComponent = () => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-2">

        <div className="container">

          <span
            className="navbar-brand mb-0 h1 fw-bold"
            style={{ fontSize: "1.5rem" }}
          >
            Employee Management System
          </span>

        </div>

      </nav>
    </header>
  );
};

export default HeaderComponent;