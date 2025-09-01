describe("HooksHeaderAndCookiesUsageAndVerfication", () => {

    let accessToken = null;
    before("tokenGeneration", () => {
        cy.request({
            method: "POST",
            url: "https://simple-books-api.click/api-clients",
            headers: {
                "Content-Type": "application/json",
            },
            body: {
                clientName: "Hakan",
                clientEmail: Math.random().toString(36).substring(2) + "@msn.com",
            },
        }).then((response) => {
            expect(response.status).to.eq(201);
            accessToken = response.body.accessToken;
            cy.log("Access Token: " + accessToken);
            Cypress.env("accessToken", accessToken);
        });
    });


    before("orderNewBook", () => {
        const token = Cypress.env("accessToken");
        cy.request({
            method: "POST",
            url: "https://simple-books-api.click/orders",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${accessToken}`,
            },
            body: {
                bookId: 1,
                customerName: "abcdNewCustname",
            },
        }).then((response) => {
            expect(response.status).to.eq(201);
            expect(response.body.created).to.eq(true);
        });
    });


    it('FetchOrderDetails', () => {
        cy.request({
            method: 'GET',
            url: 'https://simple-books-api.glitch.me/books/',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + accessToken
            }
        }).then((response) => {
            cy.log("Status: " + response.status);
            cy.log("Body: " + JSON.stringify(response.body));
            expect(response.status).to.eq(200)
            expect(response.body).has.length(6)
        });
    });


})