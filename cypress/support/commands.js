// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('loginToApplication', () => {
    cy.request({
        url: Cypress.env('apiUrl') + '/users/login',
        method: 'POST',
        body: {
            "user": {
                "email": Cypress.env('username'),
                "password": Cypress.env('password')
            }
        }
    }).then(response => {
        expect(response.status).to.equal(200)
        const accessToken = response.body.user.token
        cy.wrap(accessToken).as('accessToken')
        // Set the access token where it is saved on the browser
        cy.visit('/', {
            onBeforeLoad(win) {
                win.localStorage.setItem('jwtToken', accessToken)
            }
        })
    })
    /*
    cy.visit('/')
    cy.contains('Sign in').click()
    cy.get('[placeholder="Email"]').type('camilo.rincon.b@gmail.com')
    cy.get('[placeholder="Password"]').type('welcome12345')
    cy.contains('button', 'Sign in').click()*/
})

Cypress.Commands.add('uilogin', () => {
    // cy.session() will login to application and remember the authorized state and the  we need to open the page one more time
    cy.session('user', () => {
        cy.visit('/')
        cy.contains('Sign in').click()
        cy.get('[placeholder="Email"]').type(Cypress.env('username'))
        cy.get('[placeholder="Password"]').type(Cypress.env('password'))
        cy.contains('button', 'Sign in').click()
        cy.location('pathname').should('eq', '/')
    },{
        cacheAcrossSpecs: true
    })
    cy.visit('/')

})