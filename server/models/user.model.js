const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email already in use"],
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      set: (value) => (typeof value === "string" ? value : String(value ?? "")),
    },

    age: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const password =
    typeof this.password === "string"
      ? this.password
      : String(this.password ?? "");

  if (password.startsWith("$2")) {
    this.password = password;
    return;
  }

  this.password = await bcrypt.hash(password, 10);
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  const candidatePassword = String(enteredPassword ?? "");
  const storedPassword = String(this.password ?? "");

  if (!storedPassword) return false;

  if (storedPassword.startsWith("$2")) {
    return bcrypt.compare(candidatePassword, storedPassword);
  }

  return storedPassword === candidatePassword;
};

module.exports = mongoose.model("User", userSchema);
