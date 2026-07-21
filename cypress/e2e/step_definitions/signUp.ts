import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import { faker } from "@faker-js/faker";
import { signUpPage } from "../pageobjects/signUpPage";

Before(() => {
  cy.on('uncaught:exception', (err) => {
    if (err.message.includes('Illegal invocation')) {
      return false;
    }
  });
});

Given("I visit the Sign-Up page", () => {
  cy.visit(signUpPage.PAGE_URL);
});

When("I click the SIGNUP button", () => {
  signUpPage.clickSignUp();
});

Then("I should remain on the {string} page", (expectedPath: string) => {
  cy.location('pathname').should('eq', expectedPath);
});

Then("The email field should show an error state", () => {
  signUpPage.emailInput.should('have.attr', 'aria-invalid', 'true');
  signUpPage.emailError.should('be.visible');
});

Then("The password field should show an error state", () => {
  signUpPage.passwordInput.should('have.attr', 'aria-invalid', 'true');
  signUpPage.passwordError.should('be.visible');
});

Then("The terms checkbox should show an error state", () => {
  signUpPage.termsCheckbox.should('have.attr', 'aria-invalid', 'true');
  signUpPage.termsError.should('be.visible');
});

When("I fill in a random email", () => {
  const randomEmail = faker.internet.email();
  cy.log(`Generated random email: ${randomEmail}`);
  signUpPage.typeEmail(randomEmail);
});

When("I accept the terms and conditions", () => {
  signUpPage.acceptTerms();
});

When("I enter the password {string}", (password: string) => {
  signUpPage.typePassword(password);
});