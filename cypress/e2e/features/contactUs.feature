Feature: Negative Frontend Validation of Form

  Background:
    Given I visit the Contact Us page

  Scenario Outline: TC-2: Negative Validation of "Business email" Field - <testScenario>
    When I fill the email field with invalid data "<input>"
    Then The email error message should be visible
    And The email input field should have an invalid state

    Examples:
      | testScenario             | input             |
      | Missing @ symbol         | user.company.com  |
      | Missing domain name      | user@             |
      | Missing username         | @company.com      |
      | Empty field              |                   |
      | Missing Top-Level Domain | user@company      |
      | Multiple @ symbols       | user@@company.com |
      | Double dots in domain    | user@company..com |

  Scenario Outline: TC-1: Negative Validation of "Phone Number" Field - <testScenario>
    When I fill the phone field with invalid data "<input>"
    Then The phone error message should be visible
    And The phone input field should have an invalid state

    Examples:
      | testScenario       | input                |
      | Letters            | abcXYZ               |
      | Special characters | !@#$%^&*             |
      | Number too short   | 123                  |
      | Number too long    | 12345678901234567890 |
      | Empty field        |                      |