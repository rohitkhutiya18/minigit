import { createCommitService } from "./commit.service.js";

export interface createCommitType {
  message: string;
  repoId: string;
}
export const commitResolver = {
  Query: {},
  Mutation: {
    createCommit: async (_: unknown, args: createCommitType, { userId }:{userId:string}) => {
      if (!userId) {
        throw new Error("unauthorized");
      }
      return await createCommitService(args.message, args.repoId, userId);
    },
  },
};
