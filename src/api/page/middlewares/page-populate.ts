/**
 * `page-populate` middleware
 */

import type { Core } from "@strapi/strapi";

const populate = {
  seo: {
    populate: {
      ogImage: {
        fields: ["url", "alternativeText"],
      },
    },
  },
  sections: {
    on: {
      "sections.welcome-sec": {
        populate: {
          image: {
            fields: ["url", "alternativeText"],
          },
        },
      },

      "sections.compassionate": {
        populate: {
          image: {
            fields: ["url", "alternativeText"],
          },
          cta: true,
        },
      },

      "sections.mission-approach": {
        populate: {
          image: {
            fields: ["url", "alternativeText"],
          },
        },
      },

      "sections.content-header": true,

      "sections.service-list": {
        populate: {
          singleServiceBox: {
            populate: {
              image: {
                fields: ["url", "alternativeText"],
              },
            },
          },
        },
      },

      "sections.insurance-content": {
        populate: {
          image: {
            fields: ["url", "alternativeText"],
          },
        },
      },
    },
  },
};

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  // Add your own logic here.
  return async (ctx, next) => {
    console.dir(ctx.query, { depth: null });
    ctx.query.populate = populate;
    strapi.log.info("In page-populate middleware.");

    await next();
  };
};
