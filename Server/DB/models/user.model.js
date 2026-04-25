import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const emailValidator = (email) => {
  let re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return re.test(email);
};

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "name must be found!"],
    minLength: [3, "name must be at least 3 characters long!"],
  },
  email: {
    type: String,
    required: [true, "email must be found!"],
    unique: true,
    validate: [emailValidator, "email is not valid!"],
  },
  password: {
    type: String,
    required: [true, "password must be found!"],
    minLength: [6, "password must be at least 6 characters long!"],
  },
  role: {
    type: String,
    enum: ["student", "teacher", "admin"],
    default: "student",
    required: [true, "role must be found!"],
  },
}, { timestamps: true })

userSchema.pre("save", function () {
  if (!this.isModified("password")) return;

  console.log("pass before hash: ", this.password)
  
  this.password = bcrypt.hashSync(this.password, 10);
  
  console.log("pass after hash:", this.password)
})

userSchema.methods.isPassMatch = async function (pass) {
  const isMatch = await bcrypt.compare(pass, this.password);
  return isMatch;
}

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
