const chatForm = document.getElementById("chat-form")
const userInput = document.getElementById("user-input")
const chatbox = document.getElementById("chat-box")


chatForm.addEventListener('submit', function(event){
    event.preventDefault();
    const question = userInput.value

    //console.log(question)
    chatbox.textContent = `you : ${question}`
})
