import { createContext, useState, useEffect } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
    const [student, setStudent] = useState([]);
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            setTheme(savedTheme);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(pre => (pre === "light" ? "dark" : "light"));
    };

    return(
        <StudentContext.Provider
            value={{
                student,
                setStudent,
                theme,
                toggleTheme
            }}
        >
            { children }
        </StudentContext.Provider>
    );
}