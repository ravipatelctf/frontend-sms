
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "./studentsSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function StudentList() {
    const { students, status, error } = useSelector(state => state.students);

    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>An Error Occurred.</p>
    }
    return (
        <div>
        <h2>Student List</h2>
        <ul>
        {
            students && students.map((student) => (
                <li key={student._id}>
                    <Link to={`/students/${student._id}`}>{student.name} (Age: {student.age})</Link>
                </li>
            ))
        }
        </ul>
        </div>
    );
}