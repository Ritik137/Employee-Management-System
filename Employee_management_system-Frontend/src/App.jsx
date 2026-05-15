import "./App.css";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import EmployeeComponent from "./components/EmployeeComponent";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <HeaderComponent />

        <div className="content-wrap">
          <Routes>
            {/* http://localhost:3000 */}

            <Route
              path="/"
              element={<ListEmployeeComponent />}
            />

            <Route
              path="/employees"
              element={<ListEmployeeComponent />}
            />

            <Route
              path="/add-employees"
              element={<EmployeeComponent />}
            />

            <Route path="/edit-employee/:id" element={ <EmployeeComponent/>} />
          </Routes>
        </div>

        <FooterComponent />

      </div>
    </BrowserRouter>
  );
}

export default App;