import type { Core } from '@strapi/strapi';

/**
 * Destroy lifecycle function
 * Called when the Strapi instance is being destroyed
 */
const destroy = ({ strapi }: { strapi: Core.Strapi }) => {
  // Cleanup plugin resources here
  strapi.log.info('Hello World plugin destroyed!');
};

export default destroy;
