import jwt from "jsonwebtoken";
import jwttokenConfig from "../../config/jwttoken.config.js";

export const generateTokens = (payload) => {

    const accessToken = jwt.sign(
        {...payload,
            tokenType : "access"
        },
        jwttokenConfig.ACCESS_SECRET_KEY,
        {
            expiresIn : jwttokenConfig.accessExpiry
        }
    );

    const refreshToken = jwt.sign(
        {...payload,
            tokenType : "refresh"
        },
        jwttokenConfig.REFRESH_SECRET_KEY,
        {
            expiresIn : jwttokenConfig.refreshExpiry
        }
    );

    return {
        accessToken, refreshToken
    };

};

export const verifyAccessToken = (token) => {
    return jwt.verify(token, jwttokenConfig.ACCESS_SECRET_KEY);
};

export const verifyRefreshToken = (token) => {
    return jwt.verify(token, jwttokenConfig.REFRESH_SECRET_KEY);
};