const { remote } = require('webdriverio');
const fs = require('fs-extra');
const path = require('path');

class AppiumHelper {
  constructor() {
    this.driver = null;
    this.screenshotDir = './screenshots';
    this.ensureScreenshotDir();
  }

  async ensureScreenshotDir() {
    await fs.ensureDir(this.screenshotDir);
  }

  async startDriver(capabilities) {
    const options = {
      hostname: 'localhost',
      port: 4723,
      path: '/wd/hub',
      capabilities
    };

    this.driver = await remote(options);
    return this.driver;
  }

  async stopDriver() {
    if (this.driver) {
      await this.driver.deleteSession();
    }
  }

  async takeScreenshot(testName, stepName = '') {
    if (!this.driver) return null;
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${testName}_${stepName}_${timestamp}.png`;
    const filepath = path.join(this.screenshotDir, filename);
    
    try {
      const screenshot = await this.driver.takeScreenshot();
      await fs.writeFile(filepath, screenshot, 'base64');
      console.log(`📸 Screenshot saved: ${filepath}`);
      return filepath;
    } catch (error) {
      console.error('Failed to take screenshot:', error);
      return null;
    }
  }

  // iOS Capabilities
  getIOSCapabilities(appPath) {
    return {
      platformName: 'iOS',
      platformVersion: '16.0',
      deviceName: 'iPhone 14',
      app: appPath,
      automationName: 'XCUITest',
      newCommandTimeout: 300
    };
  }

  // Android Capabilities  
  getAndroidCapabilities(appPath) {
    return {
      platformName: 'Android',
      deviceName: 'Android Emulator',
      app: appPath,
      automationName: 'UiAutomator2',
      newCommandTimeout: 300
    };
  }

  // Helper methods untuk element interactions
  async waitAndClick(selector, timeout = 10000) {
    const element = await this.driver.$(selector);
    await element.waitForDisplayed({ timeout });
    await element.click();
    return element;
  }

  async waitAndSendKeys(selector, text, timeout = 10000) {
    const element = await this.driver.$(selector);
    await element.waitForDisplayed({ timeout });
    await element.setValue(text);
    return element;
  }

  async waitForElement(selector, timeout = 10000) {
    const element = await this.driver.$(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }
}

module.exports = AppiumHelper;
