// Test file để kiểm tra thư viện có hoạt động không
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
} = require('./index.js');

console.log('🧪 Testing eBay Product Actions Library...');

// Kiểm tra tất cả functions có được export đúng không
const functions = [
  'clickProductImages',
  'scrollPageNaturally', 
  'viewProductDetails',
  'viewProductReviews',
  'performSaveSeller',
  'performAddToWatchlist',
  'performContactSeller',
  'performRandomActions',
  'processProductTab',
  'openPolicyTab'
];

let allFunctionsExist = true;

functions.forEach(funcName => {
  if (typeof eval(funcName) === 'function') {
    console.log(`✅ ${funcName} - OK`);
  } else {
    console.log(`❌ ${funcName} - MISSING`);
    allFunctionsExist = false;
  }
});

if (allFunctionsExist) {
  console.log('\n🎉 Tất cả functions đã được export thành công!');
  console.log('📦 Thư viện sẵn sàng để publish lên npm/git');
} else {
  console.log('\n⚠️  Có một số functions bị thiếu. Vui lòng kiểm tra lại.');
}

console.log('\n📋 Cách sử dụng:');
console.log('1. npm install puppeteer');
console.log('2. const ebayActions = require("ebay-product-actions");');
console.log('3. Sử dụng các functions như trong README.md');