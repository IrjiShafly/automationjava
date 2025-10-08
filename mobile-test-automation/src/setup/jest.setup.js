const AppiumHelper = require('../helpers/appiumHelper');

// Global setup
global.appiumHelper = new AppiumHelper();

// Screenshot pada test yang gagal
afterEach(async () => {
  const testState = expect.getState();
  const testName = testState.currentTestName || 'unknown-test';
  
  if (testState.assertionCalls > 0 && testState.isExpectingAssertions === false) {
    // Test failed
    if (global.appiumHelper.driver) {
      await global.appiumHelper.takeScreenshot(testName, 'FAILED');
    }
  }
});

// Custom matchers
expect.extend({
  async toBeVisible(element) {
    try {
      await element.waitForDisplayed({ timeout: 5000 });
      return {
        pass: true,
        message: () => 'Element is visible'
      };
    } catch (error) {
      return {
        pass: false,
        message: () => `Element is not visible: ${error.message}`
      };
    }
  },

  async toHaveText(element, expectedText) {
    const actualText = await element.getText();
    const pass = actualText.includes(expectedText);
    
    return {
      pass,
      message: () => 
        pass 
          ? `Expected element not to contain text "${expectedText}"`
          : `Expected element to contain text "${expectedText}", but got "${actualText}"`
    };
  }
});
