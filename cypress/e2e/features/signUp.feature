Feature: Registration / Sign-Up Validation

  Background:
    Given I visit the Sign-Up page

  Scenario: TC-8: Negative Sign-Up: Empty mandatory fields and unaccepted terms validation
    When I click the SIGNUP button
    Then I should remain on the "/sign-up" page
    And The email field should show an error state
    And The password field should show an error state
    And The terms checkbox should show an error state

  Scenario Outline: <tcId>: Negative Sign-Up: <description>
    When I fill in a random email
    And I accept the terms and conditions
    And I enter the password "<testPassword>"
    And I click the SIGNUP button
    Then I should remain on the "/sign-up" page
    And The password field should show an error state

    Examples:
      | tcId  | description                            | testPassword      |
      | TC-9  | Password is exactly 11 characters long | Fsfjslf1634       |
      | TC-10 | Password lacks an uppercase letter     | xjfjs343jldfvsjw  |
      | TC-11 | Password lacks a numeric character     | HJfdjskfFjkjsljds |