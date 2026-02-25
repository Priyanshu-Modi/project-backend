/**
 * `home-page-populate` middleware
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
      "sections.hero": {
        populate: {
          heroImage: {
            fields: ["url", "alternativeText"],
          },
          cta: true,
        },
      },

      "sections.feature-services": {
        populate: {
          serviceBox: {
            populate: {
              image: {
                fields: ["url", "alternativeText"],
              },
            },
          },
        },
      },

      "sections.why-choose": {
        populate: {
          cta: true,
          whyFeatureCard: true,
        },
      },

      "sections.partners-community": {
        populate: {
          image: {
            fields: ["url", "alternativeText"],
          },
          partnerList: true,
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
    strapi.log.info("In home-page-populate middleware.");

    await next();
  };
};
