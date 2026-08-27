import { commentSchema } from "./comment/comment.schema.js";
import { commitSchema } from "./commit/commit.schema.js";
import { issueSchema } from "./issue/isuue.schema.js";
import { repoSchema } from "./repo/repo.schema.js";
import { rootSchema } from "./root.schema.js";
import { userSchema } from "./user/user.schema.js";

export const typeDefs = [
  rootSchema,
  userSchema,
  repoSchema,
  commitSchema,
  issueSchema,
  commentSchema,
];
