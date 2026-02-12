import bcrypt from "bcrypt";
import User from "../models/user.js";
import Member from "../models/members.js"
import jwt from "jsonwebtoken";

export const createUser = async (data) => {
  //const { confirmPassword, ...cleanData } = data;
  const hashed = await bcrypt.hash(data.password, 10);
  const userDoc = await User.create({
    ...data,
    password: hashed,
  });

  const user = await User.findById(userDoc._id)
    .populate("member", "id name lastName")  
    .populate("church", "name");   
  
  return {
    user: {
      id: user._id,
      userName: user.userName,
      type: user.type,

      member: user.member
        ? {
            id: user.member._id,
            name: user.member.name,
            lastName: user.member.lastName,
          }
        : null,

      church: user.church
        ? {
            id: user.church._id,
            name: user.church.name,
          }
        : null,
    },
  };
};

export const loginUser = async ({ userName, password }) => {
  // //const user = await User.findOne({ userName }).populate("userName");
  // const user = await User.findOne({ userName })
  // .populate("userName")   // popular campo userName
  // .populate("church");    // popular campo church
  const user = await User.findOne({ userName });

  if (!user) {
    throw new Error("Credenciales inválidas");
  }

  const isMatch = bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Credenciales inválidas");
  }

  const token = jwt.sign(
    {
      id: user._id,
      type: user.type,
      church: user.church._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user._id,
      userName: user.userName,
      church: user.church,
      type: user.type,
    },
  };
};



