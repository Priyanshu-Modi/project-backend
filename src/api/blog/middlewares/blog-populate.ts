/**
 * `blog-populate` middleware
 */

import type { Core } from "@strapi/strapi";

const populate = {
  image: {
    fields: ["url", "alternativeText"],
  },
};

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    console.dir(ctx.query, { depth: null });
    ctx.query.populate = populate;
    strapi.log.info("In blog-populate middleware.");

    await next();
  };
};
