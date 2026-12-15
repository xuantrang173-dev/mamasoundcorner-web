// Xuất 6 ảnh thẻ trang /mien-phi: node tools/anh-mien-phi/render.js  (sửa chữ trong cards.html)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1080},deviceScaleFactor:2/3});
await p.goto('file://'+__dirname+'/cards.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
for(const id of ['qua','ebook','lf','lv','dm','app']) await p.locator('#'+id).screenshot({path:`${__dirname}/out-${id}.png`});
await b.close();console.log('Đổi out-*.png sang webp rồi chép vào public/img/mien-phi/');})();
