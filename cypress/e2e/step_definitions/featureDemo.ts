import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { featureDemoPage, WIDGET_TABS } from "../pageobjects/featureDemoPage";

Given("I visit the Feature Demo page", () => {
  cy.visit(featureDemoPage.PAGE_URL);
  cy.wait(1000);
});

Given("The chat input is empty", () => {
  featureDemoPage.chatInput.should('have.value', '');
});

When("I select the last available model", () => {
  featureDemoPage.selectLastModel().then((lastModelText) => {
    cy.wrap(lastModelText).as("lastSelectedModel");
  });
});

When("I type {string} into the chat", (message: string) => {
  featureDemoPage.typeMessage(message);
});

When("I switch to the {string} tab", (tabName: string) => {
  featureDemoPage.switchTab(tabName as typeof WIDGET_TABS[keyof typeof WIDGET_TABS]);
});

Then("The chat input should not exist", () => {
  featureDemoPage.chatInput.should('not.exist');
});

Then("The previously selected model should remain active", () => {
  cy.get<string>("@lastSelectedModel").then((lastModelText) => {
    featureDemoPage.modelCards
      .contains(lastModelText)
      .closest('button')
      .should('have.attr', 'aria-pressed', 'true');
  });
});

Then("The chat input should contain {string}", (expectedMessage: string) => {
  featureDemoPage.chatInput.should('have.value', expectedMessage);
});

When("I click the SEND MESSAGE button", () => {
  featureDemoPage.clickSendMessage();
});

Then("The empty message error should be visible", () => {
  featureDemoPage.errorMessage.should('be.visible');
});

Then("Exactly {int} model should be highlighted by default", (expectedCount: number) => {
  featureDemoPage.modelCards.filter('[aria-pressed="true"]').should('have.length', expectedCount);
});

When("I click through each model option and verify its active state", () => {
  featureDemoPage.modelCards.each(($button, index, $list) => {
    const totalModels = $list.length; 
    cy.wrap($button).click();    
    cy.wrap($button).should('have.attr', 'aria-pressed', 'true');    
    featureDemoPage.modelCards.filter('[aria-pressed="true"]').should('have.length', 1);    
    featureDemoPage.modelCards.filter('[aria-pressed="false"]').should('have.length', totalModels - 1);
  });
});