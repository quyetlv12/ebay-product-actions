# eBay Product Actions Library

A comprehensive Node.js library for automating eBay product interactions using Puppeteer. This library provides natural, human-like automation for various eBay product page actions.

## Features

- **Image Interaction**: Click product images with natural delays and patterns
- **Natural Scrolling**: Scroll pages with human-like behavior
- **Product Details**: View and interact with product specifications
- **Reviews Management**: Browse and interact with product reviews
- **Seller Actions**: Save sellers, add to watchlist, contact sellers
- **Random Actions**: Perform randomized interactions to mimic real user behavior
- **Policy Navigation**: Navigate and read eBay policy pages

## Installation

```bash
npm install ebay-product-actions
```

## Prerequisites

This library requires Puppeteer as a peer dependency:

```bash
npm install puppeteer
```

## Usage

### Basic Example

```javascript
const {
  clickProductImages,
  scrollPageNaturally,
  viewProductDetails,
  viewProductReviews,
  performSaveSeller,
  performAddToWatchlist,
  performContactSeller,
  performRandomActions,
  processProductTab,
  openPolicyTab
} = require('ebay-product-actions');

// Example usage with Puppeteer
const puppeteer = require('puppeteer');

async function automateEbayProduct() {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  // Navigate to an eBay product page
  await page.goto('https://www.ebay.com/itm/your-product-url');
  
  // Create a simple config object
  const config = new Map();
  config.set('imageClickCount', 5);
  config.set('scrollSpeed', 'medium');
  
  // Click product images
  await clickProductImages(page, config);
  
  // Scroll the page naturally
  await scrollPageNaturally(page);
  
  // View product details
  await viewProductDetails(page);
  
  // View product reviews
  await viewProductReviews(page, browser);
  
  await browser.close();
}

automateEbayProduct();
```

### Advanced Usage

```javascript
// Process a complete product tab with all actions
await processProductTab(page, browser, config);

// Open and navigate policy tabs
await openPolicyTab(page, browser);

// Perform random actions to mimic human behavior
await performRandomActions(page, config);
```

## API Reference

### clickProductImages(page, config)
Clicks on product images with natural delays and randomization.

**Parameters:**
- `page` (Page): Puppeteer page object
- `config` (Map): Configuration object with settings

**Config Options:**
- `imageClickCount`: Number of images to click (default: 3, minimum: 5)

### scrollPageNaturally(page, config)
Scrolls the page with human-like behavior and natural delays.

**Parameters:**
- `page` (Page): Puppeteer page object
- `config` (Map): Configuration object (optional)

### viewProductDetails(page)
Interacts with product details section including specifications and descriptions.

**Parameters:**
- `page` (Page): Puppeteer page object

### viewProductReviews(page, browser)
Opens and navigates through product reviews in a new tab.

**Parameters:**
- `page` (Page): Puppeteer page object
- `browser` (Browser): Puppeteer browser object

### performSaveSeller(page)
Attempts to save the seller to favorites.

**Parameters:**
- `page` (Page): Puppeteer page object

### performAddToWatchlist(page)
Adds the product to the watchlist.

**Parameters:**
- `page` (Page): Puppeteer page object

### performContactSeller(page, browser)
Opens contact seller functionality in a new tab.

**Parameters:**
- `page` (Page): Puppeteer page object
- `browser` (Browser): Puppeteer browser object

### performRandomActions(page, config)
Performs a set of randomized actions to mimic natural user behavior.

**Parameters:**
- `page` (Page): Puppeteer page object
- `config` (Map): Configuration object

### processProductTab(page, browser, config)
Comprehensive function that processes a product tab with multiple actions.

**Parameters:**
- `page` (Page): Puppeteer page object
- `browser` (Browser): Puppeteer browser object
- `config` (Map): Configuration object

### openPolicyTab(page, browser)
Opens and navigates eBay policy pages.

**Parameters:**
- `page` (Page): Puppeteer page object
- `browser` (Browser): Puppeteer browser object

## Configuration

The library uses a Map-based configuration system. Common configuration options:

```javascript
const config = new Map();
config.set('imageClickCount', 5);        // Number of images to click
config.set('scrollSpeed', 'medium');     // Scrolling speed: 'slow', 'medium', 'fast'
config.set('actionDelay', 2000);         // Delay between actions in milliseconds
config.set('randomization', true);       // Enable randomized behavior
```

## Best Practices

1. **Natural Delays**: The library includes built-in natural delays. Avoid adding additional artificial delays.

2. **Error Handling**: Always wrap function calls in try-catch blocks:

```javascript
try {
  await clickProductImages(page, config);
} catch (error) {
  console.error('Error clicking images:', error);
}
```

3. **Browser Management**: Properly manage browser instances and close them when done.

4. **Rate Limiting**: Be respectful of eBay's servers and implement appropriate rate limiting.

## Requirements

- Node.js >= 14.0.0
- Puppeteer >= 21.0.0

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.