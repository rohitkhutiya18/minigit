export const repoSchema = `#graphql
 type Repo {
   id:ID!
   title:String
   description:String
   createdAt:String
   owner:User  
   comments:[Comment]
 }
`;
