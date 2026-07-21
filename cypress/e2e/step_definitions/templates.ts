import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { templatesPage } from "../pageobjects/templatesPage";

Before(() => {
  cy.viewport('macbook-15');
  cy.on('uncaught:exception', (err) => {
    if (err.message.includes('Illegal invocation')) {
      return false;
    }
  });
});

Given("I visit the Templates page", () => {
  cy.visit(templatesPage.PAGE_URL);
});

Given("Template cards are successfully loaded", () => {
  templatesPage.getTemplateCards().should('have.length.greaterThan', 0);
});

When("I dynamically extract the industry category filters", () => {
  templatesPage.getDynamicFilters().then((filtersToTest) => {
    cy.log(`Dynamic filters extracted for testing: ${filtersToTest.join(', ')}`);
    cy.wrap(filtersToTest).as("dynamicFilters");
  });
});

Then("Each extracted filter should successfully isolate matching templates", () => {
  cy.get<string[]>("@dynamicFilters").then((filtersToTest) => {
    cy.wrap(filtersToTest).each((filterName: string) => {
      cy.log(`--- Testing dynamic filter: "${filterName}" ---`);      
      cy.wait(1500); 
      templatesPage.applyFilter(filterName);
      cy.log(`Waiting for the grid to dynamically update with "${filterName}" templates...`);
      templatesPage.getTemplateCards({ timeout: 10000 }).should(($cards) => {          
        expect($cards.length).to.be.greaterThan(0);
        for (let i = 0; i < $cards.length; i++) {
          const badgeText = templatesPage.getCardBadgeText($cards[i]);
          expect(
            badgeText.toLowerCase(), 
            `Expected card to have tag "${filterName}", but found "${badgeText}"`
          ).to.include(filterName.toLowerCase());
        }
      });
    });
  });
});