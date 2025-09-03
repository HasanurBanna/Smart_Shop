"use client";

import axios, { Axios } from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const ProductCreate = () => {
  const [uploading, setUploading] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmitData = async (data) => {
    setUploading(true);

    // Prepare image upload
    const imageFile = data.image[0];
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      // Upload image to imgbb
      const res = await axios.post(
        "https://api.imgbb.com/1/upload?key=a0dba4febecec407cdfe2b63d2187e23",
        formData
      );

      const imageUrl = res?.data?.data?.url;

      const productData = {
        name: data?.name,
        price: parseFloat(data.price),
        image: imageUrl,
        category: data.category,
        description: data.description,
      };
      console.log(productData);
      await axios.post(
        "http://localhost:5000/api/product/product_create",
        productData
      );

      alert("Product Create Successfull");
      reset();
    } catch (error) {
      console.error("image upload or submission failed", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <div className="h-screen flex justify-center items-center">
        <div className="w-full mx-auto max-w-2xl bg-white border-2 border-violet-500 p-4 rounded-2xl">
          <h1 className="text-2xl font-semibold text-violet-500 font-sans py-3 uppercase text-center">
            Add New Product
          </h1>
          <form onSubmit={handleSubmit(onSubmitData)}>
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-2 w-full">
                <label>Name:</label>
                <input
                  type="text"
                  id="name"
                  {...register("name", { required: true })}
                  className="w-full border border-violet-500 p-2 rounded-xl focus:outline-violet-600 "
                />
                {errors.name && <p>Name is required</p>}
              </div>

              <div className="flex flex-col space-y-2 w-full">
                <label>Price:</label>
                <input
                  type="number"
                  id="price"
                  {...register("price", { required: true })}
                  className="w-full border border-violet-500 p-2 rounded-xl focus:outline-violet-600"
                />
                {errors.price && <p>Price is required</p>}
              </div>
              <div className="flex flex-col space-y-2 w-full">
                <label>Image:</label>
                <input
                  type="file"
                  id="image"
                  accept="image/*"
                  {...register("image", { required: true })}
                  className="w-full py-2 px-4 rounded-xl cursor-pointer text-white font-sans transition-all delay-150 bg-violet-500 hover:bg-violet-600"
                />
                {errors.image && <p>Image is required</p>}
              </div>
              <div className="flex flex-col space-y-2 w-full">
                <label>Category:</label>
                <input
                  type="text"
                  id="category"
                  {...register("category", { required: true })}
                  className="w-full border border-violet-500 p-2 rounded-xl focus:outline-violet-600"
                />
                {errors.category && <p>Category is required</p>}
              </div>
              <div className="flex flex-col space-y-2 w-full">
                <label>Description:</label>
                <textarea
                  type="description"
                  id="description"
                  {...register("description", { required: true })}
                  className="w-full border border-violet-500 p-2 rounded-xl focus:outline-violet-600"
                />
                {errors.description && <p>Description is required</p>}
              </div>

              <div className="w-sm mx-auto pt-5">
                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full border p-2 rounded-xl bg-violet-500 hover:bg-violet-600 text-white font-semibold font-serif transition-all delay-150"
                >
                  {uploading ? "Uploading" : "Add Product"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ProductCreate;
