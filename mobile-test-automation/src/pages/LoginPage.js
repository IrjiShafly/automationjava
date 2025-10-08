class LoginPage {
  constructor(appiumHelper) {
    this.appium = appiumHelper;
  }

  // Selectors
  get usernameField() {
    // iOS dan Android bisa berbeda selector
    const isIOS = process.env.PLATFORM === 'ios';
    return isIOS 
      ? '~username-input' // iOS accessibility id
      : 'android=new UiSelector().resourceId("com.app:id/username")'; // Android
  }

  get passwordField() {
    const isIOS = process.env.PLATFORM === 'ios';
    return isIOS 
      ? '~password-input'
      : 'android=new UiSelector().resourceId("com.app:id/password")';
  }

  get loginButton() {
    const isIOS = process.env.PLATFORM === 'ios';
    return isIOS 
      ? '~login-button'
      : 'android=new UiSelector().resourceId("com.app:id/login_btn")';
  }

  get errorMessage() {
    const isIOS = process.env.PLATFORM === 'ios';
    return isIOS 
      ? '~error-message'
      : 'android=new UiSelector().resourceId("com.app:id/error_msg")';
  }

  // Actions
  async enterUsername(username) {
    console.log(`📝 Entering username: ${username}`);
    await this.appium.waitAndSendKeys(this.usernameField, username);
    await this.appium.takeScreenshot('login', 'username-entered');
  }

  async enterPassword(password) {
    console.log(`🔒 Entering password`);
    await this.appium.waitAndSendKeys(this.passwordField, password);
    await this.appium.takeScreenshot('login', 'password-entered');
  }

  async clickLoginButton() {
    console.log(`🚀 Clicking login button`);
    await this.appium.waitAndClick(this.loginButton);
    await this.appium.takeScreenshot('login', 'login-clicked');
  }

  async performLogin(username, password) {
    console.log(`🎯 Performing login with user: ${username}`);
    await this.appium.takeScreenshot('login', 'start');
    
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    
    // Wait for navigation or error
    await this.appium.driver.pause(2000);
    await this.appium.takeScreenshot('login', 'completed');
  }

  async getErrorMessage() {
    const errorElement = await this.appium.waitForElement(this.errorMessage);
    return await errorElement.getText();
  }

  async isLoginSuccessful() {
    try {
      // Check if we're on dashboard/home page
      const dashboardElement = await this.appium.driver.$('~dashboard');
      await dashboardElement.waitForDisplayed({ timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }
}

module.exports = LoginPage;
