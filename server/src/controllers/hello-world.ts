import type { Core } from '@strapi/strapi';

/**
 * Hello World controller
 */
const helloWorldController = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * Get hello world message
   */
  async index(ctx: any) {
    const pluginConfig = strapi.config.get('plugin::hello-world') as { message?: string };
    const message = pluginConfig?.message || 'Hello World!';

    ctx.body = {
      message,
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * Get greeting with custom name
   */
  async greet(ctx: any) {
    const { name } = ctx.params;
    ctx.body = {
      message: `Hello, ${name || 'World'}!`,
      timestamp: new Date().toISOString(),
    };
  },
});

export default helloWorldController;
