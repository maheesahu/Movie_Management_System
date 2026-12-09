import { generateTokens, verifyRefreshToken } from "../utils/tokens/token.js";
import RefreshToken from "../models/refreshToken.model.js"

export const createAndSaveTokens = async (userPayload) => {

    const { accessToken: access_token, refreshToken: refresh_token } = generateTokens(userPayload);
    
    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + sevenDaysInMs);

    await RefreshToken.create({
        token : refresh_token,
        userId : userPayload.id,
        expiresAt
    });

    return { access_token, refresh_token};

};

export const rotateRefreshToken = async (oldToken) => {

    const decoded = verifyRefreshToken(oldToken);

    const storedToken = await RefreshToken.findOneAndDelete({
        token: oldToken
    });

    if (!storedToken) {
        throw new Error("Invalid or reused refresh token");
    }

    const { iat, exp, ...userPayload } = decoded;

    return await createAndSaveTokens(userPayload);

};

export const revokeToken = async (token) => {

    await RefreshToken.deleteOne({ token });

};