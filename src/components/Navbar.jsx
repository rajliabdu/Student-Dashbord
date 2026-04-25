import { Link } from "react-router-dom"

function Navbar() {

    return(
        <nav style={{ padding: "20px", background: "#6bb319 ", textAlign: "end"}}>
            <Link to="/" style={{ color: "black", marginRight: "1058px", textDecoration: "none" }}>Student Management</Link>
            <Link to="/" style={{ color: "black", marginRight: "20px",textDecoration: "none" }}>Home</Link>
            <Link to="/students" style={{ color: "black", marginRight: "20px", textDecoration: "none" }}>Students</Link>
            <Link to="/add-student" style={{ color: "black", textDecoration: "none" }}>Add Students</Link>
        </nav>
    )
}

export default Navbar