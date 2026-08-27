import { ApolloServer } from "apollo-server";
import { AppDataSource } from "./config/db.config.js";
import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./resolvers/resolvers.js";
import { decodeAccessToken } from "./utils/token.js";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context:async({req})=>{
    const authHeader = req.headers.authorization

    const token = authHeader?.split(' ')[1];

    if(!token){
        return {
            userId:null
        }
    }

    const decode = await decodeAccessToken(token);

    if(!decode){
        return {
            userId:null
        } 
    }

    return {
        userId:decode?.id
    }

  }
})

AppDataSource.initialize().then(()=>{
    console.log("db is connected")
}).catch((err)=>{console.log(err)})

server.listen().then(({url})=>{
    console.log(`server is running at port:${url}`)
})