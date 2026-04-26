import React from "react";
import { Route, Routes } from "react-router-dom";
import DefaultLayout from "./layout/DefaultLayout";
import Home from "./pages/home/home";
import Product from "./pages/Products/Product";
import ProductDetail from "./pages/Products/ProductDetails";
import AboutUs from "./pages/AboutUs";

const Router = () => {
  return (
    <div>
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
  
          <Route path="/products" element={<Product />} />
          <Route path="/shop" element={<Product />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
    </div>
  );
};

export default Router;
