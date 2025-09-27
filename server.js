const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Configuration, OpenAIApi } = require("openai");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));

const configuration = new Configuration({
    apiKey: "YOUR_OPENAI_API_KEY" // <-- Replace with your key
    });
    const openai = new OpenAIApi(configuration);

    app.post('/generate', async (req, res) => {
        const { subject } = req.body;

            const prompt = `
            Generate a test paper for ${subject} (3rd semester):
            - 5 unique short questions
            - 2 unique long questions
            Output in JSON format like: { "short": ["q1","q2"], "long": ["q1","q2"] }
            Questions should be realistic and exam-style, no repetitions.
                `;

                    try {
                            const response = await openai.createChatCompletion({
                                        model: "gpt-4",
                                                    messages: [{role: "user", content: prompt}],
                                                                temperature: 0.7
                                                                        });

                                                                                const content = response.data.choices[0].message.content;
                                                                                        let questions;
                                                                                                try { questions = JSON.parse(content); }
                                                                                                        catch { questions = { short: ["Error parsing questions"], long: ["Error parsing questions"] }; }

                                                                                                                res.json(questions);

                                                                                                                    } catch (error) {
                                                                                                                            console.error(error);
                                                                                                                                    res.json({ short: ["Error generating questions"], long: ["Error generating questions"] });
                                                                                                                                        }
                                                                                                                                        });

                                                                                                                                        const PORT = process.env.PORT || 3000;
                                                                                                                                        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));