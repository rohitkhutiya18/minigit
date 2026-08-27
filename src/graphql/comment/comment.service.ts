import { AppDataSource } from "../../config/db.config.js";
import { commentEntity } from "../../entities/Comment.Entity.js";
import { findUserByUserId } from "../../repository/user.repository.js";

const commentRepository = AppDataSource.getRepository(commentEntity);

export const createCommentService = async (
  message: string,
  repoId: string,
  issueId: string,
  userId: string,
  parentCommentId: string,
) => {
  const isUserExist = await findUserByUserId(userId);

  if (!isUserExist) {
    throw new Error("user not found");
  }

  const createNewComment = commentRepository.create({
    message,
    user: { id: userId },
  });

  if (parentCommentId) {
    const parentComment = { id: parentCommentId };
    Object.assign(createNewComment, parentComment);
  }

  if (issueId) {
    const issue = { id: issueId };
    Object.assign(createNewComment, issue);
  }

  if (repoId) {
    const repo = { id: repoId };
    Object.assign(createNewComment, repo);
  }

  await commentRepository.save(createNewComment);
  return createNewComment;
};
