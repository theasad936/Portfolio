const fs = require('fs');
const puppeteer = require('puppeteer');
const axeCore = require('axe-core');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  const url = 'http://localhost:5174';

  try {
    await page.goto(url, { waitUntil: 'networkidle2' });
    await page.addScriptTag({ content: axeCore.source });

    const results = await page.evaluate(async () => {
      return await axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2aa', 'section508']
        }
      });
    });

    fs.writeFileSync('axe-report.json', JSON.stringify(results, null, 2));
    console.log('Accessibility audit complete. Results saved to axe-report.json');
    console.log(`Violations: ${results.violations.length}`);
    results.violations.forEach((violation) => {
      console.log(`- ${violation.id}: ${violation.help} (${violation.nodes.length} nodes)`);
    });
  } catch (error) {
    console.error('Accessibility audit failed:', error);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
