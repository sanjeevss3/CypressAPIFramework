describe("PassQueryParameterInAnAPI", () => {

    const queryParams = { page: 1 }
    it("QueryParameterPassInAnAPI", () => {
        cy.request({
            method: 'GET',
            url: "https://reqres.in/api/users",
            sp: queryParams //Query parameters is denoted by sp

        })
            .then((response) => {
                expect(response.status).to.eq(200);
                expect(response.status).equal(200)
                expect(response.body.page).to.eq(1)
                expect(response.body.data).has.length(6)
                expect(response.body.data[0]).have.property('id', 1)
                expect(response.body.data[0]).has.property('first_name', 'George')
            })

    })
}) 