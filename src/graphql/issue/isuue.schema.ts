export const issueSchema = `#graphql
enum issueStatus{
   OPEN
   CLOSE
}

type Issue {
    id:String
    title:String
    status:issueStatus,
    description:String
    repo:Repo
    author:User
    createdAt:String
  }
`;