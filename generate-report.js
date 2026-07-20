import * as report from "multiple-cucumber-html-reporter";

report.generate({
  jsonDir: "./cypress/reports/cucumber-json/",
  reportPath: "./cypress/reports/html/",
  metadata: {
    browser: {
      name: "chrome",
      version: "latest",
    },
    device: "Local Machine",
    platform: {
      name: "osx",
      version: "latest",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "Cypress BDD Tests" },
      { label: "Environment", value: "QA" },
    ],
  },
});