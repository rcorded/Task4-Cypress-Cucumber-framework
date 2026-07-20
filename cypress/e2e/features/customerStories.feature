Feature: Customer Stories - Data-Driven Dropdown Filter Validation

  Background:
    Given I visit the Customer Stories page
    And Customer story cards are successfully loaded

  Scenario: TC-13: Dynamically extract and verify the top Industry filters
    When I dynamically extract the first 3 Industry filters
    Then Each extracted filter should successfully update the grid with matching cards

  Scenario: TC-14: Verify "Clear filters" resets the grid to its default state
    When I apply the first available industry filter
    And I save the current count of filtered cards
    Then The "Clear filters" link should be visible
    When I click the "Clear filters" link
    Then The grid should display more cards than the filtered state
    And The industry dropdown should display "All industries"
    And The "Clear filters" link should not exist