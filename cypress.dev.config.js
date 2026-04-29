const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  env: {
    // The settings in cypress.env.json will override the ones in the default config file, add it to the .gitignore file so it will be ignored in the versioning control and is not commited to the source code
    username: 'camilo.rincon.bDEV@gmail.com',
    password: 'welcomeDEV12345',
    apiUrl: 'https://conduit-api.bondaracademy.com/api'
  },

  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      
    },
  },
  viewportWidth: 1920,
  viewportHeight: 1080
});
