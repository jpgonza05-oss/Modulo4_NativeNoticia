module.exports = (config) => {
  config.set({
    frameworks: ['jasmine'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-junit-reporter'),
    ],
    files: ['.tmp/specs.js'],
    reporters: ['progress', 'junit'],
    // Salida: reports/unit/test-results.xml
    junitReporter: {
      outputDir: 'reports/unit',
      outputFile: 'test-results.xml',
      useBrowserName: false,
      suite: 'unit',
    },
    browsers: [process.env.CI ? 'ChromeHeadlessCI' : 'ChromeHeadless'],
    customLaunchers: {
      ChromeHeadlessCI: { base: 'ChromeHeadless', flags: ['--no-sandbox'] },
    },
    singleRun: true,
  });
};
