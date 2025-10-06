
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const baseUrl = "https://redux-assignment-five.vercel.app";
// const baseUrl = "http://localhost:3000";

export const fetchStudents = createAsyncThunk("students/fetchStudents", async () => {
    const response = await axios.get(`${baseUrl}/students`);
    return response.data;
})

export const addStudent = createAsyncThunk("students/addStudent", async (studentJSONObj) => {
    const response = await axios.post(`${baseUrl}/students`,
        studentJSONObj,
        {
            headers: {
                'Content-Type': 'application/json'
        }
    })
    return response.data;
})

export const updateStudent = createAsyncThunk("students/updateStudent", async ({studentId, student}) => {
    const response = await axios.put(`${baseUrl}/students/${studentId}`,
        student,
        {
            headers: {
                'Content-Type': 'application/json'
        }
    })
    return response.data;
})

export const removeStudent = createAsyncThunk("students/removeStudents", async (studentId) => {
    const response = await axios.delete(`${baseUrl}/students/${studentId}`);
    return response.data;
})

export const studentsSlice = createSlice({
    name: "students",
    initialState: {
        students: [],
        status: "idle",
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchStudents.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(fetchStudents.fulfilled, (state, action) => {
            state.status = "success"
            state.students = action.payload
        })
        builder.addCase(fetchStudents.rejected, (state, action) => {
            state.status = "error"
            state.error = action.payload
        })
        
        builder.addCase(addStudent.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(addStudent.fulfilled, (state, action) => {
            state.status = "success"
            state.students = [...state.students, action.payload]
        })
        builder.addCase(addStudent.rejected, (state, action) => {
            state.status = "error"
            state.error = action.payload
        })

        builder.addCase(updateStudent.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(updateStudent.fulfilled, (state, action) => {
            state.status = "success"
        })
        builder.addCase(updateStudent.rejected, (state, action) => {
            state.status = "error"
            state.error = action.payload
        })

        builder.addCase(removeStudent.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(removeStudent.fulfilled, (state, action) => {
            state.status = "success"
        })
        builder.addCase(removeStudent.rejected, (state, action) => {
            state.status = "error"
            state.error = action.payload
        })
    }
});

export const { likeButtonPressed } = studentsSlice.actions;

export default studentsSlice.reducer;