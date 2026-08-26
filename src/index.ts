import { ApolloServer } from "apollo-server";
import { AppDataSource } from "./config/db.config.js";
import { userResolver } from "./graphql/user/user.resolver.js";
import { typeDefs } from "./graphql/schema.js";

const server = new ApolloServer({
  typeDefs,
  resolvers:userResolver
})

AppDataSource.initialize().then(()=>{
    console.log("db is connected")
}).catch((err)=>{console.log(err)})

server.listen().then(({url})=>{
    console.log(`server is running at port:${url}`)
})