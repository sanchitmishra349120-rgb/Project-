const generateBtn = document.getElementById('generate');
const testPaperDiv = document.getElementById('test-paper');

generateBtn.addEventListener('click', async () => {
    const rollno = document.getElementById('rollno').value || "XXXX";
        const college = document.getElementById('collegename').value || "ABC College";
            const date = document.getElementById('date').value || new Date().toLocaleDateString();
                const subject = document.getElementById('subject').value;

                    testPaperDiv.innerHTML = `<p>Generating test...</p>`;

                        try {
                                const res = await fetch('/generate', {
                                            method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                                    body: JSON.stringify({ rollno, college, date, subject })
                                                                            });

                                                                                    const data = await res.json();

                                                                                            // Render paper
                                                                                                    const { short, long } = data;
                                                                                                            testPaperDiv.innerHTML = `
                                                                                                                        <h2>${college} - ${subject} Test</h2>
                                                                                                                                    <p>Roll No: ${rollno} | Date: ${date}</p>
                                                                                                                                                <h3>Short Questions:</h3>
                                                                                                                                                            <ol>${short.map(q => `<li>${q}</li>`).join('')}</ol>
                                                                                                                                                                        <h3>Long Questions:</h3>
                                                                                                                                                                                    <ol>${long.map(q => `<li>${q}</li>`).join('')}</ol>
                                                                                                                                                                                            `;
                                                                                                                                                                                                } catch (err) {
                                                                                                                                                                                                        testPaperDiv.innerHTML = `<p style="color:red;">Error generating test. Check server/API key.</p>`;
                                                                                                                                                                                                                console.error(err);
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    });