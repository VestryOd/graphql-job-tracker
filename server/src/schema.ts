export const typeDefs = `#graphql
   enum ApplicationStatus {
     APPLIED
     INTERVIEW
     OFFER
     REJECTED
   }     

  type Application {
    id: ID!
    company: String!
    position: String!
    status: ApplicationStatus!
    createdAt: String!
  }

  type Query {
    applications: [Application!]!
    application(id: ID!): Application
  }

  type Mutation {
    _placeholder: Boolean
  }
`;
