import { AppDataSource } from "../../config/db.config.js";
import { issueEntity } from "../../entities/Issue.Entity.js";
import { findRepoById } from "../../repository/repo.repository.js";
import { findUserByUserId } from "../../repository/user.repository.js";

const issueRepository = AppDataSource.getRepository(issueEntity);

export const createIssueService = async function (
  title: string,
  description: string,
  repoId: string,
  userId: string,
) {
  const isExist = await findUserByUserId(userId);
  if (!isExist) {
    throw new Error("user not found");
  }

  const isRepoExist = await findRepoById(repoId);
  if (!isRepoExist) {
    throw new Error("repo not found");
  }

  const createNewIssue = issueRepository.create({
    title,
    description,
    author: { id: userId },
    repo: { id: repoId },
  });

  await issueRepository.save(createNewIssue);

  return createNewIssue;
};

export const getAllIssueService = async () => {
  return await issueRepository.find();
};

export const updateIssueService = async function (issueId: string) {
  const findIssue = await issueRepository.findOne({ where: { id: issueId } });
  if (!findIssue) {
    throw new Error("issue not found to resolve");
  }
  Object.assign(findIssue, { status: "CLOSE" });
  await issueRepository.save(findIssue);

  return findIssue;
};
