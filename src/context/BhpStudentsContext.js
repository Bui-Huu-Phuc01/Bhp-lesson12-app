// src/context/BhpStudentsContext.js
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const StudentsContext = createContext();
const BASE_URL = "https://68d35225cc7017eec5468d2e.mockapi.io/api/v1";
const RESOURCE = "quanlysinhvien";  // nếu tên resource của bạn là "quanlysinhvien"

export function StudentsProvider({ children }) {
    const [students, setStudents] = useState([]);

    // load danh sách khi mount
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/${RESOURCE}`);
            setStudents(res.data);
        } catch (err) {
            console.error("Lỗi load sinh viên:", err);
        }
    };

    const addStudent = async (student) => {
        try {
            const res = await axios.post(`${BASE_URL}/${RESOURCE}`, student);
            setStudents((prev) => [...prev, res.data]);
        } catch (err) {
            console.error("Lỗi thêm sinh viên:", err);
            throw err;
        }
    };

    const updateStudent = async (id, newData) => {
        try {
            const res = await axios.put(`${BASE_URL}/${RESOURCE}/${id}`, newData);
            setStudents((prev) =>
                prev.map((s) => (s.id === id ? res.data : s))
            );
        } catch (err) {
            console.error("Lỗi cập nhật sinh viên:", err);
            throw err;
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(`${BASE_URL}/${RESOURCE}/${id}`);
            setStudents((prev) => prev.filter((s) => s.id !== id));
        } catch (err) {
            console.error("Lỗi xóa sinh viên:", err);
            throw err;
        }
    };

    const getById = (id) => {
        return students.find((s) => s.id === id) || null;
    };

    return (
        <StudentsContext.Provider
            value={{
                students,
                fetchStudents,
                addStudent,
                updateStudent,
                deleteStudent,
                getById,
            }}
        >
            {children}
        </StudentsContext.Provider>
    );
}

export function useStudents() {
    return useContext(StudentsContext);
}
