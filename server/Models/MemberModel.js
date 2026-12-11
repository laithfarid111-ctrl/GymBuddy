
import mongoose from "mongoose";

const MemberSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  profilePic: {
    type: String,
  },
  //for the admin 
  role: {
    type: String,
    enum: ["member", "admin"],
    default: "member",
  },
});

const MemberModel = mongoose.model("userInfos", MemberSchema);

export default MemberModel;
