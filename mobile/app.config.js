// Extends app.json. EXPO_BASE_URL exports the web build under a sub-path:
// the registry site serves the live preview from /preview.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    ...(process.env.EXPO_BASE_URL && { baseUrl: process.env.EXPO_BASE_URL }),
  },
});
