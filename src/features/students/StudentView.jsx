
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "./studentsSlice";
import { useEffect } from "react";
import StudentList from "./StudentList";
import {Link} from "react-router-dom";

export default function StudentView() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    return (
        <div className="container py-4">
            <h1>Student View</h1>
            <Link to="/students/add-student" className="btn btn-warning">Add Student</Link>
            <br />
            <br />
            <StudentList />
        </div>
    );
}