
import { useSelector, useDispatch } from "react-redux";
import { fetchStudents, removeStudent, updateStudent } from "./studentsSlice";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function StudentDetails() {
    const [refresh, setRefresh] = useState(0);
    const { students, status, error } = useSelector(state => state.students);
    const [editMode, setEditMode] = useState(null);
    const {studentId} = useParams();
    const targetStudent = students.find(student => student._id === studentId);
    const [student, setStudent] = useState({});

    
    useEffect(() => {
        if (targetStudent) {
            setStudent({
                "name": targetStudent.name,
                "age": targetStudent.age,
                "grade": targetStudent.grade
            });
        }
    }, [targetStudent]);


    const navigate = useNavigate();
    
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchStudents());
    }, [refresh]);

    

    async function handleStudentDelete(studentId) {
        await dispatch(removeStudent(studentId))
        navigate("/students")
        setRefresh(pv => pv + 1)
    }

    async function handleStudentUpdate(studentId) {
        await dispatch(updateStudent({studentId, student}))
        setEditMode(false);
        setRefresh(pv => pv + 1)
    }

    return (
        <div className="container py-4">
            {error && <p>An Error Occurred.</p>}

            <h2 className="fw-bold">Student Details</h2>
            {
                !editMode ? (
                    <div>
                    <p><strong>Name: </strong>{targetStudent?.name}</p>
                    <p><strong>Age: </strong>{targetStudent?.age}</p>
                    <p><strong>Grade: </strong>{targetStudent?.grade}</p>
                    <p><strong>Marks: </strong>{targetStudent?.marks}</p>
                    <p><strong>Attendance: </strong>{targetStudent?.attendance}</p>
                    <p><strong>Gender: </strong>{targetStudent?.gender}</p>

                    <div className="d-flex gap-2">
                        <button className="btn btn-warning" onClick={(e) => setEditMode(true)}>Edit</button>
                        <button className="btn btn-danger" onClick={() => handleStudentDelete(targetStudent._id)}>Delete</button>
                    </div>
                    </div>
                ) : (
                    <div>
                        <input type="text" value={student["name"] || ""} className="form-control" placeholder="Name" onChange={(e) => setStudent(pv => ({...pv, "name": e.target.value}))} required/>
                        <br />
                        <input type="number" value={student["age"] || ""} className="form-control" placeholder="Age" onChange={(e) => setStudent(pv => ({...pv, "age": parseInt(e.target.value)}))} required/>
                        <br />
                        <input type="text" value={student["grade"] || ""} className="form-control" placeholder="Grade" onChange={(e) => setStudent(pv => ({...pv, "grade": e.target.value}))} required/>
                        <br />
                        <label htmlFor="gender" className="form-label">Select Gender:</label>{" "}
                        <input name="gender" type="radio" checked={student["gender"] === "Male" ? true : false} value="Male" onChange={(e) => setStudent(pv => ({...pv, "gender": e.target.value}))}/> Male{" "}
                        <input name="gender" type="radio" checked={student["gender"] === "Female" ? true : false} value="Female" onChange={(e) => setStudent(pv => ({...pv, "gender": e.target.value}))}/> Female
                        <br />
                        <input type="number" value={student["attendance"] || ""} className="form-control" placeholder="Attendance" onChange={(e) => setStudent(pv => ({...pv, "attendance": parseInt(e.target.value)}))} required/>
                        <br />
                        <input type="number" value={student["marks"] || ""} className="form-control" placeholder="Marks" onChange={(e) => setStudent(pv => ({...pv, "marks": parseInt(e.target.value)}))} required/>
                        <br />
                        <button onClick={() => handleStudentUpdate(targetStudent._id)} type="submit" className="btn btn-success">Update</button>
                    </div>
                )
            }
        </div>
    );
}

