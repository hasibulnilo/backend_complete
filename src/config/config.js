import dotenv from 'dotenv';
dotenv.config();

const config = {
    port: process.env.PORT,
    mongo_url: process.env.MONGO_URL,
    jwt_secret: process.env.JWT_SECRET,
    jwt_expiration: process.env.JWT_EXPIRATION,
};

export default config;