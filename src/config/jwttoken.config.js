import "dotenv/config";

const ACCESS_SECRET_KEY = process.env.ACCESS_TOKEN;
const REFRESH_SECRET_KEY = process.env.REFRESH_TOKEN;
const accessExpiry = '1m';
const refreshExpiry = '7d';
const cookieOptions = {
    httpOnly : true,
    maxAge : 7 * 24 * 60 * 60 * 1000
};

export default {
    ACCESS_SECRET_KEY,
    REFRESH_SECRET_KEY,
    accessExpiry,
    refreshExpiry,
    cookieOptions
};