export const commentSchema = `#graphql
   type Comment{
   id:ID
   message:String
   repo:Repo
   issue:Issue
   user:User
   parentComment:Comment
   }
`;
