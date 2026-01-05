/**
 * Plugin routes
 */
export default {
  // Admin routes (accessible from admin panel only)
  admin: {
    type: 'admin',
    routes: [
      {
        method: 'GET',
        path: '/',
        handler: 'hello-world.index',
        config: {
          policies: [],
        },
      },
      {
        method: 'GET',
        path: '/greet/:name',
        handler: 'hello-world.greet',
        config: {
          policies: [],
        },
      },
    ],
  },
  // Content API routes (public API)
  'content-api': {
    type: 'content-api',
    routes: [
      {
        method: 'GET',
        path: '/',
        handler: 'hello-world.index',
        config: {
          policies: [],
          auth: false,
        },
      },
      {
        method: 'GET',
        path: '/greet/:name',
        handler: 'hello-world.greet',
        config: {
          policies: [],
          auth: false,
        },
      },
    ],
  },
};
