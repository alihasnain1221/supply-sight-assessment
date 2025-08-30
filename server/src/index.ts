import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import cors from 'cors';
import { typeDefs } from './schema/schema';
import { resolvers } from './resolvers';

async function startServer() {
  const app = express();
  
  // Enable CORS
  app.use(cors());
  
  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      // Add any context you need here
      return { req };
    },
    formatError: (error) => {
      // Customize error formatting
      console.error('GraphQL Error:', error);
      return {
        message: error.message,
        code: error.extensions?.code || 'INTERNAL_SERVER_ERROR',
        path: error.path
      };
    },
    plugins: [
      // Add Apollo Server plugins if needed
    ]
  });

  // Start the server
  await server.start();
  
  // Apply middleware
  server.applyMiddleware({ 
    app: app as any, 
    path: '/graphql',
    cors: false // We're handling CORS with express-cors
  });

  const PORT = process.env.PORT || 4000;
  
  app.listen(PORT, () => {
    
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
