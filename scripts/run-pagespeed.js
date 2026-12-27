import fs from 'node:fs/promises';

const target = process.env.TARGET_URL || 'https://www.indiapost.gov.in/';
const endpoint =
  'https://www.googleapis.com/pagespeedonline/v5/runPagespeed' +
  '?url=' + encodeURIComponent(target) +
  '&category=accessibility' +
  '&strategy=desktop';

console.log(`Running Lighthouse accessibility analysis for ${target}`);

const response = await fetch(endpoint);
if (!response.ok) {
  throw new Error(`PageSpeed API returned HTTP ${response.status}`);
}

const data = await response.json();
await fs.mkdir('docs/lighthouse', {recursive: true});
await fs.writeFile(
  'docs/lighthouse/indiapost-accessibility.json',
  JSON.stringify(data, null, 2),
  'utf8'
);

const score = data?.lighthouseResult?.categories?.accessibility?.score;
console.log(`Accessibility score: ${score == null ? 'not returned' : Math.round(score * 100)}`);
console.log('Saved docs/lighthouse/indiapost-accessibility.json');
