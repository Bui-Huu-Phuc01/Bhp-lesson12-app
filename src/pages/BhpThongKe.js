// src/pages/BhpThongKe.js
import { useStudents } from "../context/BhpStudentsContext";
import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, Legend } from "recharts";

export default function BhpThongKe() {
    const { students } = useStudents();

    // GPA trung bình
    const avgGpa = useMemo(() => {
        const valid = students.filter(s => !isNaN(Number(s.gpa)));
        if (valid.length === 0) return 0;
        return (valid.reduce((sum, s) => sum + Number(s.gpa), 0) / valid.length).toFixed(2);
    }, [students]);

    // Phân loại theo GPA
    const classify = useMemo(() => {
        let gioi = 0, kha = 0, tb = 0, yeu = 0;
        students.forEach(s => {
            const g = Number(s.gpa);
            if (isNaN(g)) return;
            if (g >= 3.2) gioi++;
            else if (g >= 2.5) kha++;
            else if (g >= 2.0) tb++;
            else yeu++;
        });
        return { gioi, kha, tb, yeu };
    }, [students]);

    // Top 5 GPA
    const top5 = useMemo(() =>
        [...students]
            .filter(s => !isNaN(Number(s.gpa)))
            .sort((a, b) => Number(b.gpa) - Number(a.gpa))
            .slice(0, 5),
        [students]
    );

    // Đếm theo trạng thái
    const byStatus = useMemo(() => {
        const map = {};
        students.forEach(s => {
            map[s.trangThai] = (map[s.trangThai] || 0) + 1;
        });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [students]);

    // Đếm theo ngành
    const byNganh = useMemo(() => {
        const map = {};
        students.forEach(s => {
            map[s.nganh] = (map[s.nganh] || 0) + 1;
        });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [students]);

    return (
        <div>
            <h2>📊 Thống kê sinh viên</h2>
            <p>Tổng số sinh viên: <b>{students.length}</b></p>
            <p>GPA trung bình: <b>{avgGpa}</b></p>

            <h3>🎓 Phân loại theo GPA</h3>
            <ul>
                <li>Giỏi (≥ 3.2): <b>{classify.gioi}</b></li>
                <li>Khá (2.5 - 3.19): <b>{classify.kha}</b></li>
                <li>Trung bình (2.0 - 2.49): <b>{classify.trungBinh}</b></li>
                <li>Yếu (&lt; 2.0): <b>{classify.yeu}</b></li>
            </ul>

            <h3>🏆 Top 5 sinh viên GPA cao nhất</h3>
            <ol>
                {top5.map(s => (
                    <li key={s.id}>{s.hoTen} — GPA {s.gpa}</li>
                ))}
            </ol>

            <h3>📌 Theo trạng thái</h3>
            <PieChart width={400} height={300}>
                <Pie data={byStatus} dataKey="value" nameKey="name" outerRadius={100}>
                    {byStatus.map((_, i) => (
                        <Cell key={i} fill={["#22c55e", "#f59e0b", "#3b82f6", "#ef4444"][i % 4]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>

            <h3>🏫 Theo ngành</h3>
            <BarChart width={500} height={300} data={byNganh}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
        </div>
    );
}
