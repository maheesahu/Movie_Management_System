import User from "../models/user.model.js";
import { hashPasswordFunc, verifyPasswordFunc } from "../utils/password/password.js";
import jwttokenConfig from "../config/jwttoken.config.js";
import { createAndSaveTokens, rotateRefreshToken, revokeToken } from "../services/token.service.js";

export const registerUser = async (req, res, next) => {

    try{

        const { name, username, email, password } = req.validatedData;

        const hashPassword = await hashPasswordFunc(password);

        await User.create({ name, username, email, hashPassword });

        res.status(201).json({
            success : true,
            message : "User registered Successfully",
            user : {
                name : name,
                username : username,
                email : email
            }
        });

    } catch (error){

        next(error);

    }

};

export const loginUser = async (req, res, next) => {

    try{

        const { email, password } = req.validatedData;

        const user = await User.findOne({email: email.toLowerCase()});

        if(!user){

            return res.status(401).json({
                success : false,
                message : "Invalid Email or Password"
            });

        }

        const isPasswordValid = await verifyPasswordFunc(password, user.hashPassword);

        if(!isPasswordValid){

            return res.status(401).json({
                success : false,
                message : "Invalid Email or Password"
            });

        }

        const userPayload = {
            id : user._id,
            email : user.email
        };

        const { access_token, refresh_token } = await createAndSaveTokens(userPayload);

        res.cookie('refreshToken', refresh_token, jwttokenConfig.cookieOptions);

        res.status(200).json({
            success : true,
            accessToken : access_token
        });

    } catch (error) {

        next(error);

    }

};

export const refreshUser = async (req, res, next) => {

    try{

        const oldRefreshToken = req.cookies?.refreshToken;

        if(!oldRefreshToken){
            return res.status(401).json({
                message: 'Refresh Token missing' 
            });
        }

        const tokens = await rotateRefreshToken(oldRefreshToken);

        res.cookie('refreshToken', tokens.refresh_token, jwttokenConfig.cookieOptions);

        return res.status(200).json({
            accessToken : tokens.access_token
        });

    } catch (error){

        res.clearCookie('refreshToken', jwttokenConfig.cookieOptions);

        const err = new Error(error.message);
        res.status = 403;

        next(err);
    }

};

export const logoutUser = async (req, res, next) => {

    try{
        const refreshToken = req.cookies?.refreshToken;

        if(refreshToken){
            await revokeToken(refreshToken);
        }

        res.clearCookie('refreshToken', jwttokenConfig.cookieOptions);

        return res.status(200).json({
            message: "Logged Out Successfully"
        });
        
    } catch (error) {
        return next(error);
    }

};