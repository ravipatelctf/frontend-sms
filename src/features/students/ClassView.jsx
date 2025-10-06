
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents } from "./studentsSlice";
import { useEffect, useState } from "react";

export default function ClassView() {
    const { students, status, error } = useSelector(state => state.students);
    const [filterByGender, setFilterByGender] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [filteredStudents, setFilteredStudents] = useState([]);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, []);

    useEffect(() => {
        const filteredValues = students?.filter(student => student.gender === filterByGender);
        setFilteredStudents(filteredValues)
    }, [filterByGender])

    useEffect(() => {
        if (sortBy === "marks") {
            const sorted = [...(filteredStudents.length > 0 ? filteredStudents : students)].sort((a, b) => b.marks - a.marks)
            setFilteredStudents(sorted)
        }

        if (sortBy === "attendance") {
            const sorted = [...(filteredStudents.length > 0 ? filteredStudents : students)].sort((a, b) => b.attendance - a.attendance)
            setFilteredStudents(sorted)
        }

        if (sortBy === "name") {
            const sorted = [...(filteredStudents.length > 0 ? filteredStudents : students)].sort((a, b) => a.name.localeCompare(b.name))
            setFilteredStudents(sorted)
        }

    }, [sortBy, students])

    if (status === "loading") {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>An Error Occurred.</p>
    }

    // console.log("check:", filteredStudents.length > 0 ? filteredStudents : students)
    return (
        <div className="container py-4">
        <h2>Class View</h2>
        <div>
            <label htmlFor="filterByGender">Filter by Gender: </label>{" "}
            <select id="filterByGender"
                value={filterByGender}
                onChange={(e)  => setFilterByGender(e.target.value)}
            >
                <option value="">All</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>
        </div>
        <br />
        <div>
            <label htmlFor="sortBy">Sort By: </label>{" "}
            <select id="sortBy"
                value={sortBy}
                onChange={(e)  => setSortBy(e.target.value)}
            >
                <option value="" disabled>Select: </option>
                <option value="marks">Marks</option>
                <option value="attendance">Attendance</option>
                <option value="name">Name</option>
            </select>
        </div>
        <br />
        <ul>
        {
            (filteredStudents.length > 0 ? filteredStudents : students).map((student) => (
                <li key={student._id}>{student.name} - {student.gender} - Marks: {student.marks} - Attendance: {student.attendance}</li>
            ))
        }
        </ul>
        </div>
    );
}