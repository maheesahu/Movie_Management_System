import { verifyAccessToken } from "../utils/tokens/token.js";

const authenticate = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            message : "Unauthorized : No Token Provided"
        });
    }

    const token = authHeader.split(' ')[1];

    try{

        const decoded = verifyAccessToken(token);

        if (decoded.tokenType !== "access") {
            return res.status(401).json({
                success: false,
                message: "Invalid access token"
            });
        }

        req.user = decoded;
        next();

    } catch (error){

        const err = new Error("Forbidden: Invalid or Expired Token");
        res.statusCode = 403;

        next(err);

    }

};

export default authenticate;