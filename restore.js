const fs = require('fs');
const path = require('path');

console.log('🔄 Đang khôi phục file gốc...');

try {
    const backupPath = path.join(__dirname, 'index.original.js');
    const targetPath = path.join(__dirname, 'index.js');
    
    if (!fs.existsSync(backupPath)) {
        console.error('❌ Không tìm thấy file backup: index.original.js');
        process.exit(1);
    }
    
    // Đọc file backup
    const originalCode = fs.readFileSync(backupPath, 'utf8');
    
    // Ghi đè file index.js
    fs.writeFileSync(targetPath, originalCode);
    
    console.log('✅ Đã khôi phục file gốc thành công!');
    console.log('📁 File index.js đã được khôi phục về trạng thái ban đầu');
    
} catch (error) {
    console.error('❌ Lỗi khi khôi phục:', error.message);
    process.exit(1);
}