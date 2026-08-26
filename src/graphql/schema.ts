import { repoSchema } from "./repo/repo.schema.js";
import { rootSchema } from "./root.schema.js";
import { userSchema } from "./user/user.schema.js";

export const typeDefs = [
   rootSchema,userSchema,repoSchema
]