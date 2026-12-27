import { execSync } from "child_process";

export const env = process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development";

export const commit = (() => {
  const sha =
    process.env.VERCEL_GIT_COMMIT_SHA ??
    (() => {
      try {
        return execSync("git rev-parse HEAD").toString().trim();
      } catch (e) {
        return "local";
      }
    })();

  return String(sha).slice(0, 7);
})();

export default { env, commit };
