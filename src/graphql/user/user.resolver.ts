import { AppDataSource } from "../../config/db.config.js";
import { userEntity } from "../../entities/User.Entity.js";
import { createUserService, getAllUsers, loginUserService } from "../../services/user.service.js";


export interface createUserType {
  name: string;
  email: string;
  password: string;
}

export const userResolver = {
  Query: {
    users:()=>{
        return getAllUsers();
    },
    getUserById: async () => {
      const userRepositroy = AppDataSource.getRepository(userEntity);

      const data = await userRepositroy.find();

      return data;
    },
  },

  Mutation: {
    createUser: async (_: any, args: createUserType) => {
      const ans = await createUserService(args.email, args.name, args.password);
      return ans;
    },
    loginUser:async (_:any,args:createUserType)=>{
        return loginUserService(args.email,args.password)
    }
  },
};
