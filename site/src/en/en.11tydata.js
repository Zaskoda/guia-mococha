import routes from "../_data/routes.js";
export default {
  lang: "en",
  layout: "page.njk",
  eleventyComputed: {
    permalink: (d) => (d.permalink && d.permalink !== true ? d.permalink : d.key && routes[d.key] ? routes[d.key].en : d.permalink),
  },
};
