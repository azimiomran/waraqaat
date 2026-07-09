const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('file:///Users/imranmbp14/waraqaat/akhsar/akhsar_osra.html', { waitUntil: 'networkidle0' }); // update the path to your HTML file
  await page.pdf({
    path: 'akhsar/akhsar_osra.pdf', //update the relative path to your output PDF file
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    margin: {
      top: '1px',
      bottom: '1px', // leave space for footer
    },
    footerTemplate: `
      <div style="font-size:14px; width:100%; text-align:center; color:gray; padding-top:5px;">
       <span class="pageNumber"></span>
      </div>
    `,
    headerTemplate: `<div></div>` // Empty header
  });
  await browser.close();
})();
