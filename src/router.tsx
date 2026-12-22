import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // Cloudflare Pages serves prerendered folders with a trailing slash (/about/).
    trailingSlash: "always",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
