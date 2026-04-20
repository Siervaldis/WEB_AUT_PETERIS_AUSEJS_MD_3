import AutomationPracticeFormPage from '../pageObjects/automationPracticeFormPage';

describe('Automation Practice Form', () => {

    const formPage = new AutomationPracticeFormPage();

    it('fills and submits the form successfully', () => {

        formPage.visit();

        formPage.enterFirstName('Peteris');
        formPage.enterLastName('Ausejs');
        formPage.enterEmail('Pagale112@inbox.lv');
        formPage.selectGenderMale();
        formPage.enterMobile('2712345678');

        formPage.setDateOfBirth();

        formPage.enterSubject('Economics');
        formPage.selectMusicHobby();

        formPage.uploadPicture();

        formPage.selectState();
        formPage.selectCity();

        formPage.submit();

        formPage.validateResults();
    });

});