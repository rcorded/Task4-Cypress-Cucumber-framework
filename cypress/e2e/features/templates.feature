Feature: Templates Catalog - Dynamic Filter Validation

  Background:
    Given I visit the Templates page
    And Template cards are successfully loaded

  Scenario: TC-12: Verify dynamic industry category filters isolate matching templates
    When I dynamically extract the industry category filters
    Then Each extracted filter should successfully isolate matching templates