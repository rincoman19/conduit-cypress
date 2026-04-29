const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  env: {
    // The settings in cypress.env.json will override the ones in the default config file, add it to the .gitignore file so it will be ignored in the versioning control and is not commited to the source code
    username: 'camilo.rincon.b@gmail.com',
    password: 'welcome12345',
    apiUrl: 'https://conduit-api.bondaracademy.com/api'
  },

  // Configure the reporter
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    configFile: 'reporter-config.json',
  },

  e2e: {
    baseUrl: 'https://conduit.bondaracademy.com/',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin')
      cypressGrepPlugin(config)
      // implement node event listeners here
      config.env.username = process.env.USER_NAME,
      config.env.password = process.env.PASSWORD
      return config
    },

    retries: {
      openMode: 0, // npx cypress open
      runMode: 1 // npx cypress run
    }
  },
  viewportWidth: 1920,
  viewportHeight: 1080
});
