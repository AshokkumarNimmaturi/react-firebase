import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import ProductList from "./components/ProductList";
import CreateProduct from "./components/CreateProduct";
import EditProduct from "./components/EditProduct";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <NavBar /> {/* Always visible */}
      <div className="container mt-4">
        <Routes>
          {/* Redirect root to /list so initial load shows ProductList */}
          <Route path="/" element={<Navigate to="/list" replace />} />

          <Route path="/list" element={<ProductList />} />
          <Route path="/create" element={<CreateProduct />} />
          <Route path="/edit/:id" element={<EditProduct />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
