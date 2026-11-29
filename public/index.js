

const chatForm = document.getElementById("chat-form")
const userInput = document.getElementById("user-input")
const chatbox = document.getElementById("chat-box")


chatForm.addEventListener('submit', function(event){
    event.preventDefault();
    const question = userInput.value

    //console.log(question)
    chatbox.textContent = `you : ${question}`


    fetch("/api/chat",{            // fetch send a request to your express endpoint
        method: "POST",           // method tells  the server we are submitting the data
        headers: {
            "Content-Type" : "application/json" //     An HTTP request is just text sent over the network. Without a header, the server does not know whether the body is plain text, HTML, form data, or JSON.
        
        },
        body: JSON.stringify({ question })   // convert the json object to json string
    })
    .then(response =>{
        if(!response.ok){
            throw new Error(`HTTP error ! status : ${response.status}`);
            
        }
        return response.json();
    })
    .then( data =>{
        const answer = data.answer
        
        const aiMessage = document.createElement("div")
        aiMessage.classList.add("message", "ai-message")
        aiMessage.textContent = answer

        chatbox.append(aiMessage)
        chatbox.scrollTop = chatbox.scrollHeight

    })
    .catch(error => {
        console.error("Failed to fetch chat response:", error)
});
    
})
