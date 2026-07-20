import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { solutionsPage } from "../pageobjects/solutionsPage";

Before(() => {
  cy.on('uncaught:exception', (err) => {
    if (err.message.includes('Illegal invocation')) {
      return false;
    }
  });
});

Given("I visit the Solutions page", () => {
  cy.visit(solutionsPage.PAGE_URL);
});

Given("{string} cards are successfully loaded", (cardType: string) => {
  solutionsPage.useCaseCardTitles.should('have.length.greaterThan', 0);
});

When("I extract the title of the first card", () => {
  solutionsPage.getFirstCardTitle().then((extractedTitle) => {
    cy.wrap(extractedTitle).as("savedTitle");
  });
});

When("I perform a search using the extracted title", () => {
  cy.get<string>("@savedTitle").then((title) => {
    cy.log(`Executing search with: "${title}"`);
    solutionsPage.performSearch(title);
    cy.wait(1000); 
  });
});

Then("At least {int} card should be visible on the page", (count: number) => {
  solutionsPage.useCaseCardTitles
    .should('be.visible')
    .and('have.length.at.least', count);
});

Then("The first card title should match the extracted title", () => {
  cy.get<string>("@savedTitle").then((title) => {
    solutionsPage.useCaseCardTitles.first().should('contain.text', title);
  });
});

When("I perform a search with a random invalid query", () => {
  const invalidQuery = solutionsPage.generateRandomInvalidString();
  cy.log(`Executing search with invalid query: "${invalidQuery}"`);
  solutionsPage.performSearch(invalidQuery);
  cy.wait(1000);
});

Then("{string} cards should not be displayed", (cardType: string) => {
  solutionsPage.useCaseCardTitles.should('not.exist');
});

Then("The {string} message should be visible", (expectedMessage: string) => {
  solutionsPage.noResultsMessage
    .should('be.visible')
    .and('contain.text', expectedMessage);
});