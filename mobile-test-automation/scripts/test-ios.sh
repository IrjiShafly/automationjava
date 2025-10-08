#!/bin/bash

echo "🍎 Starting iOS Test Automation..."

# Check if Appium server is running
if ! pgrep -f "appium" > /dev/null; then
    echo "📱 Starting Appium server..."
    appium --port 4723 &
    APPIUM_PID=$!
    sleep 5
else
    echo "✅ Appium server is already running"
fi

# Check if iOS Simulator is running
if ! xcrun simctl list devices | grep "Booted" > /dev/null; then
    echo "📱 Starting iOS Simulator..."
    xcrun simctl boot "iPhone 14"
    sleep 10
fi

# Set environment variables
export PLATFORM=ios
export APP_PATH="/path/to/your/app.ipa"  # Update this path

echo "🧪 Running iOS tests..."

# Run tests with coverage and report
npm run test:report

echo "📊 Test completed! Check test-report.html for results"

# Kill Appium if we started it
if [ ! -z "$APPIUM_PID" ]; then
    kill $APPIUM_PID
fi
