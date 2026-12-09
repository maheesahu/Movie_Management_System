import bcrypt from "bcrypt";
import "dotenv/config";

const SALT_VALUE = Number(process.env.SALT_VALUE) || 10;

export function hashPasswordFunc(password) {

    return bcrypt.hash(password, SALT_VALUE);

};

export function verifyPasswordFunc(password, hashPass) {

    return bcrypt.compare(password, hashPass);

};