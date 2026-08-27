import { AppDataSource } from "../config/db.config.js";
import { repoEntity } from "../entities/Repo.Entity.js";


const repoRepository = AppDataSource.getRepository(repoEntity)

export const findRepoById = async (id:string)=>{
  return await repoRepository.findOne({where:{id:id}})
} 

