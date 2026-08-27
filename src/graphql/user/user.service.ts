import bcrypt from "bcryptjs"
import { AppDataSource } from "../../config/db.config.js"
import { userEntity } from "../../entities/User.Entity.js"
import { findUserByEmail } from "../../repository/user.repository.js"
import {  accessTokenFunction, refreshTokenFunction } from "../../utils/token.js"

const userRepository = AppDataSource.getRepository(userEntity)
export const createUserService = async function (email:string,name:string,password:string) {
    const exist = await findUserByEmail(email);

    if(exist){
        throw new Error("user already exist");
    }
    
    const addUser = userRepository.create({
        email,name,password    })

        await userRepository.save(addUser)

        return addUser;
}

export const loginUserService = async function (email:string,password:string) {
    const isExist = await findUserByEmail(email);

    if(!isExist){
        throw new Error("user not exist");
    }

    const camparePassword = await bcrypt.compareSync(password,isExist.password);
    if(!camparePassword){
        throw new Error("invalid credientials");
    }
   
    const accessToken = await accessTokenFunction(isExist.id)
    const refreshToken = await refreshTokenFunction(isExist.id);

    isExist.refreshToken = refreshToken;
    await userRepository.save(isExist);

    return {name:isExist.name,email:isExist.email,id:isExist.id,refreshToken,accessToken}
}

export const getAllUsers = async function () {
    return await userRepository.find();
} 