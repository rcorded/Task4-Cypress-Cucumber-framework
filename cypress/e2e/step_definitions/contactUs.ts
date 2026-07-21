import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { contactUsPage } from "../pageobjects/contactUsPage";

Given("I visit the Contact Us page", () => {
  cy.visit(contactUsPage.PAGE_URL);
});

When("I fill the email field with invalid data {string}", (email: string) => {
  contactUsPage.fillInvalidEmail(email);
});

Then("The email error message should be visible", () => {
  contactUsPage.emailErrorMessage.should("be.visible");
});

Then("The email input field should have an invalid state", () => {
  contactUsPage.emailInput
    .should("have.attr", contactUsPage.INVALID_ATTR, "true")
    .and("have.class", contactUsPage.INVALID_CLASS);
});

When("I fill the phone field with invalid data {string}", (phone: string) => {
  contactUsPage.fillInvalidPhone(phone);
});

Then("The phone error message should be visible", () => {
  contactUsPage.phoneErrorMessage.should("be.visible");
});

Then("The phone input field should have an invalid state", () => {
  contactUsPage.phoneInput
    .should("have.attr", contactUsPage.INVALID_ATTR, "true")
    .and("have.class", contactUsPage.INVALID_CLASS);
});