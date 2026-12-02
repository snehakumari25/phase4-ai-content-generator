const userInput = document.getElementById("userInput");
const actionBtn = document.getElementById("actionbtn");
const output = document.getElementById("output");
const featureButtons = document.querySelectorAll(".feature");

const API_KEY = "";

let selectedFeature = "ask";

const buttonTexts = {
    ask: "Ask Gemini",
    summary: "Summarize Text",
    ideas: "Generate Ideas",
    definition: "Find Definition"
};

const placeholders = {
    ask: "Ask your question...",
    summary: "Paste the text you want to summarize...",
    ideas: "Enter a topic to generate ideas...",
    definition: "Enter a word to find its definition..."
};

featureButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedFeature = button.dataset.feature;

        featureButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        actionBtn.textContent = buttonText[selectedFeature];
        userInput.placeholder = placeholders[selectedFeature];

        output.textContent = "Your answer will appear here...";
    });
});

async function generateContent(prompt) {
    const  url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    const response = await fetch(url, {
  
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: prompt
                        }
                    ]
                }
            ]
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error?.message || "API request failed."
        );
    }

    const answer = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("");

    if (!answer) {
        throw new Error("No answer received from Gemini.");
    }

    return answer;
}

actionBtn.addEventListener("click", async () => {
    const userText = userInput.value.trim();

    if (userText === "") {
        output.textContent = "Please enter some text first.";
        return;
    }

    if (API_KEY === "YOUR_GEMINI_API_KEY") {
        output.textContent = "Please add your Gemini API key.";
        return;
    }

    let prompt = "";

    if (selectedFeature === "ask") {
        prompt = `Answer this question in simple English in 2 to 3 lines: ${userText}`;
    } else if (selectedFeature === "summary") {
        prompt = `Summarize this text in simple English in 5 to 6 lines: ${userText}`;
    } else if (selectedFeature === "ideas") {
        prompt = `Generate 5 creative ideas about this topic. Explain each idea briefly in simple English: ${userText}`;
    } else if (selectedFeature === "definition") {
        prompt = `Explain the meaning of "${userText}" in simple English in 2 to 3 lines and give one example.`;
    }

    actionBtn.disabled = true;
    actionBtn.textContent = "Generating...";
    output.textContent = "Please wait, generating your answer...";

    try {
        const answer = await generateContent(prompt);
        output.textContent = answer;

    } catch (error) {
        console.error("Error:", error);
        output.textContent = "Something went wrong: " + error.message;

    } finally {
        actionBtn.disabled = false;
        actionBtn.textContent = buttonTexts[selectedFeature];
    }
});





const express=require("express");
const app=express();

app.get("/about",(req,res)=>{
    res.send("its telling about");
})

app.get("/course",(req,res)=>{
    res.send("it's all about my course");
})