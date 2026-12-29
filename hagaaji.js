// Ku socodsii gudaha folder-ka website-ka:  node hagaaji.js
// Ma taabto backups/ iyo translated-staging/
const fs = require('fs');
if (!fs.existsSync('index.html') || !fs.existsSync('blog.html')) {
  console.error('Khalad: ku socodsii folder-ka uu ku jiro index.html'); process.exit(1);
}
const changed = new Set();
const read = f => fs.readFileSync(f, 'utf8');
function save(f, s) { if (s !== read(f)) { fs.writeFileSync(f, s); changed.add(f); } }
function edit(f, pairs) {
  if (!fs.existsSync(f)) return console.log('La waayay:', f);
  let s = read(f);
  for (const [a, b] of pairs) s = s.split(a).join(b);
  save(f, s);
}
const pages = fs.readdirSync('.').filter(f => f.endsWith('.html'));

// 1. Qoraalka AI ee jaban (:contentReference)
const names = {
  'aiforaffliate.html': {1:'ChatGPT', 5:'ChatGPT'},
  'aiforblogging.html': {2:'Grammarly', 3:'Google Keyword Planner', 4:'Ubersuggest', 5:'Yoast SEO', 6:'Rank Math', 7:'Canva', 8:'DALL·E'},
  'aiforbusinessonline.html': {3:'Canva', 4:'Google Keyword Planner'},
  'makemoneychatgpt.html': {0:'Canva', 1:'Grammarly', 2:'CapCut'},
};
for (const f of pages) save(f, read(f).replace(/:contentReference\[oaicite:(\d+)\]\{index=\d+\}[ \t]*/g,
  (m, n) => (names[f] && names[f][n]) ? names[f][n] + ' ' : ''));

// 2. Link-yada jaban
for (const f of pages) edit(f, [
  ['https://bit.ly/GetWebCheap', 'https://go.fiverr.com/visit/?bta=1166470&brand=fiverrmarketplace'],
  ['https://www.LearnTech.com/', 'https://learntech2027.com/'],
  ['Website: LearnTech.com', 'Website: learntech2027.com'],
  ['makingMoneyAI.html', 'makingmoneyai.html'],
  ['a English ', 'an English '],
]);

// 3. Bogag si qarsoodi ah u wareejinayay -> bog leh ogeysiis iyo badhan
const redirects = {
  'developer.html': ['Fiverr', 'https://go.fiverr.com/visit/?bta=1166470&brand=fiverrmarketplace'],
  'freeCreditAI.html': ['StoreClaw AI', 'https://www.awin1.com/cread.php?awinmid=126991&awinaffid=2990203&ued=https%3A%2F%2Fwww.storeclaw.ai%2F'],
  'onpay.html': ['OnPay', 'https://trkbst.com/c/2f7434dfMTA5MTM5OjQ1ODMx?s1=&s2=&s3='],
};
for (const [f, [name, url]] of Object.entries(redirects)) {
  if (!fs.existsSync(f)) continue;
  save(f, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>Visit ${name} | LearnTech</title>
<link rel="icon" href="./learntech-logo.png" type="image/png">
</head>
<body style="background:#0b0f19;color:#fff;font-family:sans-serif;text-align:center;padding:15vh 16px">
<h1>Visit ${name}</h1>
<p>Affiliate disclosure: this is an affiliate link. LearnTech may earn a commission at no extra cost to you.</p>
<p><a href="${url.replace(/&/g, '&amp;')}" rel="sponsored nofollow noopener" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none">Continue to ${name}</a></p>
<p><a href="./index.html" style="color:#93c5fd">Back to LearnTech</a></p>
</body>
</html>
`);
}
if (fs.existsSync('sitemap.xml'))
  save('sitemap.xml', read('sitemap.xml').replace(/\s*<url>\s*<loc>https:\/\/learntech2027\.com\/developer\.html<\/loc>\s*<\/url>/, ''));

// 4. Ogeysiis affiliate oo link kasta ag yaal
const aff = /<a\b[^>]*href=["']https:\/\/(?:go\.fiverr\.com|typeform\.partnerlinks\.io)[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>(?!\s*<small class="aff-note")/g;
for (const f of pages) {
  if (f in redirects) continue;
  save(f, read(f).replace(aff, a => {
    if (!/\srel=/.test(a)) a = a.replace('<a', '<a rel="sponsored nofollow noopener"');
    return a + ' <small class="aff-note">(affiliate link)</small>';
  }));
}
if (fs.existsSync('storeclowAI.html') && !read('storeclowAI.html').includes('This is an affiliate link'))
  edit('storeclowAI.html', [['The 300 credits are subject to', 'This is an affiliate link: LearnTech may earn a commission. The 300 credits are subject to']]);

// 5. Ballanqaadyada lacagta
edit('earnmoney.html', [
  ['How to Make $100/Day Using AI (Step-by-Step Guide 2026)', 'How to Start Earning Online Using AI (Step-by-Step Guide)'],
  ['Learn how to make $100 a day with AI using', 'Learn how to start earning online with AI using'],
  ['Make 100$ everyday on the internet💰', 'Start earning online with AI'],
  ['Many people are already making $50 to $200 a day using tools like ChatGPT, Fiverr, and other platforms.', 'Tools like ChatGPT can help you offer services on platforms such as Fiverr. Results vary and income is not guaranteed.'],
  ['a clear system to make $100 a day without any prior experience', 'a clear system to start offering services, even as a beginner'],
  ['To reach $100/day, you must', 'To earn online, you must'],
  ['Step 5: How To Reach $100/Day', 'Step 5: How Pricing Adds Up'],
  ['If you want to exceed $100/day:', 'If you want to grow:'],
  ['$100 a day is not difficult if you use AI correctly.', 'Earning online takes time and practice, and AI can help.'],
  ['$100 per day AI, ', ''],
]);
if (fs.existsSync('earnmoney.html') && !read('earnmoney.html').includes('not expected earnings'))
  edit('earnmoney.html', [['<li>$20 gig × 5 orders = $100</li>', '<li>$20 gig × 5 orders = $100</li>\n<li>These are arithmetic examples before platform fees, not expected earnings.</li>']]);
edit('blog.html', [['Make 100$ Every Day💵', 'Start Earning With AI'], ['make $100/day', 'earn with AI'], ['data-title="100$ Maalin Walba samee"', 'data-title="start earning with AI"']]);
if (fs.existsSync('aiforaffliate.html') && !read('aiforaffliate.html').includes('only an example'))
  save('aiforaffliate.html', read('aiforaffliate.html').replace(/you have \$5000/, 'you have $5000 (this is only an example, not a promise of income)'));

// 6. Tirada casharrada
edit('index.html', [['<strong>50+</strong> Lessons', '<strong>60+</strong> Lessons']]);
edit('blog.html', [['70+ Lessons', '60+ Lessons']]);

console.log(`La beddelay ${changed.size} file:`); [...changed].sort().forEach(f => console.log('  ' + f));
const left = pages.filter(f => /contentReference|bit\.ly/.test(read(f)));
console.log(left.length ? 'Weli ku hadhay: ' + left.join(', ') : 'Ma jiro contentReference ama bit.ly oo hadhay.');
