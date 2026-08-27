import { AppDataSource } from "../../config/db.config.js";
import { repoEntity } from "../../entities/Repo.Entity.js";
import { createRepo, getRepoByIdService } from "./repo.service.js";

export interface createRepoType {
  title: string;
  description: string;
}

const repoRepository = AppDataSource.getRepository(repoEntity);
export const repoResolver = {
  Query: {
    allRepos: async () => {
      const data = await repoRepository.find();
      return data;
    },
    getRepoById: async (_: unknown, { repoId }: { repoId: string }) => {
      return getRepoByIdService(repoId);
    },
  },
  Mutation: {
    createRepository: async (
      _: unknown,
      args: createRepoType,
      { userId }: { userId: string },
    ) => {
      if (!userId) {
        throw new Error("unauthorized");
      }
      return await createRepo(userId, args.title, args.description);
    },
  },
};
