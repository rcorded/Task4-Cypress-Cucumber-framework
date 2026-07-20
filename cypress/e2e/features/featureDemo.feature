Feature: Feature Demo Widget - State Management

  Background:
    Given I visit the Feature Demo page

  Scenario: TC-5: Local Context Preservation Upon Tab Switching
    Given The chat input is empty
    When I select the last available model
    And I type "My secret test message" into the chat
    And I switch to the "Voice Agent Builder" tab
    Then The chat input should not exist
    When I switch to the "Inference" tab
    Then The previously selected model should remain active
    And The chat input should contain "My secret test message"

  Scenario: TC-6: Verify the system prevents sending an empty message
    When I select the last available model
    And The chat input is empty
    And I click the SEND MESSAGE button
    Then The empty message error should be visible
    When I type "    " into the chat
    And I click the SEND MESSAGE button
    Then The empty message error should be visible
    And The chat input should contain "    "

  Scenario: TC-7: Verify selecting different AI models updates the active highlight state
    Then Exactly 1 model should be highlighted by default
    When I click through each model option and verify its active state