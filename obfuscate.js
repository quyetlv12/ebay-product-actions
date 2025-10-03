const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');
const path = require('path');

// Đọc file index.js gốc
const sourceCode = fs.readFileSync(path.join(__dirname, 'index.js'), 'utf8');

// Cấu hình obfuscation
const obfuscationOptions = {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.75,
    deadCodeInjection: true,
    deadCodeInjectionThreshold: 0.4,
    debugProtection: false, // Tắt để tránh lỗi khi debug
    debugProtectionInterval: 0,
    disableConsoleOutput: false, // Giữ console.log để debug nếu cần
    domainLock: [],
    domainLockRedirectUrl: 'about:blank',
    forceTransformStrings: [],
    identifierNamesCache: {},
    identifierNamesGenerator: 'hexadecimal',
    identifiersDictionary: [],
    identifiersPrefix: '',
    ignoreImports: false,
    inputFileName: '',
    log: false,
    numbersToExpressions: true,
    optionsPreset: 'default',
    renameGlobals: false,
    renameProperties: false,
    renamePropertiesMode: 'safe',
    reservedNames: [],
    reservedStrings: [],
    seed: 0,
    selfDefending: true,
    simplify: true,
    sourceMap: false,
    sourceMapBaseUrl: '',
    sourceMapFileName: '',
    sourceMapMode: 'separate',
    sourceMapSourcesMode: 'sources-content',
    splitStrings: true,
    splitStringsChunkLength: 10,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayCallsTransformThreshold: 0.5,
    stringArrayEncoding: ['base64'],
    stringArrayIndexShift: true,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayWrappersCount: 1,
    stringArrayWrappersChainedCalls: true,
    stringArrayWrappersParametersMaxCount: 2,
    stringArrayWrappersType: 'variable',
    stringArrayThreshold: 0.75,
    target: 'node',
    transformObjectKeys: true,
    unicodeEscapeSequence: false
};

console.log('🔒 Đang obfuscate thư viện...');

try {
    // Obfuscate code
    const obfuscationResult = JavaScriptObfuscator.obfuscate(sourceCode, obfuscationOptions);
    
    // Backup file gốc
    const backupPath = path.join(__dirname, 'index.original.js');
    if (!fs.existsSync(backupPath)) {
        fs.writeFileSync(backupPath, sourceCode);
        console.log('✅ Đã backup file gốc: index.original.js');
    }
    
    // Ghi file đã obfuscate
    fs.writeFileSync(path.join(__dirname, 'index.js'), obfuscationResult.getObfuscatedCode());
    
    console.log('✅ Obfuscation hoàn thành!');
    console.log('📁 File gốc được backup tại: index.original.js');
    console.log('📁 File đã mã hóa: index.js');
    
    // Hiển thị thống kê
    const originalSize = Buffer.byteLength(sourceCode, 'utf8');
    const obfuscatedSize = Buffer.byteLength(obfuscationResult.getObfuscatedCode(), 'utf8');
    
    console.log(`📊 Kích thước file gốc: ${originalSize} bytes`);
    console.log(`📊 Kích thước file mã hóa: ${obfuscatedSize} bytes`);
    console.log(`📊 Tỷ lệ thay đổi: ${((obfuscatedSize - originalSize) / originalSize * 100).toFixed(2)}%`);
    
} catch (error) {
    console.error('❌ Lỗi khi obfuscate:', error.message);
    process.exit(1);
}