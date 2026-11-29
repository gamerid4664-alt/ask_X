import express from "express"
import OpenAI from "openai";
import dotenv from "dotenv";


dotenv.config();


const app = express();
app.use(express.json())
app.use(express.static("public"));



app.post("/api/chat", async(req, res) => {
    const question = req.body.question;

    if(typeof question !== "string" || !question.trim()){
        return res.status(400).json({
            error: "Question is required and question must be non empty string"
        })
    }  

    
        try {
            const message = [
                {
                    "role": "system",
                    "content": "You are a helpfull assistant."
                },
                {
                    "role": "user",
                    "content": question
                }
            ] 

            const response = await openai.chat.completions.create({
                "model": "gpt-6-luna",
                messages: message,
            })
            const answer = response.choices[0].message?.content;
            console.log(answer)

            res.json({
                answer: answer
            })

        } catch (error) {
            console.error('OpenAI request failed', error)

            res.status(500).json({
                error: "Failed to generate a response."
            })
        }
    
})

const openai = new  OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

console.log("OpenAI clinet initialized successfully");


app.listen(3000, () =>{
    console.log("server running at http://localhost:3000");
})