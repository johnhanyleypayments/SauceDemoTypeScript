
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

    testDir: './tests',

    fullyParallel: false,

    retries: 0,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {

        baseURL: process.env.BASE_URL,

        headless: false,

        screenshot: 'on',

        trace: 'retain-on-failure',

        video: 'retain-on-failure',

        // Use the actual browser window size
        viewport: null,

        launchOptions: {
            args: ['--start-maximized']
        }
    },

    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                viewport: null,
                deviceScaleFactor: undefined
            }
        }
    ]

});