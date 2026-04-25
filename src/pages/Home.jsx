import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import '../styles/Home.css'

function Home() {
    const { students, theme } = useContext(StudentContext);

    return(
        <div className="container">
            <h1>Student Management Dashboard</h1>

            <p><b>Total Students Registerd: </b>{ students?.length }</p>

            <p>Basic Student Registration Website for Schools.</p>

            <div className="box">
                <Link to="/students">
                    <button>View Students</button>
                </Link>

                <Link to="/add-student">
                    <button>Add Student</button>
                </Link>
            </div>
        </div>
    );
}

export default Home