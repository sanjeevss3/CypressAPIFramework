describe("POST Calls Create Body Data", () =>{

    it('Approach-1-POST Call Body with Hardcoded data', ()=>{
        const requestBody ={
                            title: "Test post",
                            body: "This is a post call",
                            userId: 101
                        }

          cy.request({  
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts/',
            body: requestBody
            })
            .then((response) =>{
                 console.log('API Response:', response);
                expect(response.status).to.eq(201)
                expect(response.body.title).to.eq("Test post") 
                expect(response.body.body).to.eq("This is a post call")
                expect(response.body.userId).to.eq(101)
               
            })
        })  
        
        
    it('Approach-2-POST Call Body-Dynamically generated data', ()=>{
        const requestBody ={
                            title: Math.random().toString().substring(2),
                            body:  Math.random().toString().substring(2),
                            userId: Math.random()
                        }

          cy.request({  
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts/',
            body: requestBody
            })
            .then((response) =>{
                 console.log('API Response:', response);
                expect(response.status).to.eq(201)
                expect(response.body.title).to.eq(requestBody.title) 
                expect(response.body.body).to.eq(requestBody.body)
                expect(response.body.userId).to.eq(requestBody.userId)
               
            })
        })  

    it('Approach-3-POST Call Body-From fixture json file', ()=>{
        cy.fixture('PostCall').then( (data)=>{
            const requestBody=data;
       

          cy.request({  
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts/',
            body: requestBody
            })
            .then((response) =>{
                 console.log('API Response:', response);
                expect(response.status).to.eq(201)
                expect(response.body.title).to.eq(requestBody.title) 
                expect(response.body.body).to.eq(requestBody.body)
                expect(response.body.userId).to.eq(requestBody.userId)

                expect(response.body).has.property('title', requestBody.title)
                expect(response.body).to.have.property('title', requestBody.title)
               
            })
        })      
     })    

})
