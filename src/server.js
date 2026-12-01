const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { generatePdf } = require("./pdfGenerator");

const app = express();
app.use(cors());
app.use(bodyParser.raw({ limit: "10mb", type: "text/html" }));
app.use(bodyParser.json({ limit: "10mb", type: "application/json" }));

app.get("/", (req, res) => res.status(200).json({ status: "ok" }));

app.post("/generate-pdf", async (req, res) => {
    try {
        let htmlContent;
        const contentType = req.headers["content-type"];
        if (contentType.includes("text/html")) {
            
            htmlContent = req.body.toString();

        } else if (contentType.includes("application/json")) {
            const { html } = req.body;
            htmlContent = html;
        } else {
            return res.status(400).json({ error: "Invalid content type. Use 'text/html' or 'application/json'." });
        }

        const pdfBuffer = await generatePdf(htmlContent);

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", 'inline; filename="document.pdf"');
        res.send(pdfBuffer);
    } catch (error) {
        console.error("Error generating PDF:", error);
        res.status(500).json({ error: "Failed to generate PDF" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
