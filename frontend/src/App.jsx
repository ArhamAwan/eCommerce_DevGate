import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProductList from "./pages/admin/ProductList";
import ProductEdit from "./pages/admin/ProductEdit";
import OrderList from "./pages/admin/OrderList";
import CouponList from "./pages/admin/CouponList";
import CategoryList from "./pages/admin/CategoryList";
import CategoryEdit from "./pages/admin/CategoryEdit";
import UserList from "./pages/admin/UserList";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/order/:id" element={<Profile />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminRoute />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="product/create" element={<ProductEdit />} />
          <Route path="product/:id/edit" element={<ProductEdit />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="coupons" element={<CouponList />} />
          <Route path="categories" element={<CategoryList />} />
          <Route path="category/create" element={<CategoryEdit />} />
          <Route path="category/:id/edit" element={<CategoryEdit />} />
          <Route path="users" element={<UserList />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
