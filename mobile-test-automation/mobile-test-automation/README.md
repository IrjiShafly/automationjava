# Mobile Test Automation

This project is designed for mobile test automation, providing a framework to create and run automated tests for mobile applications.

## Project Structure

```
mobile-test-automation
├── src
│   ├── tests
│   │   └── sampleTest.spec.ts
│   ├── config
│   │   └── index.ts
│   └── utils
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

To get started with the project, clone the repository and install the necessary dependencies:

```bash
git clone <repository-url>
cd mobile-test-automation
npm install
```

## Configuration

The configuration settings for the test automation framework can be found in `src/config/index.ts`. You can modify the base URL, timeout settings, and other constants as needed.

## Running Tests

To run the tests, use the following command:

```bash
npm test
```

Make sure to have the necessary testing libraries installed as specified in `package.json`.

## Writing Tests

You can create your test specifications in the `src/tests` directory. The `sampleTest.spec.ts` file contains a sample test suite that you can use as a reference for writing your own tests.

## Utilities

Utility functions that assist in the test automation process are located in `src/utils/index.ts`. You can add any helper methods that you find useful for your tests.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.