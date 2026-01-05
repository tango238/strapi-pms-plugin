import type { Core } from '@strapi/strapi';

/**
 * Register lifecycle function
 * Called before bootstrap to register plugin features
 */
const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // Register plugin features here
  strapi.log.info('Hello World plugin registered!');
};

export default register;
