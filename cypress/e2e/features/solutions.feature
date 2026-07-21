Feature: Frontend Search Validation on the Solutions page

  Background:
    Given I visit the Solutions page
    And "Use case" cards are successfully loaded

  Scenario: TC-3: Verify successful search of a use case card by exact title
    When I extract the title of the first card
    And I perform a search using the extracted title
    Then At least 1 card should be visible on the page
    And The first card title should match the extracted title

  Scenario: TC-15: Verify "No results" message for invalid search query
    When I perform a search with a random invalid query
    Then "Use case" cards should not be displayed
    And The "No results for this filter" message should be visible