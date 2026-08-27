import { AppDataSource } from "../config/db.config.js";
import { userEntity } from "../entities/User.Entity.js";

const userRepository = AppDataSource.getRepository(userEntity)

export const findUserByEmail = async (email: string) =>{
    const exist = await userRepository.findOne({ where: { email: email } });
    return exist;
  }

export const findUserByUserId = async (id:string)=>{
  return await userRepository.findOne({where:{id:id}})
} 

