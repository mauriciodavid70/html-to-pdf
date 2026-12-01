const playwright = require("playwright-core");

async function generatePdf(html) {
    const browser = await playwright.chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    
    const pdf = await page.pdf({ 
        format: "Letter",
        printBackground: true,
        margin: { top: "60px", right: "40px", bottom: "40px", left: "40px" },
        displayHeaderFooter: true,
        headerTemplate: `<div/>`,
        footerTemplate: `
            <div style="font-size:10px; width:100%; text-align:center; padding-bottom:20px;">
                Página <span class="pageNumber"></span> de <span class="totalPages"></span>
            </div>`,
        preferCSSPageSize: true });
    await browser.close();
    
    return pdf;
}

module.exports = { generatePdf };
