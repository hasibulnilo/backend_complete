import jwt from "jsonwebtoken";
import config from "../config/config.js";

const generateToken = (userId) => {
    return jwt.sign({ userId }, config.jwt_secret, {
        expiresIn: config.jwt_expiration,
    });
};


export default generateToken;