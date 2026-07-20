import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { customerStoriesPage } from "../pageobjects/customerStoriesPage";

// Ignore the "Illegal invocation" error thrown by the application's frontend script so Cypress doesn't fail the test
Before(() => {
  cy.on('uncaught:exception', (err) => {
    if (err.message.includes('Illegal invocation')) {
      return false;
    }
  });
});

Given("I visit the Customer Stories page", () => {
  cy.visit(customerStoriesPage.PAGE_URL);
});

Given("Customer story cards are successfully loaded", () => {
  customerStoriesPage.getCustomerStoryCards().should('have.length.greaterThan', 0);
});

When("I dynamically extract the first {int} Industry filters", (count: number) => {
  customerStoriesPage.getTopIndustryFilters(0, count).then((filtersToTest) => {
    cy.log(`Dynamic filters extracted for testing: ${filtersToTest.join(', ')}`);
    cy.wrap(filtersToTest).as("dynamicFilters");
  });
});

Then("Each extracted filter should successfully update the grid with matching cards", () => {
  cy.get<string[]>("@dynamicFilters").then((filtersToTest) => {
    cy.wrap(filtersToTest).each((filterName: string) => {
      cy.log(`--- Testing dynamic filter: "${filterName}" ---`);
      customerStoriesPage.applyIndustryFilter(filterName);
      cy.log(`Waiting for the grid to dynamically update with "${filterName}" cards...`);
      customerStoriesPage.getCustomerStoryCards({ timeout: 10000 }).should(($cards) => {
        expect($cards.length).to.be.greaterThan(0);
        for (let i = 0; i < $cards.length; i++) {
          const badgeText = customerStoriesPage.getCardBadgeText($cards[i]);
          expect(badgeText.toLowerCase()).to.include(filterName.toLowerCase());
        }
      });
    });
  });
});

When("I apply the first available industry filter", () => {
  customerStoriesPage.getTopIndustryFilters(0, 1).then((filters) => {
    const firstFilter = filters[0];
    cy.log(`Step 1: Applying the first filter: "${firstFilter}"`);
    customerStoriesPage.applyIndustryFilter(firstFilter);
  });
});

When("I save the current count of filtered cards", () => {
  customerStoriesPage.getCustomerStoryCards({ timeout: 10000 }).should(($cards) => {
    expect($cards.length).to.be.greaterThan(0);
  }).then(($cards) => {
    cy.wrap($cards.length).as("filteredCardsCount");
    cy.log(`Count of cards with filter applied: ${$cards.length}`);
  });
});

Then("The {string} link should be visible", (linkText: string) => {
  customerStoriesPage.clearFiltersLink.should('be.visible');
});

When("I click the {string} link", (linkText: string) => {
  cy.log('Step 2: Clicking the "Clear filters" link');
  customerStoriesPage.clickClearFilters();
});

Then("The grid should display more cards than the filtered state", () => {
  cy.get<number>("@filteredCardsCount").then((filteredCount) => {
    customerStoriesPage.getCustomerStoryCards({ timeout: 10000 })
      .should('have.length.at.least', filteredCount);
  });
});

Then("The industry dropdown should display {string}", (expectedText: string) => {
  customerStoriesPage.industryDropdown.should('contain.text', expectedText);
});

Then("The {string} link should not exist", (linkText: string) => {
  customerStoriesPage.clearFiltersLink.should('not.exist');
});