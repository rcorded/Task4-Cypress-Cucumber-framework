import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { inferencePricingPage } from "../pageobjects/inferencePricingPage";

Given("I visit the Inference Pricing page", () => {
  cy.visit(inferencePricingPage.PAGE_URL);
});

Given("The currency dropdown is visible", () => {
  inferencePricingPage.currencyDropdown.should("be.visible");
});

When("I extract the baseline prices and currency", () => {
  inferencePricingPage.getActiveCurrency().then((baseCurrency) => {
    cy.log(`Baseline currency is: ${baseCurrency}`);
    cy.wrap(baseCurrency).as("baseCurrency");
  });
  inferencePricingPage.extractAllPrices().then((basePrices) => {
    expect(basePrices.length).to.be.greaterThan(0, "Baseline prices extracted");
    cy.wrap(basePrices).as("basePrices");
  });
});

When("I switch the currency to {string}", (targetCurrency: string) => {
  cy.get<string>("@baseCurrency").then((baseCurrency) => {
    if (baseCurrency !== targetCurrency) {
      inferencePricingPage.selectCurrency(targetCurrency);
    } else {
      cy.log(`[Skipped] The target currency (${targetCurrency}) is already active.`);
    }
  });
});

Then("The main content area should display the {string} symbol", (expectedSymbol: string) => {
  inferencePricingPage.mainContentArea.should("contain.text", expectedSymbol);
});

Then(
  "All pricing records should be updated to {string} and match the format {string} with target currency {string}",
  (expectedSymbol: string, regexPattern: string, targetCurrency: string) => {
    cy.get<string>("@baseCurrency").then((baseCurrency) => {
      if (baseCurrency === targetCurrency) {
        cy.log("Skipping strict assertions because target currency was already active.");
        return; 
      }
      cy.get<{ symbol: string; price: number }[]>("@basePrices").then((basePrices) => {
        inferencePricingPage.extractAllPrices().then((newPrices) => {
          expect(newPrices.length).to.equal(basePrices.length, "Pricing records count match");
          newPrices.forEach((newItem, index) => {
            const baseItem = basePrices[index];
            expect(newItem.symbol).to.equal(
              expectedSymbol,
              `Exact Symbol Match for record #${index}`
            );
            expect(newItem.symbol).to.not.equal(
              baseItem.symbol,
              `No Residual Data (Base symbol removed) for record #${index}`
            );
            expect(newItem.price).to.not.equal(
              baseItem.price,
              `Mass Value Recalculation triggered for record #${index}`
            );
            const regex = new RegExp(regexPattern);
            expect(newItem.price.toString()).to.match(
              regex,
              `Format Validation for record #${index}`
            );
          });
        });
      });
    });
  }
);