import { commitResolver } from "../graphql/commit/commit.resolver.js";
import { issueResolver } from "../graphql/issue/issue.resolver.js";
import { repoResolver } from "../graphql/repo/repo.resovler.js";
import { userResolver } from "../graphql/user/user.resolver.js";
import { type createUserType } from "../graphql/user/user.resolver.js";

export const resolvers = {
  Query: { 
    ...userResolver.Query,
    ...repoResolver.Query,
    ...commitResolver.Query,
    ...issueResolver.Query,
    ...commitResolver.Query
 },
 Mutation:{
  ...userResolver.Mutation,
  ...repoResolver.Mutation,
  ...commitResolver.Mutation,
  ...issueResolver.Mutation,
  ...commitResolver.Mutation
 }
};
