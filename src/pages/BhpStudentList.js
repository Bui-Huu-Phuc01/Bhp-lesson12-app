// src/pages/BhpStudentList.js
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useStudents } from "../context/BhpStudentsContext";

export default function BhpStudentList() {
    const { students, fetchStudents, deleteStudent } = useStudents();

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    return (
        <div>
            <h2>Danh sách sinh viên</h2>
            <Link to="/sinh-vien/new">➕ Thêm mới</Link>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
                <thead>
                    <tr>
                        <th>Mã SV</th>
                        <th>Họ tên</th>
                        <th>Lớp</th>
                        <th>Ngành</th>
                        <th>GPA</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((sv) => (
                        <tr key={sv.id} style={{ borderTop: "1px solid #eee" }}>
                            <td>{sv.maSV}</td>
                            <td>{sv.hoTen}</td>
                            <td>{sv.lop}</td>
                            <td>{sv.nganh}</td>
                            <td>{sv.gpa}</td>
                            <td>{sv.trangThai}</td>
                            <td>
                                <Link to={`/sinh-vien/${sv.id}`} style={{ marginRight: 8 }}>
                                    Sửa
                                </Link>
                                <button onClick={() => deleteStudent(sv.id)}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                    {students.length === 0 && (
                        <tr>
                            <td colSpan={7} style={{ textAlign: "center", padding: 16 }}>
                                Không có dữ liệu
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
