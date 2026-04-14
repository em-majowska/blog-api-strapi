"use strict";

/**
 * article controller
 */

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::article.article", ({ strapi }) => ({
  async delete(ctx) {
    try {
      const { id } = ctx.params;
      const article = await strapi.entityService.findOne(
        "api::article.article",
        id,
        { populate: ["comments"] },
      );
      if (!article) {
        return ctx.badRequest("Article not found");
      }

      for (let comment of article.comments) {
        await strapi.entityService.delete("api::comment.comment", comment.id);
      }
      const { data, meta } = await super.delete(ctx);

      return { data, meta };
    } catch (error) {
      ctx.response.status = 500;
      return { message: error.message };
    }
  },
}));
