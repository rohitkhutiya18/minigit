import { getRepoByIdService } from "../repo/repo.service.js";
import { createCommentService } from "./comment.service.js";

export interface createCommentType {
  message: string;
  repoId: string;
  issueId: string;
  parentCommentId: string;
}
export const commentResolver = {
  Query: {},
  Mutation: {
    createCommentService: async (
      _: unknown,
      args: createCommentType,
      { userId }: { userId: string },
    ) => {
      if (!userId) {
        throw new Error("forbidden");
      }

      return createCommentService(
        args.message,
        args.repoId,
        args.issueId,
        userId,
        args.parentCommentId,
      );
    },
    getRepoById:async function (_:unknown,{repoId}:{repoId:string}) {
         return getRepoByIdService(repoId);
    }
  },
};
