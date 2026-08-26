import { repoSchema } from "./repo/repo.schema.js";
import { userSchema } from "./user/user.schema.js";

export const typeDefs = [
    userSchema,repoSchema
]