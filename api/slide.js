export default function handler(req, res) {
  const {
    type = 'cover',
    title = '',
    subtitle = '',
    author = '',
    description = '',
    key_idea = '',
    rank = '١',
    slide_num = '2',
    theme = '',
    n = '1'
  } = req.query;

  const t = decodeURIComponent(title);
  const s = decodeURIComponent(subtitle);
  const au = decodeURIComponent(author);
  const desc = decodeURIComponent(description);
  const ki = decodeURIComponent(key_idea);
  const th = decodeURIComponent(theme);

  const fonts = `<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">`;

  const base = `
    * { margin:0; padding:0; box-sizing:border-box; }
    html, body { width:1080px; height:1080px; overflow:hidden; }
  `;

  let html = '';

  if (type === 'cover') {
    html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${fonts}<style>
    ${base}
    body { background:#1A1208; font-family:'Cairo',sans-serif; position:relative; }
    .grid { position:absolute;inset:0;
      background-image:linear-gradient(rgba(200,134,10,0.05)1px,transparent 1px),linear-gradient(90deg,rgba(200,134,10,0.05)1px,transparent 1px);
      background-size:80px 80px; }
    .top-bar { position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#C8860A,#EFB84A,#C8860A); }
    .circle1 { position:absolute;width:600px;height:600px;border-radius:50%;border:1px solid rgba(200,134,10,0.07);top:-150px;left:-150px; }
    .circle2 { position:absolute;width:400px;height:400px;border-radius:50%;border:1px solid rgba(200,134,10,0.05);bottom:100px;right:-80px; }
    .logo { position:absolute;top:60px;right:60px;text-align:right; }
    .logo-ar { font-family:'Amiri',serif;font-size:48px;color:#C8860A;font-weight:700;line-height:1; }
    .logo-en { font-size:13px;color:rgba(200,134,10,0.4);letter-spacing:6px;margin-top:4px;direction:ltr;text-align:right; }
    .center { position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:130px 80px 200px;text-align:center; }
    .pill { background:rgba(200,134,10,0.12);border:1px solid rgba(200,134,10,0.3);color:#EFB84A;padding:12px 32px;border-radius:100px;font-size:22px;font-weight:600;margin-bottom:48px; }
    .main-title { font-family:'Amiri',serif;font-size:96px;color:#FBF7F0;line-height:1.15;font-weight:700;margin-bottom:32px; }
    .main-sub { font-size:28px;color:rgba(232,213,163,0.8);line-height:1.6;max-width:800px; }
    .bottom { position:absolute;bottom:0;left:0;right:0;height:130px;background:#C8860A;display:flex;align-items:center;justify-content:center;gap:16px; }
    .swipe { font-size:24px;color:#1A1208;font-weight:700; }
    </style></head><body>
    <div class="grid"></div>
    <div class="circle1"></div><div class="circle2"></div>
    <div class="top-bar"></div>
    <div class="logo"><div class="logo-ar">وَرَق</div><div class="logo-en">WARAQ</div></div>
    <div class="center">
      <div class="pill">📚 مكتبتك العربية في أوروبا</div>
      <div class="main-title">${t}</div>
      <div class="main-sub">${s}</div>
    </div>
    <div class="bottom"><span class="swipe">اسحب للاكتشاف ◀</span></div>
    </body></html>`;

  } else if (type === 'book-dark') {
    const num = parseInt(n) || 1;
    html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${fonts}<style>
    ${base}
    body { background:#1A1208; font-family:'Cairo',sans-serif; position:relative; }
    .top-line { position:absolute;top:0;left:0;right:0;height:5px;background:#C8860A; }
    .num-bg { position:absolute;bottom:40px;left:-30px;font-family:'Amiri',serif;font-size:560px;font-weight:700;color:rgba(200,134,10,0.045);line-height:1;direction:ltr; }
    .inner { position:absolute;inset:0;padding:80px 80px 100px;display:flex;flex-direction:column; }
    .rank { width:72px;height:72px;border-radius:50%;background:#C8860A;display:flex;align-items:center;justify-content:center;font-family:'Amiri',serif;font-size:40px;font-weight:700;color:#1A1208;margin-bottom:48px;flex-shrink:0; }
    .book-title { font-family:'Amiri',serif;font-size:80px;font-weight:700;color:#FBF7F0;line-height:1.2;margin-bottom:16px; }
    .book-author { font-size:30px;color:#C8860A;font-weight:600;margin-bottom:40px; }
    .sep { width:80px;height:3px;background:rgba(200,134,10,0.35);margin-bottom:40px;border-radius:2px;flex-shrink:0; }
    .desc { font-size:28px;color:rgba(232,213,163,0.85);line-height:1.7;flex:1;overflow:hidden; }
    .ki-box { background:rgba(200,134,10,0.1);border-right:5px solid #C8860A;padding:24px 28px;border-radius:10px;margin-top:36px;flex-shrink:0; }
    .ki-label { font-size:16px;color:rgba(200,134,10,0.55);margin-bottom:6px; }
    .ki-text { font-size:26px;font-weight:700;color:#EFB84A;line-height:1.4; }
    .footer { position:absolute;bottom:32px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center;direction:ltr; }
    .footer-logo { font-family:'Amiri',serif;font-size:22px;color:rgba(200,134,10,0.28); }
    .footer-num { font-size:18px;color:rgba(251,247,240,0.18); }
    </style></head><body>
    <div class="top-line"></div>
    <div class="num-bg">${num}</div>
    <div class="inner">
      <div class="rank">${rank}</div>
      <div class="book-title">${t}</div>
      <div class="book-author">✍️ ${au}</div>
      <div class="sep"></div>
      <div class="desc">${desc}</div>
      <div class="ki-box">
        <div class="ki-label">الفكرة الرئيسية</div>
        <div class="ki-text">💡 ${ki}</div>
      </div>
    </div>
    <div class="footer"><div class="footer-logo">وَرَق</div><div class="footer-num">${slide_num} / 7</div></div>
    </body></html>`;

  } else if (type === 'book-light') {
    const num = parseInt(n) || 1;
    html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${fonts}<style>
    ${base}
    body { background:#FBF7F0; font-family:'Cairo',sans-serif; position:relative; }
    .top-line { position:absolute;top:0;left:0;right:0;height:5px;background:#C8860A; }
    .num-bg { position:absolute;bottom:40px;left:-30px;font-family:'Amiri',serif;font-size:560px;font-weight:700;color:rgba(74,55,40,0.04);line-height:1;direction:ltr; }
    .inner { position:absolute;inset:0;padding:80px 80px 100px;display:flex;flex-direction:column; }
    .rank { width:72px;height:72px;border-radius:50%;background:#1A1208;display:flex;align-items:center;justify-content:center;font-family:'Amiri',serif;font-size:40px;font-weight:700;color:#C8860A;margin-bottom:48px;flex-shrink:0; }
    .book-title { font-family:'Amiri',serif;font-size:80px;font-weight:700;color:#1A1208;line-height:1.2;margin-bottom:16px; }
    .book-author { font-size:30px;color:#C8860A;font-weight:600;margin-bottom:40px; }
    .sep { width:80px;height:3px;background:rgba(26,18,8,0.15);margin-bottom:40px;border-radius:2px;flex-shrink:0; }
    .desc { font-size:28px;color:#4A3728;line-height:1.7;flex:1;overflow:hidden; }
    .ki-box { background:rgba(26,18,8,0.06);border-right:5px solid #1A1208;padding:24px 28px;border-radius:10px;margin-top:36px;flex-shrink:0; }
    .ki-label { font-size:16px;color:rgba(26,18,8,0.38);margin-bottom:6px; }
    .ki-text { font-size:26px;font-weight:700;color:#1A1208;line-height:1.4; }
    .footer { position:absolute;bottom:32px;left:60px;right:60px;display:flex;justify-content:space-between;align-items:center;direction:ltr; }
    .footer-logo { font-family:'Amiri',serif;font-size:22px;color:rgba(200,134,10,0.4); }
    .footer-num { font-size:18px;color:rgba(26,18,8,0.18); }
    </style></head><body>
    <div class="top-line"></div>
    <div class="num-bg">${num}</div>
    <div class="inner">
      <div class="rank">${rank}</div>
      <div class="book-title">${t}</div>
      <div class="book-author">✍️ ${au}</div>
      <div class="sep"></div>
      <div class="desc">${desc}</div>
      <div class="ki-box">
        <div class="ki-label">الفكرة الرئيسية</div>
        <div class="ki-text">💡 ${ki}</div>
      </div>
    </div>
    <div class="footer"><div class="footer-logo">وَرَق</div><div class="footer-num">${slide_num} / 7</div></div>
    </body></html>`;

  } else if (type === 'cta') {
    html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${fonts}<style>
    ${base}
    body { background:#C8860A; font-family:'Cairo',sans-serif; position:relative;overflow:hidden; }
    .lines { position:absolute;inset:0;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.025)0,rgba(255,255,255,0.025)1px,transparent 0,transparent 8%); }
    .c1 { position:absolute;width:750px;height:750px;border-radius:50%;border:1px solid rgba(26,18,8,0.07);top:-200px;right:-200px; }
    .c2 { position:absolute;width:500px;height:500px;border-radius:50%;border:1px solid rgba(26,18,8,0.05);bottom:-100px;left:-100px; }
    .inner { position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center; }
    .logo-ar { font-family:'Amiri',serif;font-size:180px;font-weight:700;color:#1A1208;line-height:1;margin-bottom:10px; }
    .logo-en { font-size:22px;letter-spacing:10px;color:rgba(26,18,8,0.4);direction:ltr;margin-bottom:60px; }
    .headline { font-size:72px;font-weight:900;color:#1A1208;line-height:1.2;margin-bottom:20px; }
    .tagline { font-size:32px;color:rgba(26,18,8,0.65);margin-bottom:60px; }
    .url-pill { background:#1A1208;color:#C8860A;padding:24px 80px;border-radius:100px;font-size:48px;font-weight:700;letter-spacing:2px;direction:ltr;margin-bottom:32px; }
    .bio { font-size:26px;color:rgba(26,18,8,0.5); }
    </style></head><body>
    <div class="lines"></div><div class="c1"></div><div class="c2"></div>
    <div class="inner">
      <div class="logo-ar">وَرَق</div>
      <div class="logo-en">W A R A Q</div>
      <div class="headline">اطلب كتابك الآن</div>
      <div class="tagline">توصيل لجميع أنحاء أوروبا 🌍</div>
      <div class="url-pill">waraq.eu</div>
      <div class="bio">↑ الرابط في البايو</div>
    </div>
    </body></html>`;
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.send(html);
}
