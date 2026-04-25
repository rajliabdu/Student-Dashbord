import axios from "axios";
import { useState, useEffect } from "react";

import '../styles/Student.css'
import StudentCard from "../components/StudentCard";

function Students() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                setStudents(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch data.");
                setLoading(false);
                console.log(err);
            });
    }, []);

    if (loading) return <h3>Loading....</h3>
    if (error) return <h3>{ error }</h3>

    return(
        <div className="main">
            <h2>Students</h2>
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    student={student}
                />
            ))}
        </div>
    );
}

export default Students