// src/BhpApp.js
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StudentsProvider } from './context/BhpStudentsContext';
import BhpNav from './components/BhpNav';
import BhpHome from './pages/BhpHome';
import BhpStudentSearch from './pages/BhpStudentSearch';
import BhpStudentList from './pages/BhpStudentList';
import BhpStudentDetail from './pages/BhpStudentDetail';
import BhpThongKe from './pages/BhpThongKe'; // ✅ import trang thống kê

export default function BhpApp() {
  return (
    <BrowserRouter>
      <StudentsProvider>
        <div className="container">
          <h1>React Hooks + Router + MockAPI (BHP)</h1>
          <BhpNav />
          <Routes>
            {/* Trang chủ */}
            <Route path="/" element={<BhpHome />} />

            {/* Tra cứu */}
            <Route path="/tra-cuu-sinh-vien" element={<BhpStudentSearch />} />

            {/* Danh sách */}
            <Route path="/danh-sach-sinh-vien" element={<BhpStudentList />} />

            {/* Thống kê ✅ */}
            <Route path="/thong-ke" element={<BhpThongKe />} />

            {/* Thêm mới */}
            <Route path="/sinh-vien/new" element={<BhpStudentDetail />} />

            {/* Xem/Sửa theo mã SV */}
            <Route path="/sinh-vien/:masv" element={<BhpStudentDetail />} />

            {/* Redirect từ link cũ */}
            <Route
              path="/thong-tin-sinh-vien"
              element={<Navigate to="/tra-cuu-sinh-vien" replace />}
            />

            {/* Nếu không khớp route nào thì về Trang chủ */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </StudentsProvider>
    </BrowserRouter>
  );
}
