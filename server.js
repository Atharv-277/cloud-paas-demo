const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>My PaaS Cloud Application</title>
            <style>
                body {
                    font-family: Arial;
                    background: #eef2ff;
                    text-align: center;
                    padding: 50px;
                }
                .container {
                    background: white;
                    padding: 35px;
                    max-width: 650px;
                    margin: auto;
                    border-radius: 15px;
                }
                h1 { color: #2563eb; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Welcome to PaaS Cloud Computing!</h1>
                <h2>Application Deployed on Render</h2>

                <h3>Student Details</h3>
                <p>Name: Atharv Giridhar Patil</p>
                <p>Roll Number: 33353</p>
                <p>Lab: CCVL</p>
                <p>Class: TY11 M11</p>

                <h3>Technology Used</h3>
                <p>Platform: Render</p>
                <p>Runtime: Node.js</p>
                <p>Framework: Express.js</p>

                <h3>PaaS Application Running Successfully!</h3>
            </div>
        </body>
        </html>
    `);
});

app.get("/api/info", (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        student: "Atharv Giridhar Patil",
        rollNumber: "33353",
        message: "Application running successfully!",
        status: "Active"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});