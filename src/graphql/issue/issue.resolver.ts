import {
  createIssueService,
  getAllIssueService,
  updateIssueService,
} from "./issue.service.js";

export interface createIssueType {
  description: string;
  title: string;
  repoId: string;
  status: ["OPEN", "CLOSE"];
}
export const issueResolver = {
  Query: {
    getAllIssues: async () => {
      return getAllIssueService();
    },
  },
  Mutation: {
    createIssue: async (
      _: unknown,
      args: createIssueType,
      { userId }: { userId: string },
    ) => {
      if (!userId) {
        throw new Error("forbidden");
      }
      return createIssueService(
        args.title,
        args.description,
        args.repoId,
        userId,
      );
    },
    updateIssue: async (
      _: unknown,
      args: { issueId: string },
      { userId }: { userId: string },
    ) => {
      if (!userId) {
        throw new Error("forbidden");
      }
      return updateIssueService(args.issueId);
    },
  },
};
