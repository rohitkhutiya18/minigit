import { gql } from "apollo-server-core";

export const userSchema = `#graphql
  type User {
    id:ID!
    name:String
    email:String
    refreshToken:String
    accessToken:String
  }    
`;


// type Repo{
// id:ID!
// description:String
// title:String
// }
//
// type Query{
// users:[User]
// getUserById:User
// repos:[Repo]
// getRepoById:Repo
// }
//
//  type Mutation{
//     createUser(name:String,email:String,password:String):User
//     loginUser(email:String,password:String):User
//   }
