import { Link } from "react-router-dom";
import '../styles/StudentCard.css'

function StudentCard({ student }) {
    return(
        <div className="student-card">
            <h3>{ student.name }</h3>
            <p>{ student.email }</p>

            <div>
                <Link to={`/students/${student.id}`}>
                    <button>View Details</button>
                </Link>
            </div>
        </div>
    )
}

export default StudentCard