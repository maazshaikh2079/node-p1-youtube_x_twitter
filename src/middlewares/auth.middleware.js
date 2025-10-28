import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";

export const verifyJWT = async (req, res, next) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(
        401,
        "log> No `token` assigned! Unauthorized request!"
      );
    }

    console.log("log> token:-");
    console.log(token);

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshToken"
    );

    if (!user) {
      // TODO: discuss about frontend
      throw new ApiError(401, "log> Invalid access token!");
    }

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(
      401,
      `log> Something went wrong in \`verifyJWT\`!\nlog> Error:\n${error?.message}`
    );
  }
};
