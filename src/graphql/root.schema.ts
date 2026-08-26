import { gql } from "apollo-server-core";

export const rootSchema = gql`
  type Query{
     users:[User]
     getUserByEmail(email:String):User 

  }
` 