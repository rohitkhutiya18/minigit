import { ApolloServer } from "apollo-server";
import { AppDataSource } from "./config/db.config.js";
import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./resolvers/resolvers.js";

const server = new ApolloServer({
  typeDefs,
  resolvers
})

AppDataSource.initialize().then(()=>{
    console.log("db is connected")
}).catch((err)=>{console.log(err)})

server.listen().then(({url})=>{
    console.log(`server is running at port:${url}`)
})