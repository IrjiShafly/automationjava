# Mobile Test Automation dengan Appium + Jest + HTML Reporter

Automation testing framework untuk mobile applications (iOS & Android) menggunakan Appium, Jest, dan HTML Reporter untuk dokumentasi.

## 🛠️ Tech Stack

- **Appium** - Mobile automation framework
- **Jest** - JavaScript testing framework
- **WebDriverIO** - WebDriver bindings untuk Node.js
- **jest-html-reporter** - HTML report generator

## 📋 Prerequisites

### Umum
```bash
# Node.js (v16+)
node --version

# Appium
npm install -g appium
appium driver install uiautomator2  # untuk Android
appium driver install xcuitest      # untuk iOS
```

### iOS Testing
```bash
# Xcode (dari App Store)
xcode-select --install

# iOS Simulator
# Sudah include dalam Xcode
```

### Android Testing
```bash
# Android Studio
# Download dari: https://developer.android.com/studio

# Android SDK & Tools
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## 🚀 Installation

```bash
# Clone atau download project ini
cd mobile-test-automation

# Install dependencies
npm install

# Make scripts executable
chmod +x scripts/*.sh
```

## 📱 Setup Application

1. **iOS (.ipa file):**
   ```bash
   # Update path di scripts/test-ios.sh
   export APP_PATH="/path/to/your/app.ipa"
   ```

2. **Android (.apk file):**
   ```bash
   # Update path di scripts/test-android.sh
   export APP_PATH="/path/to/your/app.apk"
   ```

## 🎯 Project Structure

```
mobile-test-automation/
├── src/
│   ├── helpers/
│   │   └── appiumHelper.js      # Appium driver & utilities
│   ├── pages/
│   │   └── LoginPage.js         # Page Object Model
│   └── setup/
│       └── jest.setup.js        # Jest configuration
├── tests/
│   └── login.test.js            # Test cases
├── scripts/
│   ├── test-ios.sh             # iOS test runner
│   └── test-android.sh         # Android test runner
├── screenshots/                 # Auto-generated screenshots
├── coverage/                   # Test coverage reports
├── jest.config.js              # Jest configuration
├── package.json
└── README.md
```

## 🧪 Cara Menjalankan Test

### 1. Manual Command
```bash
# iOS
PLATFORM=ios APP_PATH="/path/to/app.ipa" npm test

# Android  
PLATFORM=android APP_PATH="/path/to/app.apk" npm test

# Dengan HTML report
npm run test:report
```

### 2. Menggunakan Scripts
```bash
# iOS
./scripts/test-ios.sh

# Android
./scripts/test-android.sh
```

## 📊 Test Reports & Documentation

### HTML Report
Setelah menjalankan test, buka `test-report.html` di browser untuk melihat:
- ✅ Test results (Pass/Fail)
- 📸 Screenshots otomatis
- ⏱️ Execution time
- 📋 Test logs
- 📈 Coverage information

### Screenshots
Screenshots otomatis disimpan di folder `screenshots/` dengan format:
```
{testName}_{stepName}_{timestamp}.png
```

Contoh:
- `login_start_2024-08-06T07-00-00.png`
- `login_username-entered_2024-08-06T07-00-01.png`
- `login_FAILED_2024-08-06T07-00-05.png`

## 🔧 Konfigurasi

### Update Selectors
Edit file `src/pages/LoginPage.js` untuk menyesuaikan dengan app Anda:

```javascript
get usernameField() {
  const isIOS = process.env.PLATFORM === 'ios';
  return isIOS 
    ? '~your-ios-accessibility-id'      // iOS
    : 'android=new UiSelector().resourceId("your.package:id/element")'; // Android
}
```

### Device Configuration
Edit capabilities di `src/helpers/appiumHelper.js`:

```javascript
getIOSCapabilities(appPath) {
  return {
    platformName: 'iOS',
    platformVersion: '16.0',        // Update sesuai versi
    deviceName: 'iPhone 14',        // Update sesuai device
    app: appPath,
    automationName: 'XCUITest'
  };
}
```

## 📝 Menulis Test Cases Baru

### 1. Buat Page Object
```javascript
// src/pages/NewPage.js
class NewPage {
  constructor(appiumHelper) {
    this.appium = appiumHelper;
  }
  
  get elementSelector() {
    // Your selectors here
  }
  
  async performAction() {
    // Your actions here
    await this.appium.takeScreenshot('action', 'step');
  }
}
```

### 2. Buat Test File
```javascript
// tests/newfeature.test.js
describe('New Feature', () => {
  test('should work correctly', async () => {
    // Your test logic
    await global.appiumHelper.takeScreenshot('test', 'checkpoint');
    expect(result).toBe(expected);
  });
});
```

## 🐛 Debugging

### 1. Appium Inspector
```bash
# Install Appium Inspector
# Download dari: https://github.com/appium/appium-inspector

# Gunakan untuk inspect elements dan mendapatkan selectors
```

### 2. Logs
```bash
# Verbose Appium logs
appium --log-level debug

# Jest verbose output
npm test -- --verbose
```

### 3. Screenshot Analysis
- Check folder `screenshots/` untuk visual debugging
- Screenshots otomatis diambil pada setiap step dan error

## 🚨 Common Issues

### 1. Driver tidak terhubung
```bash
# Check Appium server
curl http://localhost:4723/wd/hub/status

# Restart Appium
pkill -f appium
appium --port 4723
```

### 2. Element tidak ditemukan
- Gunakan Appium Inspector untuk mendapatkan selector yang benar
- Wait for element dengan timeout yang cukup
- Check apakah app sudah fully loaded

### 3. iOS Simulator issues
```bash
# Reset simulator
xcrun simctl erase all
xcrun simctl boot "iPhone 14"
```

### 4. Android Emulator issues
```bash
# List emulators
emulator -list-avds

# Start specific emulator
emulator -avd YOUR_AVD_NAME
```

## 📈 Best Practices

1. **Screenshots**: Ambil screenshot di setiap step penting
2. **Wait Strategies**: Selalu gunakan explicit waits
3. **Page Objects**: Organize selectors dan actions dalam page objects
4. **Test Data**: Pisahkan test data dari test logic
5. **Error Handling**: Handle errors dengan proper logging
6. **Parallel Testing**: Untuk speed, consider parallel execution

## 🔄 CI/CD Integration

### GitHub Actions Example:
```yaml
name: Mobile Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: macos-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: ./scripts/test-ios.sh
      - uses: actions/upload-artifact@v2
        with:
          name: test-reports
          path: |
            test-report.html
            screenshots/
```

## 📞 Support

Jika ada pertanyaan atau issues:
1. Check dokumentasi Appium: https://appium.io/docs/
2. Jest documentation: https://jestjs.io/docs/
3. WebDriverIO docs: https://webdriver.io/

---

**Happy Testing! 🎉**
