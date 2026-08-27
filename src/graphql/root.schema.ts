import { gql } from "apollo-server-core";

export const rootSchema = gql`
  type Query {
    users: [User]
    getUserByEmail(email: String): User
    getUserById: User

    repos: [Repo]
     getRepoById(repoId: String): Repo
    allRepos: [Repo]

    getAllIssues: [Issue]
  }
  type Mutation {
    createUser(name: String, email: String, password: String): User
    loginUser(email: String, password: String): User

    createRepository(title: String, description: String): Repo
  
    createCommit(message: String, repoId: String): Commit

    createIssue(title: String, description: String, repoId: String): Issue
    updateIssue(issueId: String): Issue
  }
`;
