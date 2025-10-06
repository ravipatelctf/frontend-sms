
import { useSelector, useDispatch } from "react-redux";
import { addStudent } from "./studentsSlice";
import { useState } from "react";

export default function StudentForm() {
    const { students, status, error } = useSelector(state => state.students);
    const [student, setStudent] = useState({});

    const dispatch = useDispatch();

    const handleAddStudent = async (e) => {
        e.preventDefault();
        if (!student.gender) {
            return;
        }
        await dispatch(addStudent(student))
        setStudent({})
    }

    return (
        <div className="container">
        {status === "loading" && <p>Loading...</p>}
        {error && <p>An Error Occurred.</p>}
        <h2>Add Student</h2>
        <form onSubmit={(e) => handleAddStudent(e)}>
            <input type="text" value={student.name || ""} className="form-control" placeholder="Name" onChange={(e) => setStudent(pv => ({...pv, "name": e.target.value}))} required/>
            <br />
            <input type="number" value={student.age || ""} className="form-control" placeholder="Age" onChange={(e) => setStudent(pv => ({...pv, "age": parseInt(e.target.value)}))} required/>
            <br />
            <input type="number" value={student.attendance || ""} className="form-control" placeholder="Attendance" onChange={(e) => setStudent(pv => ({...pv, "attendance": parseInt(e.target.value)}))} required/>
            <br />
            <input type="number" value={student.marks || ""} className="form-control" placeholder="Marks" onChange={(e) => setStudent(pv => ({...pv, "marks": parseInt(e.target.value)}))} required/>
            <br />
            <input type="text" value={student.grade || ""} className="form-control" placeholder="Grade" onChange={(e) => setStudent(pv => ({...pv, "grade": e.target.value}))} required/>
            <br />
            <label htmlFor="gender" className="form-label">Select Gender:</label>{" "}
            <input name="gender" type="radio" checked={student.gender === "Male" ? true : false} value="Male" onChange={(e) => setStudent(pv => ({...pv, "gender": e.target.value}))}/> Male{" "}
            <input name="gender" type="radio" checked={student.gender === "Female" ? true : false} value="Female" onChange={(e) => setStudent(pv => ({...pv, "gender": e.target.value}))}/> Female
            <br />
            <button type="submit" className="btn btn-success">Add</button>
        </form>
        </div>
    );
}