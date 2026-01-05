/**
 * Plugin configuration
 */
export default {
  default: {
    // Default plugin configuration
    message: 'Hello World from Strapi!',
  },
  validator: (config: Record<string, unknown>) => {
    // Validate plugin configuration
    if (config.message && typeof config.message !== 'string') {
      throw new Error('message must be a string');
    }
  },
};
