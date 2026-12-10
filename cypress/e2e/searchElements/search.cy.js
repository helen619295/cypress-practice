/// <reference types="cypress" />

describe('Searching for buttons on main page', () => {
    beforeEach(() => {
            cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
    });

    it('Guest log in', () => {
        cy.get('.header_right > .header-link').invoke('text').should('not.be.NaN');
    });
     
    it('Sign In', () => {
        cy.get('.header_right > .btn').should('be.enabled');
    });

    it('header logo', () => {
        cy.get('.header_left').find('.header_logo');
    });

    it('Home', () => {
        cy.get('nav a').invoke('text').should('eq', 'Home'); 
    });

    it('About', () => {
        cy.contains('nav button', 'About'); 
    });

    it('Contacts', () => {
        cy.contains('nav button', 'Contacts');
    });

        it('number of icons', () =>{
        cy.get('.socials_icon').should('have.length', 5); // check number social media
    });

    it('social media icon', () => {  
        cy.get('.socials a').first().should('have.attr', 'href').and('include', 'facebook.com');
        cy.get('.socials a').eq(1).should('have.attr', 'href').and('include', 't.me');
        cy.get('.socials a').eq(2).should('have.attr', 'href').and('include', 'youtube.com');
        cy.get('.socials a').eq(3).should('have.attr', 'href').and('include', 'instagram.com');;
        cy.get('.socials a').last().should('have.attr', 'href').and('match', /^https:\/\/(www\.)?linkedin\.com\//);
    });

    it('ithillel.ua', () => {
        cy.get('.display-4').invoke('text').should('eq', 'ithillel.ua'); //check "ithillel.ua"
    });

    it('support@ithillel.ua', () => {
        cy.get('.h4').invoke('text').should('eq', 'support@ithillel.ua'); //check "support@ithillel.ua"
    })
})