#!/bin/bash

echo "🤖 Starting Android Test Automation..."

# Check if Appium server is running
if ! pgrep -f "appium" > /dev/null; then
    echo "📱 Starting Appium server..."
    appium --port 4723 &
    APPIUM_PID=$!
    sleep 5
else
    echo "✅ Appium server is already running"
fi

# Check if Android emulator is running
if ! adb devices | grep "emulator" > /dev/null; then
    echo "📱 Starting Android Emulator..."
    # Replace with your emulator name
    emulator -avd Pixel_4_API_30 -no-audio -no-window &
    sleep 30
fi

# Set environment variables
export PLATFORM=android
export APP_PATH="/path/to/your/app.apk"  # Update this path

echo "🧪 Running Android tests..."

# Run tests with coverage and report
npm run test:report

echo "📊 Test completed! Check test-report.html for results"

# Kill Appium if we started it
if [ ! -z "$APPIUM_PID" ]; then
    kill $APPIUM_PID
fi
