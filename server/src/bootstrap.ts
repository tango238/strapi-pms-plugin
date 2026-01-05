import type { Core } from '@strapi/strapi';

/**
 * Bootstrap lifecycle function
 * Called after all plugins have been registered
 */
const bootstrap = ({ strapi }: { strapi: Core.Strapi }) => {
  // Bootstrap plugin here
  strapi.log.info('Hello World plugin bootstrapped!');
};

export default bootstrap;
