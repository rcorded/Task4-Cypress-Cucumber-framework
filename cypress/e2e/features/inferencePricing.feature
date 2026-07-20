Feature: Dynamic Currency Conversion Validation Across All Tables

  Background:
    Given I visit the Inference Pricing page
    And The currency dropdown is visible

  Scenario Outline: TC-4: <scenario>
    When I extract the baseline prices and currency
    And I switch the currency to "<targetCurrency>"
    Then The main content area should display the "<expectedSymbol>" symbol
    And All pricing records should be updated to "<expectedSymbol>" and match the format "<regexPattern>" with target currency "<targetCurrency>"

    Examples:
      | scenario            | targetCurrency | expectedSymbol | regexPattern |
      | Switch to US Dollar | USD            | $              | ^\d+(\.\d+)?$|
      | Switch to Euro      | EUR            | €              | ^\d+(\.\d+)?$|