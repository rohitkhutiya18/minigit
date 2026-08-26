import { userResolver } from "../graphql/user/user.resolver.js";
import { type createUserType } from "../graphql/user/user.resolver.js";
export const resolvers = {
  Query: { 
    ...userResolver.Query
 },
 Mutation:{
  ...userResolver.Mutation
 }
};
