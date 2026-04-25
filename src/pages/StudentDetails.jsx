import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import '../styles/Details.css'

function StudentDetails() {
    const { id } = useParams();
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);

        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => {
                setStudent(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch student data!");
                setLoading(false);
                console.log(err);
            });
    }, [id]);

    if (loading) return <h3>Loading....</h3>
    if (error) return <h3>{ error }</h3>
    if (!student) return null;

    return(
        <div className="card">
            <h2>Student Details</h2>
            <p><b>Name: </b>{ student.name }</p>
            <p><b>Email: </b>{ student.email }</p>
            <p><b>School: </b>{ student.company.name }</p>
            <p><b>Location: </b>{ student.address.city }</p>
        </div>
    )
}

export default StudentDetails