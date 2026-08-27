export const commitSchema = `#graphql
    type Commit {
      id:String
      message:String
      repo:Repo
      author:User
      createdAt:String
    }
`;
