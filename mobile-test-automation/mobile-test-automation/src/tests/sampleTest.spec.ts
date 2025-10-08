import { expect } from 'chai';
import { mobileApp } from '../utils/index';

describe('Sample Mobile Test Suite', () => {
    it('should launch the mobile application', async () => {
        const isAppLaunched = await mobileApp.launch();
        expect(isAppLaunched).to.be.true;
    });

    it('should perform a login action', async () => {
        const loginSuccess = await mobileApp.login('testUser', 'testPassword');
        expect(loginSuccess).to.be.true;
    });

    it('should navigate to the home screen', async () => {
        const isHomeScreenVisible = await mobileApp.isHomeScreenVisible();
        expect(isHomeScreenVisible).to.be.true;
    });

    it('should log out successfully', async () => {
        const logoutSuccess = await mobileApp.logout();
        expect(logoutSuccess).to.be.true;
    });
});