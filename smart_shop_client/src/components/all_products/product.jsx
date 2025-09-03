"use client";

import React, {useEffect, useState } from "react";
import Card from "../product_card/card";
import axios from "axios";

function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/product/product_fiend"
        );
        setProducts(response.data.data);
      } catch (error) {
        console.log("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);
  console.log(products)

  return (
    <>
      <div className="py-5 lg:px-20">
        <h1 className="text-center text-2xl font-semibold font-sans py-4">
          This is our all products
        </h1>
        <div>
          <div className="grid grid-cols-2 lg:grid-cols-4 space-x-3 space-y-3 ">
            {products.map((p) => (
              <Card key={p._id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
