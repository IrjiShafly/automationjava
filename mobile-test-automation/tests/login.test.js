const LoginPage = require('../src/pages/LoginPage');

describe('Login Functionality', () => {
  let loginPage;
  const APP_PATH = process.env.APP_PATH || '/path/to/your/app.ipa'; // atau .apk untuk Android
  
  beforeAll(async () => {
    console.log('🚀 Starting Appium driver...');
    
    // Determine platform and capabilities
    const platform = process.env.PLATFORM || 'ios';
    let capabilities;
    
    if (platform === 'ios') {
      capabilities = global.appiumHelper.getIOSCapabilities(APP_PATH);
    } else {
      capabilities = global.appiumHelper.getAndroidCapabilities(APP_PATH);
    }
    
    await global.appiumHelper.startDriver(capabilities);
    loginPage = new LoginPage(global.appiumHelper);
    
    console.log('✅ Driver started successfully');
  });

  afterAll(async () => {
    console.log('🛑 Stopping Appium driver...');
    await global.appiumHelper.stopDriver();
  });

  beforeEach(async () => {
    console.log(`\n📋 Starting test: ${expect.getState().currentTestName}`);
    await global.appiumHelper.takeScreenshot('test', 'start');
  });

  afterEach(async () => {
    console.log(`✅ Test completed: ${expect.getState().currentTestName}`);
    await global.appiumHelper.takeScreenshot('test', 'end');
  });

  describe('Successful Login', () => {
    test('should login with valid credentials', async () => {
      // Test data
      const validUsername = 'testuser@example.com';
      const validPassword = 'password123';
      
      console.log('🎯 Testing successful login scenario');
      
      // Perform login
      await loginPage.performLogin(validUsername, validPassword);
      
      // Verify login success
      const isLoggedIn = await loginPage.isLoginSuccessful();
      
      // Assertion dengan custom matcher
      expect(isLoggedIn).toBe(true);
      
      console.log('✅ Login successful verification passed');
    });

    test('should display welcome message after login', async () => {
      const validUsername = 'testuser@example.com';
      const validPassword = 'password123';
      
      await loginPage.performLogin(validUsername, validPassword);
      
      // Check welcome element
      const welcomeElement = await global.appiumHelper.waitForElement('~welcome-message');
      
      // Custom assertion
      await expect(welcomeElement).toBeVisible();
      await expect(welcomeElement).toHaveText('Welcome');
      
      console.log('✅ Welcome message verification passed');
    });
  });

  describe('Failed Login', () => {
    test('should show error with invalid credentials', async () => {
      const invalidUsername = 'invalid@example.com';
      const invalidPassword = 'wrongpassword';
      
      console.log('🎯 Testing failed login scenario');
      
      // Perform login with invalid credentials
      await loginPage.performLogin(invalidUsername, invalidPassword);
      
      // Verify error message appears
      const errorMessage = await loginPage.getErrorMessage();
      
      expect(errorMessage).toContain('Invalid');
      console.log(`📋 Error message displayed: ${errorMessage}`);
    });

    test('should show error with empty username', async () => {
      await loginPage.performLogin('', 'password123');
      
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain('Username is required');
      
      console.log('✅ Empty username validation passed');
    });

    test('should show error with empty password', async () => {
      await loginPage.performLogin('user@example.com', '');
      
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toContain('Password is required');
      
      console.log('✅ Empty password validation passed');
    });
  });

  describe('UI Elements Validation', () => {
    test('should display all login form elements', async () => {
      console.log('🎯 Testing UI elements visibility');
      
      // Take initial screenshot
      await global.appiumHelper.takeScreenshot('ui-validation', 'initial');
      
      // Check username field
      const usernameElement = await global.appiumHelper.waitForElement(loginPage.usernameField);
      await expect(usernameElement).toBeVisible();
      
      // Check password field  
      const passwordElement = await global.appiumHelper.waitForElement(loginPage.passwordField);
      await expect(passwordElement).toBeVisible();
      
      // Check login button
      const loginButtonElement = await global.appiumHelper.waitForElement(loginPage.loginButton);
      await expect(loginButtonElement).toBeVisible();
      
      console.log('✅ All UI elements are visible');
    });

    test('should have correct placeholder texts', async () => {
      const usernameElement = await global.appiumHelper.waitForElement(loginPage.usernameField);
      const passwordElement = await global.appiumHelper.waitForElement(loginPage.passwordField);
      
      // Get placeholder or hint text (depends on platform)
      const usernamePlaceholder = await usernameElement.getAttribute('placeholder') || 
                                  await usernameElement.getAttribute('hint');
      const passwordPlaceholder = await passwordElement.getAttribute('placeholder') || 
                                  await passwordElement.getAttribute('hint');
      
      expect(usernamePlaceholder).toContain('Email');
      expect(passwordPlaceholder).toContain('Password');
      
      console.log('✅ Placeholder text validation passed');
    });
  });
});
