describe("HTTP Requests",()=>{

    it("GET HTTP Requests", ()=>{
        cy.request('GET', 'jsonplaceholder.typicode.com/posts/1')
        .its('status').should('equals', 200);
    })

    it("POST HTTP Request", () =>{
        cy.request({
            method: 'POST', 
            url: 'https://jsonplaceholder.typicode.com/posts/',
            body: {
                    title: "Test post",
                    body: "This is a post call",
                    userId: 101
                 }
                } )
        .its('status').should('equal', 201);        
    })

    it('PUT HTTP Call', () =>{
        cy.request({
            method: 'PUT',
            url: 'https://jsonplaceholder.typicode.com/posts/1',
            body: {
                    title: "Test post-Updated",
                    body: "This is a post call-Updated",
                    userId: 101
                 }
        })
        .its('status').should('equal', 200);
    })


    it('DELETE HTTP call', () =>{
        cy.request('DELETE', 'https://jsonplaceholder.typicode.com/posts/1')
        .its('status').should('equals', 200);

    })


})