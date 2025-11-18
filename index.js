require('dotenv').config();

const {ApolloServer} = require("apollo-server");
const typeDefs = require("./schemas/tasks_schema");
const resolvers = require("./controllers/tasks_controller");

const server = new ApolloServer({typeDefs, resolvers});

server.listen().then(({url}) => {
    console.log('servidor de GraphQL ejecutandose en: ' + url)
})