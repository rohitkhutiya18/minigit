export const repoSchema = `#graphql
 type Repo {
   id:ID!
   name:String
   description:String
   createdAt:String
   owner:User  
 }

 type repository {
    owner:User
 }

 type Query{
    allRepos:[Repo]
 }

` 