// Central registry. Each category groups related tools.
// To add a new tool: build a component in src/tools/, register it in
// src/tools/index.js, then add one metadata entry below.

export const categories = [
  {
    id: 'text',
    name: 'Text Tools',
    icon: 'Tx',
    description: 'Reshape, measure, and clean up raw text.',
    tools: [
      { id: 'case-converter', name: 'Case Converter', description: 'Switch between UPPER, lower, Title, camelCase and snake_case.' },
      { id: 'word-counter', name: 'Word & Character Counter', description: 'Live word, character, sentence and reading-time count.' },
      { id: 'text-diff', name: 'Text Diff Checker', description: 'Compare two blocks of text and highlight what changed.' },
      { id: 'duplicate-remover', name: 'Duplicate Line Remover', description: 'Strip repeated lines and optionally sort what remains.' },
      { id: 'slug-generator', name: 'Slug Generator', description: 'Turn any title into a clean, URL-safe slug.' },
      { id: 'typing-speed-test', name: 'Typing Speed Test', description: 'Type a random sentence and measure your WPM and accuracy.' },
    ],
  },
  {
    id: 'dev',
    name: 'Dev & Formatting',
    icon: '{ }',
    description: 'Formatters, encoders and everyday developer utilities.',
    tools: [
      { id: 'json-formatter', name: 'JSON Formatter', description: 'Pretty-print, validate or minify JSON.' },
      { id: 'base64', name: 'Base64 Encode / Decode', description: 'Convert text to and from Base64.' },
      { id: 'url-encoder', name: 'URL Encode / Decode', description: 'Escape or unescape URL components.' },
      { id: 'uuid-generator', name: 'UUID Generator', description: 'Generate v4 UUIDs, one at a time or in bulk.' },
      { id: 'hash-generator', name: 'Hash Generator', description: 'SHA-1 / SHA-256 / SHA-512 digest of any text.' },
      { id: 'timestamp-converter', name: 'Timestamp Converter', description: 'Convert between Unix time and readable dates.' },
      { id: 'css-gradient-generator', name: 'CSS Gradient Generator', description: 'Build a linear or radial gradient and copy the CSS.' },
      { id: 'box-shadow-generator', name: 'Box Shadow Generator', description: 'Dial in offset, blur, spread and color, copy the CSS.' },
      { id: 'gitignore-generator', name: '.gitignore Generator', description: 'Combine templates for common languages and frameworks.' },
      { id: 'readme-generator', name: 'README Generator', description: 'Fill a form, get a formatted Markdown README.' },
      { id: 'meta-tag-generator', name: 'Meta Tag & Open Graph Generator', description: 'Generate meta and OG tags with a live share-card preview.' },
      { id: 'user-agent-parser', name: 'User-Agent Parser', description: 'Parse your own browser, OS and device from navigator.userAgent.' },
    ],
  },
  {
    id: 'calculators',
    name: 'Calculators',
    icon: '=',
    description: 'Everyday math — units, money, dates and health.',
    tools: [
      { id: 'unit-converter', name: 'Unit Converter', description: 'Length, weight and temperature conversions.' },
      { id: 'percentage-calculator', name: 'Percentage Calculator', description: 'Find a percentage, an increase, or a change.' },
      { id: 'age-calculator', name: 'Age Calculator', description: 'Exact age in years, months and days from a birth date.' },
      { id: 'bmi-calculator', name: 'BMI Calculator', description: 'Body mass index from height and weight.' },
      { id: 'tip-calculator', name: 'Tip & Split Calculator', description: 'Work out a tip and split the bill across a group.' },
      { id: 'gst-calculator', name: 'GST Calculator', description: 'Add GST to an amount or pull it back out of a total.' },
      { id: 'income-tax-calculator', name: 'Income Tax Calculator (India)', description: 'New-regime slab-wise tax estimate for the current assessment year.' },
      { id: 'ctc-calculator', name: 'CTC to In-Hand Salary Calculator', description: 'Estimate monthly take-home pay from an annual CTC.' },
      { id: 'cgpa-converter', name: 'CGPA to Percentage Converter', description: 'Convert CGPA to a percentage with an adjustable multiplier.' },
      { id: 'invoice-generator', name: 'Invoice Generator', description: 'Fill in seller, buyer and line items, download a PDF invoice.' },
    ],
  },
  {
    id: 'color',
    name: 'Color Tools',
    icon: '\u25C9',
    description: 'Convert, mix and check color for design work.',
    tools: [
      { id: 'color-converter', name: 'HEX / RGB / HSL Converter', description: 'Convert a color between formats instantly.' },
      { id: 'palette-generator', name: 'Palette Generator', description: 'Generate a matching palette from one base color.' },
      { id: 'contrast-checker', name: 'Contrast Checker', description: 'Check WCAG AA / AAA contrast between two colors.' },
      { id: 'color-mixer', name: 'Color Mixer', description: 'Blend two colors and preview the result.' },
      { id: 'random-color', name: 'Random Color Generator', description: 'Generate random colors with one click.' },
    ],
  },
  {
    id: 'math',
    name: 'Math & Science',
    icon: '\u03A3',
    description: 'Number theory and base conversions.',
    tools: [
      { id: 'prime-checker', name: 'Prime Number Checker', description: 'Check primality and list nearby primes.' },
      { id: 'gcd-lcm', name: 'GCD / LCM Calculator', description: 'Greatest common divisor and least common multiple.' },
      { id: 'base-converter', name: 'Number Base Converter', description: 'Convert between binary, octal, decimal and hex.' },
    ],
  },
  {
    id: 'productivity',
    name: 'Productivity',
    icon: '\u23F1',
    description: 'Small daily helpers to stay focused.',
    tools: [
      { id: 'pomodoro', name: 'Pomodoro Timer', description: 'Focus/break cycles with a running session count.' },
      { id: 'scratchpad', name: 'Scratchpad', description: 'A note that auto-saves to this browser.' },
      { id: 'spinner-wheel', name: 'Decision Spinner', description: 'Add options and spin to pick one at random.' },
      { id: 'flashcard-app', name: 'Flashcard App', description: 'Add front/back cards and study with a flip mode, saved locally.' },
      { id: 'exam-countdown', name: 'Exam Countdown', description: 'Save multiple named exam dates, sorted by soonest, saved locally.' },
    ],
  },
  {
    id: 'security',
    name: 'Security',
    icon: '\u26E8',
    description: 'Passwords and basic safety checks.',
    tools: [
      { id: 'password-generator', name: 'Password Generator', description: 'Generate strong passwords with custom rules.' },
      { id: 'password-strength', name: 'Password Strength Checker', description: 'Estimate how strong a password is.' },
    ],
  },
  {
    id: 'time',
    name: 'Time & Scheduling',
    icon: '\u25F4',
    description: 'Clocks, timers and time-zone math.',
    tools: [
      { id: 'world-clock', name: 'World Clock', description: 'See the current time in several cities at once.' },
      { id: 'stopwatch', name: 'Stopwatch', description: 'Start, lap and reset a precise stopwatch.' },
      { id: 'countdown', name: 'Countdown Timer', description: 'Count down to any date and time.' },
    ],
  },
  {
    id: 'random',
    name: 'Random Generators',
    icon: '\u2685',
    description: 'Dice, numbers and quick random picks.',
    tools: [
      { id: 'random-number', name: 'Random Number Generator', description: 'Generate a random number in any range.' },
      { id: 'dice-roller', name: 'Dice Roller', description: 'Roll one or more dice of any size.' },
    ],
  },
  {
    id: 'documents',
    name: 'Document Tools',
    icon: '\u2637',
    description: 'Quick codes and signatures.',
    tools: [
      { id: 'qr-generator', name: 'QR Code Generator', description: 'Turn text or a link into a scannable QR code.' },
      { id: 'signature-pad', name: 'Signature Pad', description: 'Draw a signature and download it as an image.' },
      { id: 'receipt-maker', name: 'Receipt Maker', description: 'Add items, taxes/charges and a discount, then download a shop receipt as PDF.' },
    ],
  },
  {
    id: 'graphics',
    name: 'Graphics & Design',
    icon: '▣',
    description: 'Canvas-powered image generation and editing.',
    tools: [
      { id: 'favicon-generator', name: 'Favicon Generator', description: 'Resize an image into standard favicon sizes and download.' },
      { id: 'image-compressor', name: 'Image Compressor', description: 'Compress an image with a quality slider and compare sizes.' },
      { id: 'image-resizer', name: 'Image Resizer / Cropper', description: 'Crop and resize an image to exact target dimensions.' },
      { id: 'image-format-converter', name: 'Image Format Converter', description: 'Convert an image between PNG, JPG and WebP.' },
      { id: 'placeholder-image', name: 'Placeholder Image Generator', description: 'Generate a placeholder image with custom size, text and color.' },
      { id: 'letter-avatar', name: 'Letter Avatar Generator', description: 'Generate a circular initials avatar from a name.' },
    ],
  },
  {
    id: 'gov',
    name: 'Government / Form Helpers',
    icon: '⚑',
    description: 'Photo and signature specs for common Indian forms.',
    tools: [
      { id: 'photo-signature-resizer', name: 'Photo & Signature Resizer', description: 'Crop and compress a photo or signature to fit Aadhaar, SSC, UPSC, Passport or PAN specs.' },
    ],
  },
  {
    id: 'files',
    name: 'File Tools',
    icon: '☷',
    description: 'Hash, bundle and measure files, entirely on-device.',
    tools: [
      { id: 'file-hash-calculator', name: 'File Hash Calculator', description: 'Compute SHA-1 / SHA-256 of any file without uploading it.' },
      { id: 'zip-creator', name: 'ZIP Creator', description: 'Bundle multiple files into a downloadable .zip.' },
      { id: 'file-size-converter', name: 'File Size Converter', description: 'Convert between bytes, KB, MB, GB and TB.' },
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing & SEO',
    icon: '↗',
    description: 'Links, sitemaps and crawler rules for shipping pages.',
    tools: [
      { id: 'utm-builder', name: 'UTM Link Builder', description: 'Append source/medium/campaign parameters to a URL.' },
      { id: 'sitemap-generator', name: 'Sitemap.xml Generator', description: 'Turn a list of URLs into a valid sitemap.xml.' },
      { id: 'robots-generator', name: 'robots.txt Generator', description: 'Build allow/disallow rules and a sitemap reference.' },
    ],
  },
  {
    id: 'fun',
    name: 'Fun & Misc',
    icon: '\u2726',
    description: 'Small, playful extras.',
    tools: [
      { id: 'coin-flip', name: 'Coin Flip', description: 'Flip a coin, with a running heads/tails tally.' },
      { id: 'ascii-art', name: 'ASCII Art Generator', description: 'Turn short text into big ASCII-art letters.' },
    ],
  },
]

export const allTools = categories.flatMap((c) =>
  c.tools.map((t) => ({ ...t, categoryId: c.id, categoryName: c.name }))
)

export function getCategory(id) {
  return categories.find((c) => c.id === id)
}

export function getTool(categoryId, toolId) {
  const cat = getCategory(categoryId)
  return cat?.tools.find((t) => t.id === toolId)
}

export const totalToolCount = allTools.length
