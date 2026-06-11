import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import Home from '../pages/Home';
import Books from '../pages/Books';
import BookDetail from '../pages/BookDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';
import About from '../pages/About';
import MyOrders from '../pages/MyOrders';
import Dashboard from '../pages/admin/Dashboard';
import Categories from '../pages/admin/Categories';
import BooksAdmin from '../pages/admin/BooksAdmin';
import VerifyPayments from '../pages/admin/VerifyPayments';
import Sales from '../pages/admin/Sales';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/my-orders" element={<MyOrders />} />
      </Route>
      
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/categories" element={<Categories />} />
        <Route path="/admin/books" element={<BooksAdmin />} />
        <Route path="/admin/verify-payments" element={<VerifyPayments />} />
        <Route path="/admin/sales" element={<Sales />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;