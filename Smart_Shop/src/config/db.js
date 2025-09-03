import mongoose from "mongoose";

export const conectDB = async ({ url }) => {
  try {
    mongoose.connect(url);
    console.log("Database Connect Successfull");
  } catch (error) {
    console.log("Databse Connection Failed", error.mongoose);
  }
};
