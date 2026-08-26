import { AppDataSource } from "../../config/db.config.js"
import { repoEntity } from "../../entities/Repo.Entity.js"

const repoRepository = AppDataSource.getRepository(repoEntity)
export const resolver = {
    Query:{
        allRepos:async()=>{
              return await repoRepository.find()
        }
    }
}