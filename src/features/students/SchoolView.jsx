
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "./studentsSlice";
import { useEffect } from "react";

export default function SchoolView() {
    const { students, status, error } = useSelector(state => state.students);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>An Error Occurred.</p>
    }

    let topStudent = "";
    let maxMarkCount = 0
    
    const schoolStats = students?.reduce((acc, curr) => {

        if (curr.marks > maxMarkCount) {
            topStudent = curr.name;
            maxMarkCount = curr.marks;
        }
        acc.averageAttendance += curr.attendance / students?.length;
        acc.averageMarks += curr.marks / students?.length;
        return acc;
    }, {averageAttendance: 0, averageMarks: 0});



    return (
        <div className="container py-4">
        <h2>School View</h2>
        <p>Total Students: {students.length}</p>
        <p>Average Attendance: {(schoolStats.averageAttendance).toFixed(2)}</p>
        <p>Average Marks: {(schoolStats.averageMarks).toFixed(2)}</p>
        <p>Top Student: {topStudent} (Marks: {maxMarkCount})</p>
        </div>
    );
}