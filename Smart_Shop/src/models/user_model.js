import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^(?!.*\.\.)[a-z0-9](?:[a-z0-9._+]{0,62}[a-z0-9])?@gmail\.com$/,
        "Please provide a valid @gmail.com address",
      ],
    },
    password: {
      type: String,
      required: true,
      validate: {
        validator: (v) =>
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s])[^\s]{8,64}$/.test(v),
        message:
          "Password must be 8–64 chars with upper, lower, number & symbol, and no spaces.",
      },
    },
    address: {
      type: String,
    },
    phone: {
      type: String,
      default: "01*********",
    },
  },
  { timestamps: true }
);

const User = model("User", userSchema);
export default User;
