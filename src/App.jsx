import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import AddStudents from "./pages/AddStudent";

function App() {

  return(
    <div>

      <Navbar />
      <Routes>
          <Route path="/" element={ <Home /> } />
          <Route path="/students" element={ <Students /> } />
          <Route path="/students/:id" element={ <StudentDetails /> } />
          <Route path="/add-student" element={ <AddStudents /> } />
      </Routes>

    </div>
  );

}

export default App