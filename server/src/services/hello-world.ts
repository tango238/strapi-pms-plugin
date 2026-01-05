import type { Core } from '@strapi/strapi';

/**
 * Hello World service
 */
const helloWorldService = ({ strapi }: { strapi: Core.Strapi }) => ({
  /**
   * Get the greeting message
   */
  getGreeting(name?: string): string {
    const pluginConfig = strapi.config.get('plugin::hello-world') as { message?: string };
    const baseMessage = pluginConfig?.message || 'Hello World!';

    if (name) {
      return `Hello, ${name}!`;
    }
    return baseMessage;
  },

  /**
   * Get plugin info
   */
  getPluginInfo() {
    return {
      name: 'Hello World',
      version: '1.0.0',
      description: 'A simple Hello World plugin for Strapi 5',
    };
  },
});

export default helloWorldService;
