class AutomationPracticeFormPage {

    visit() {
        cy.visit('/automation-practice-form');
    }

    enterFirstName(firstName) {
        cy.get('#firstName').type(firstName);
    }

    enterLastName(lastName) {
        cy.get('#lastName').type(lastName);
    }

    enterEmail(email) {
        cy.get('#userEmail').type(email);
    }

    selectGenderMale() {
        cy.get('#gender-radio-1').check({ force: true });
    }

    enterMobile(number) {
        cy.get('#userNumber').type(number);
    }

    setDateOfBirth() {
        cy.get('#dateOfBirthInput').click();
        cy.get('.react-datepicker__month-select').select('February');
        cy.get('.react-datepicker__year-select').select('1930');
        cy.get('.react-datepicker__day--028:not(.react-datepicker__day--outside-month)').click();
    }

    enterSubject(subject) {
        cy.get('#subjectsInput').type(`${subject}{enter}`);
    }

    selectMusicHobby() {
        cy.get('#hobbies-checkbox-3').check({ force: true });
    }

    uploadPicture() {
        cy.get('#uploadPicture').selectFile('cypress/files/photo.jpg');
    }

    selectState() {
        cy.get('#react-select-3-input').click({ force: true });
        cy.contains('NCR').click();
    }

    selectCity() {
        cy.get('#react-select-4-input').click({ force: true });
        cy.contains('Delhi').click();
    }

    submit() {
        cy.get('#submit').click({ force: true });
    }

    validateResults() {
        cy.get('.table-responsive').within(() => {
            cy.contains('td', 'Student Name').next().should('have.text', 'Peteris Ausejs');
            cy.contains('td', 'Student Email').next().should('have.text', 'Pagale112@inbox.lv');
            cy.contains('td', 'Gender').next().should('have.text', 'Male');
            cy.contains('td', 'Mobile').next().should('have.text', '2712345678');
            cy.contains('td', 'Date of Birth').next().should('have.text', '28 February,1930');
            cy.contains('td', 'Subjects').next().should('have.text', 'Economics');
            cy.contains('td', 'Hobbies').next().should('have.text', 'Music');
            cy.contains('td', 'Picture').next().should('have.text', 'photo.jpg');
            cy.contains('td', 'State and City').next().should('have.text', 'NCR Delhi');
        });
    }
}

export default AutomationPracticeFormPage;