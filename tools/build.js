// Dựng web tĩnh VND Capital: node build.js <thư mục ra>
const fs=require('fs'),path=require('path');
const {ico,scene,S}=require('./data.js');
const {buildEn,enUrl}=require('./en.js');
// Phần hỏi đáp bổ sung và bài hướng dẫn: anh đã duyệt ảnh mẫu 27/12/2026 (SEO_NEW=0 để tắt)
const NEW=process.env.SEO_NEW!=='0';
// Bản tiếng Anh hỏi đáp và bài hướng dẫn: anh đã duyệt ảnh mẫu 28/12/2026 (EN_NEW=0 để tắt)
const NEWEN=NEW&&process.env.EN_NEW!=='0';
const geUrl=g=>`/en/guides/${require('./en-extra.js').EG[g.slug].slug}/`;
if(NEW)require('./extra.js')(S);
const {G:G0,CF:CF0}=require('./guides.js');const G=NEW?G0:[],CF=NEW?CF0:[];
const gUrl=g=>`/huong-dan/${g.slug}/`;
const PUB='2026-12-27';
const OUT=process.argv[2]; const BASE='https://vndc.622.vn';
const TODAY=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'});
const css=fs.readFileSync(path.join(__dirname,'fonts.css'),'utf8').replace(/\s*\n\s*/g,'')+fs.readFileSync(path.join(__dirname,'style.css'),'utf8')+`
.menu{display:none;margin-left:auto;position:relative}
.menu summary{list-style:none;cursor:pointer;min-height:44px;min-width:44px;display:grid;place-items:center;border:1px solid var(--rule);border-radius:6px;color:var(--n8)}
.menu summary::-webkit-details-marker{display:none}
.menu summary svg{width:22px;height:22px}
.menu div{position:absolute;right:0;top:50px;background:#fff;border:1px solid var(--rule);border-radius:10px;box-shadow:var(--sh);min-width:220px;padding:8px;display:grid}
.menu a{text-decoration:none;font-weight:600;padding:12px 14px;border-radius:6px}
.menu a:hover{background:var(--ice2);color:var(--n6)}
@media(max-width:980px){.menu{display:block}}
.login{min-height:40px;padding:0 18px;margin-left:8px}
@media(max-width:980px){.bar a.login{display:none!important}}
.lang{display:inline-grid;place-items:center;min-height:40px;min-width:44px;padding:0 10px;border:1px solid var(--rule);border-radius:6px;font-weight:700;font-size:14px;letter-spacing:.04em;text-decoration:none;color:var(--n8)}
.lang:hover,.lang:focus-visible{border-color:var(--n6);color:var(--n6)}
@media(max-width:980px){.bar .lang{margin-left:auto}.bar .lang~.menu{margin-left:8px}}
.more{margin-top:28px;max-width:820px;display:grid;gap:12px;color:var(--mute);font-size:16px;line-height:1.7}
.faq{margin-top:28px;display:grid;gap:12px;max-width:880px}
.faq details{background:#fff;border:1px solid var(--rule);border-radius:10px;padding:0 20px}
.faq summary{cursor:pointer;font-weight:600;padding:16px 0;color:var(--n8)}
.faq p{color:var(--mute);padding:0 0 16px;line-height:1.7}
.art{max-width:820px;display:grid;gap:14px;font-size:17px;line-height:1.75;color:#28384d}
.art h2{font-size:24px;margin-top:22px;color:var(--n8)}
.art ul,.art ol{padding-left:22px;display:grid;gap:8px}
.art a{color:var(--n6);font-weight:600}
.glist{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-top:24px}
.glist a{display:block;background:#fff;border:1px solid var(--rule);border-radius:10px;padding:18px 20px;text-decoration:none;color:var(--n8);font-weight:600;line-height:1.5}
.glist a:hover,.glist a:focus-visible{border-color:var(--n6);color:var(--n6)}
.glist small{display:block;margin-top:6px;color:var(--mute);font-weight:500;font-size:14px}
.fgrid .fh{font-family:Montserrat,sans-serif;color:#fff;font-size:15px;margin:0 0 14px;font-weight:700}
.hero h1 .tag{display:flex;width:fit-content;font-family:"Be Vietnam Pro",sans-serif;font-weight:500;font-size:15px;line-height:1.4}
`;
const C={name:'VND Capital',legal:'CÔNG TY TNHH VND CAPITAL',alt:'Công ty TNHH VND Capital',tax:'0202358493',tel:'078 555 2222',telI:'+84785552222',zalo:'https://zalo.me/0785552222',mail:'vndc@622.vn',addr:'Thôn Đồng Cống, xã Tiên Lãng, TP Hải Phòng, Việt Nam',map:'https://maps.app.goo.gl/qaU4WB8WgZWLLpEUA',cid:'https://www.google.com/maps?cid=10197360440022860017',rep:'Vũ Ngọc Dầu'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const short=t=>t.split(' · ')[0];
const url=x=>`/${x.slug}/`;
const phone='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const mailI='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H19.6zM4 8.6V17h16V8.6l-8 5.4z"/></svg>';
const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.2 3 3 6-6.4"/></svg>';
const arcs=(h)=>`<svg class="arcs" viewBox="0 0 1440 ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-linecap="round"><circle cx="1180" cy="${h/2}" r="420" stroke-opacity=".07" stroke-width="60"/><circle cx="1180" cy="${h/2}" r="300" stroke-opacity=".06" stroke-width="2"/><path d="M-40 ${h-120} C 300 ${h-300} 700 ${h-60} 1000 ${h-220} S 1300 ${h-260} 1500 ${h-340}" stroke-opacity=".07" stroke-width="2"/></g></svg>`;

const org={'@type':['Organization','LocalBusiness'],'@id':BASE+'/#org',name:C.name,alternateName:['VNDC','VND','VNDCapital','VND CAPITAL',C.alt,C.legal],legalName:C.legal,url:BASE+'/',logo:{'@type':'ImageObject',url:BASE+'/img/logo-vuong-512.png',width:512,height:512},image:BASE+'/img/og-vnd-capital.png',taxID:C.tax,vatID:C.tax,email:C.mail,telephone:C.telI,
 address:{'@type':'PostalAddress',streetAddress:'Thôn Đồng Cống, xã Tiên Lãng',addressLocality:'Hải Phòng',addressCountry:'VN'},
 hasMap:C.map,
 geo:{'@type':'GeoCoordinates',latitude:20.7244072,longitude:106.5436669},
 sameAs:[C.cid,'https://vndhome.622.vn/'],
 employee:{'@type':'Person','@id':BASE+'/#chu-tich',name:C.rep,jobTitle:'Chủ tịch',worksFor:{'@id':BASE+'/#org'}},
 founder:{'@id':BASE+'/#chu-tich'},
 areaServed:[{'@type':'City',name:'Hải Phòng'},{'@type':'Country',name:'Việt Nam'}],
 contactPoint:{'@type':'ContactPoint',telephone:C.telI,email:C.mail,contactType:'customer service',availableLanguage:['vi','en']},
 subOrganization:[{'@type':'Organization',name:'VND Home',url:'https://vndhome.622.vn/'},{'@type':'Organization',name:'Kiến Trúc VND'}],
 knowsAbout:[...S.map(x=>short(x.t)),'Quản lý đầu tư','Đầu tư khởi nghiệp','Phần mềm quản lý doanh nghiệp','Thuê xe container','Thuê xe tải chở hàng','Thiết kế nhà phố','Thiết kế nội thất','Bán hàng online đa kênh'],
 description:'Công ty TNHH VND Capital (VND CAPITAL, VNDC) đầu tư, quản lý đầu tư, nắm giữ tài sản và vận hành đa lĩnh vực: viết phần mềm, vận tải, nội thất, xây dựng, phần mềm, bất động sản, tư vấn quản lý, cho thuê máy móc thiết bị.'};

function head({title,desc,canon,ld,img='/img/og-vnd-capital.png',lang='vi',alt}){return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${canon}">${alt?`
<link rel="alternate" hreflang="vi" href="${BASE}${alt.vi}">
<link rel="alternate" hreflang="en" href="${BASE}${alt.en}">
<link rel="alternate" hreflang="x-default" href="${BASE}${alt.vi}">`:''}
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="msvalidate.01" content="896674DEF3113DE113008CF3EB4F1B58">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VND Capital">
<meta property="og:locale" content="${lang==='en'?'en_US':'vi_VN'}">
<meta property="og:locale:alternate" content="${lang==='en'?'vi_VN':'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${canon}">
<meta property="og:image" content="${BASE}${img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="48x48" href="/img/icon-48.png">
<link rel="icon" type="image/png" sizes="96x96" href="/img/icon-96.png">
<link rel="icon" type="image/png" sizes="144x144" href="/img/icon-144.png">
<link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
<meta name="application-name" content="VND Capital">
<meta name="apple-mobile-web-app-title" content="VND Capital">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0a2c55">
<link rel="preload" href="/fonts/bevietnampro-latin-d75069.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/montserrat-latin-e56e84.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':ld}).replace(/</g,'\\u003c')}</script>
</head>
<body>
`;}
const links=[['/#linh-vuc','Lĩnh vực'],['/#gioi-thieu','Giới thiệu'],['/#phap-ly','Pháp lý'],['/#lien-he','Liên hệ']];
const header=`<header>
  <div class="wrap bar">
    <a class="brand" href="/" aria-label="VND Capital, trang chủ"><picture><source srcset="/img/logo-day-du.avif" type="image/avif"><img src="/img/logo-day-du.webp" alt="Công ty TNHH VND Capital" width="300" height="106" fetchpriority="high"></picture></a>
    <nav aria-label="Mục chính"><a href="/">Trang chủ</a>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}</nav>
    <a class="lang" href="{{EN}}" hreflang="en" lang="en" title="English">EN</a>
    <a class="btn b-pri login" href="/vnd-viec/" rel="noopener">Đăng nhập</a>
    <details class="menu"><summary aria-label="Mở menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary><div><a href="/">Trang chủ</a>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}<a href="/vnd-viec/" rel="noopener">Đăng nhập</a><a href="{{EN}}" hreflang="en" lang="en">English</a></div></details>
  </div>
</header>
`;
const footer=`<footer>
  <div class="wrap fgrid">
    <div><picture><source srcset="/img/logo-day-du-trang.avif" type="image/avif"><img src="/img/logo-day-du-trang.webp" alt="VND Capital" width="480" height="169" loading="lazy" decoding="async"></picture><p>Công ty TNHH VND Capital<br>Mã số doanh nghiệp ${C.tax}</p></div>
    <div><p class="fh">Lĩnh vực</p><ul>${S.map(x=>`<li><a href="${url(x)}">${short(x.t)}</a></li>`).join('')}</ul></div>
    <div><p class="fh">Công ty</p><ul><li><a href="/#gioi-thieu">Giới thiệu</a></li><li><a href="/#phap-ly">Thông tin pháp lý</a></li><li><a href="/#lien-he">Liên hệ</a></li>${NEW?'<li><a href="/huong-dan/">Hỏi đáp &amp; hướng dẫn</a></li>':''}<li><a href="https://vndhome.622.vn/">VND Home</a></li><li><a href="/en/" hreflang="en" lang="en">English</a></li></ul></div>
    <div><p class="fh">Liên hệ</p><ul><li><a href="tel:${C.telI}">${C.tel}</a></li><li><a href="mailto:${C.mail}">${C.mail}</a></li><li><a class="map" href="${C.map}" rel="noopener">Xem bản đồ</a></li></ul></div>
  </div>
  <div class="wrap fbot"><span>© ${TODAY.slice(0,4)} Công ty TNHH VND Capital. Bảo lưu mọi quyền.</span><span>vndc.622.vn</span></div>
</footer>
<div class="float">
  <a href="${C.zalo}" style="background:#0068ff" aria-label="Nhắn Zalo" rel="noopener">Zalo</a>
  <a href="tel:${C.telI}" style="background:#0f3d72" aria-label="Gọi ${C.tel}">${phone}</a>
</div>
</body>
</html>
`;
const card=x=>`<a class="card" href="${url(x)}"><div class="pic">${scene(x.id)}</div><div class="bd"><h3>${x.t}</h3><p>${x.s}</p><span class="lk">Tìm hiểu thêm →</span></div></a>`;

// ---------- trang chủ
const homeDesc='VND Capital (VNDC), Công ty TNHH VND Capital, MSDN 0202358493: đầu tư và quản lý đầu tư, viết phần mềm theo yêu cầu, cho thuê xe tải, xe container, nội thất VND Home, Kiến Trúc VND, bất động sản, tư vấn quản lý.';
const home=head({title:'VND Capital (VNDC) | Công ty TNHH VND Capital: đầu tư, quản lý đầu tư, phần mềm',desc:homeDesc,canon:'/',alt:{vi:'/',en:'/en/'},ld:[org,{'@type':'WebSite','@id':BASE+'/#web',name:'VND Capital',alternateName:['VNDC','VNDCapital','Công ty TNHH VND Capital'],url:BASE+'/',inLanguage:'vi',publisher:{'@id':BASE+'/#org'}},{'@type':'ItemList',name:'Lĩnh vực hoạt động của VND Capital',itemListElement:S.map((x,i)=>({'@type':'ListItem',position:i+1,name:short(x.t),url:BASE+url(x)}))}]})+header.replace(/\{\{EN\}\}/g,'/en/')+`<main>
  <section class="hero" id="trang-chu">
    ${arcs(640)}
    <div class="wrap">
      <div>
        <h1><span class="tag"><i></i>Công ty TNHH VND Capital</span>Kiến tạo giá trị bền vững vượt thời gian</h1>
        <p class="lead">VND Capital đầu tư, nắm giữ tài sản và trực tiếp vận hành các mảng vận tải, nội thất, xây dựng, phần mềm, bất động sản và tư vấn quản lý.</p>
        <div class="cta">
          <a class="btn b-w" href="#linh-vuc">Khám phá lĩnh vực</a>
          <a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo ${C.tel}</a>
        </div>
      </div>
      <div class="emblem"><picture><source srcset="/img/logo-tron-trang.avif" type="image/avif"><img src="/img/logo-tron-trang.webp" alt="" width="400" height="410" decoding="async"></picture></div>
    </div>
  </section>
  <div class="quick"><div class="wrap"><nav class="qbox" aria-label="Truy cập nhanh lĩnh vực">${S.map(x=>`<a href="${url(x)}"><span class="qi">${ico(x.ic)}</span>${x.q}</a>`).join('')}</nav></div></div>
  <section class="sec" id="linh-vuc">
    <div class="wrap">
      <div class="head">
        <div><p class="over">Lĩnh vực hoạt động</p><h2>Một công ty, nhiều lĩnh vực chuyên sâu</h2></div>
        <p class="lead">Mỗi lĩnh vực có đội ngũ, quy trình và đầu mối riêng. Chọn lĩnh vực để xem dịch vụ và các bước làm việc.</p>
      </div>
      <div class="cards">${S.map(card).join('')}</div>
    </div>
  </section>
  <section class="sec about" id="gioi-thieu">
    <div class="wrap">
      <div class="aimg">
        <svg viewBox="0 0 500 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".12"><circle cx="250" cy="200" r="180" stroke-width="30"/><circle cx="250" cy="200" r="230" stroke-width="1.5"/><circle cx="250" cy="200" r="130" stroke-width="1.5"/></g></svg>
        <picture><source srcset="/img/logo-day-du-trang.avif" type="image/avif"><img src="/img/logo-day-du-trang.webp" alt="Logo Công ty TNHH VND Capital" width="480" height="169" loading="lazy" decoding="async"></picture>
      </div>
      <div>
        <p class="over">Về chúng tôi</p>
        <h2>Về VND Capital</h2>
        <p class="lead" style="margin-top:16px">Công ty TNHH VND Capital (tên viết tắt VND CAPITAL, thường gọi là VNDC hay VNDCapital) đầu tư, góp vốn, quản lý đầu tư và nắm giữ tài sản, đồng thời trực tiếp vận hành các mảng kinh doanh của mình, trong đó có viết phần mềm theo yêu cầu cho doanh nghiệp.</p>
        <p class="lead">Mỗi lĩnh vực có thương hiệu và đầu mối riêng, như VND Home cho nội thất và Kiến Trúc VND cho thiết kế, thi công xây dựng.</p>
        <div class="vals">
          <div><b>Minh bạch</b><span>Hợp đồng và báo giá rõ ràng trước khi làm.</span></div>
          <div><b>Chuyên sâu</b><span>Mỗi lĩnh vực có quy trình riêng.</span></div>
          <div><b>Một đầu mối</b><span>Một số điện thoại cho mọi nhu cầu.</span></div>
        </div>
      </div>
    </div>
  </section>
  <section class="sec" id="phap-ly">
    <div class="wrap">
      <div class="head"><div><p class="over">Thông tin doanh nghiệp</p><h2>Pháp lý và liên hệ</h2></div></div>
      <div class="lc">
        <div class="panel">
          <h3>Thông tin pháp lý</h3>
          <table><tbody>
            <tr><td>Tên công ty</td><td>${C.legal}</td></tr>
            <tr><td>Tên viết tắt</td><td>VND CAPITAL</td></tr>
            <tr><td>Mã số doanh nghiệp</td><td>${C.tax}</td></tr>
            <tr><td>Địa chỉ trụ sở</td><td>${C.addr} · <a class="map" href="${C.map}" rel="noopener">Xem bản đồ</a></td></tr>
            <tr><td>Người đại diện theo pháp luật</td><td>Ông ${C.rep}, Chủ tịch</td></tr>
          </tbody></table>
        </div>
        <div class="panel cpanel" id="lien-he">
          <h3>Liên hệ</h3>
          <p class="lead">Cho chúng tôi biết anh chị cần gì, đầu mối sẽ chuyển đúng bộ phận phụ trách.</p>
          <div class="ci"><span class="ii">${phone}</span><span><small>Hotline, Zalo</small><b><a href="tel:${C.telI}">${C.tel}</a></b></span></div>
          <div class="ci"><span class="ii">${mailI}</span><span><small>Email</small><b><a href="mailto:${C.mail}">${C.mail}</a></b></span></div>
          <div class="cta"><a class="btn b-w" href="tel:${C.telI}">Gọi ngay</a><a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo</a></div>
        </div>
      </div>
    </div>
  </section>
</main>
`+footer;

const files={'index.html':home};
// ---------- trang chi tiết
for(const x of S){
  const others=S.filter(s=>s!==x).slice(0,4);
  const title=x.tt||`${x.t.replace(' · ',': ')} | VND Capital`;
  const desc=`${x.s} ${x.i}`.slice(0,155).replace(/\s\S*$/,'')+'…';
  const ld=[org,{'@type':'Service','@id':BASE+url(x)+'#service',name:x.t,description:x.i,provider:{'@id':BASE+'/#org'},areaServed:'VN',serviceType:short(x.t),url:BASE+url(x),hasOfferCatalog:{'@type':'OfferCatalog',name:short(x.t),itemListElement:x.v.map(v=>({'@type':'Offer',itemOffered:{'@type':'Service',name:v}}))}},
   ...(x.f?[{'@type':'FAQPage',mainEntity:x.f.map(q=>({'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}}))}]:[]),
   {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Trang chủ',item:BASE+'/'},{'@type':'ListItem',position:2,name:'Lĩnh vực',item:BASE+'/#linh-vuc'},{'@type':'ListItem',position:3,name:short(x.t),item:BASE+url(x)}]}];
  files[x.slug+'/index.html']=head({title,desc,canon:url(x),alt:{vi:url(x),en:enUrl(x.id)},ld})+header.replace(/\{\{EN\}\}/g,enUrl(x.id))+`<main>
  <section class="dhero">
    ${arcs(500)}
    <div class="wrap">
      <div>
        <nav class="crumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>/</span><a href="/#linh-vuc">Lĩnh vực</a><span>/</span><span>${short(x.t)}</span></nav>
        <h1>${x.t}</h1>
        <p class="lead">${x.i}</p>
        <div class="cta"><a class="btn b-w" href="tel:${C.telI}">Gọi ${C.tel}</a><a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo</a></div>
      </div>
      <div class="dpic">${scene(x.id)}</div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap">
      <p class="over">Dịch vụ</p>
      <h2>Chúng tôi cung cấp</h2>
      <div class="svc">${x.v.map(v=>`<div>${check}<span>${v}</span></div>`).join('')}</div>
      ${x.m?`<div class="more">${x.m.map(t=>`<p>${t}</p>`).join('')}</div>`:''}
      ${x.ext?`<div class="ext"><a class="btn b-o" href="${x.ext[1]}">${x.ext[0]} →</a></div>`:''}
    </div>
  </section>
  <section class="sec proc">
    <div class="wrap">
      <p class="over">Quy trình</p>
      <h2>Các bước làm việc</h2>
      <ol class="steps">${x.p.map(p=>`<li><div><h3>${p[0]}</h3><p>${p[1]}</p></div></li>`).join('')}</ol>
    </div>
  </section>${x.f?`
  <section class="sec">
    <div class="wrap">
      <p class="over">Hỏi đáp</p>
      <h2>Câu hỏi thường gặp</h2>
      <div class="faq">${x.f.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>
    </div>
  </section>`:''}
${G.some(g=>g.rel===x.id)?`
  <section class="sec">
    <div class="wrap">
      <p class="over">Hướng dẫn</p>
      <h2>Bài viết liên quan</h2>
      <div class="glist">${G.filter(g=>g.rel===x.id).map(g=>`<a href="${gUrl(g)}">${g.t}</a>`).join('')}</div>
    </div>
  </section>`:''}
  <section class="sec">
    <div class="wrap">
      <div class="cband"><div><h3>Cần trao đổi thêm về lĩnh vực này?</h3><p>Gọi hoặc nhắn Zalo để được tư vấn trực tiếp.</p></div><div class="cta"><a class="btn b-w" href="tel:${C.telI}">Gọi ${C.tel}</a><a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo</a></div></div>
      <div class="head" style="margin:56px 0 24px"><h2>Lĩnh vực khác</h2></div>
      <div class="cards">${others.map(card).join('')}</div>
    </div>
  </section>
</main>
`+footer;
}
// ---------- bài hướng dẫn + trang Hỏi đáp & hướng dẫn
const faqLd=f=>({'@type':'FAQPage',mainEntity:f.map(q=>({'@type':'Question',name:q[0],acceptedAnswer:{'@type':'Answer',text:q[1]}}))});
const faqHtml=f=>`<div class="faq">${f.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}</div>`;
const body=b=>b.map(([k,v])=>k==='h'?`<h2>${v}</h2>`:k==='p'?`<p>${v}</p>`:`<${k}>${v.map(i=>`<li>${i}</li>`).join('')}</${k}>`).join('\n        ');
const hubCrumb={'@type':'ListItem',position:2,name:'Hỏi đáp & hướng dẫn',item:BASE+'/huong-dan/'};
for(const g of G){
  const r=S.find(s=>s.id===g.rel);
  const ld=[org,{'@type':'Article','@id':BASE+gUrl(g)+'#article',headline:g.t,description:g.d,inLanguage:'vi',datePublished:PUB,dateModified:g.u||PUB,author:{'@id':BASE+'/#org'},publisher:{'@id':BASE+'/#org'},mainEntityOfPage:BASE+gUrl(g),image:BASE+'/img/og-vnd-capital.png',about:{'@id':BASE+url(r)+'#service'}},
   faqLd(g.f),{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Trang chủ',item:BASE+'/'},hubCrumb,{'@type':'ListItem',position:3,name:g.t,item:BASE+gUrl(g)}]}];
  const more=G.filter(o=>o!==g&&o.rel===g.rel).concat(G.filter(o=>o!==g&&o.rel!==g.rel)).slice(0,4);
  files['huong-dan/'+g.slug+'/index.html']=head({title:g.tt,desc:g.d,canon:gUrl(g),ld,alt:NEWEN?{vi:gUrl(g),en:geUrl(g)}:undefined})+header.replace(/\{\{EN\}\}/g,NEWEN?geUrl(g):'/en/')+`<main>
  <section class="dhero">
    ${arcs(500)}
    <div class="wrap">
      <div>
        <nav class="crumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>/</span><a href="/huong-dan/">Hỏi đáp &amp; hướng dẫn</a><span>/</span><span>${short(r.t)}</span></nav>
        <h1>${g.t}</h1>
        <p class="lead">${g.lead}</p>
        <div class="cta"><a class="btn b-w" href="tel:${C.telI}">Gọi ${C.tel}</a><a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo</a></div>
      </div>
      <div class="dpic">${scene(r.id)}</div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap">
      <article class="art">
        ${body(g.b)}
        <p>Xem dịch vụ: <a href="${url(r)}">${r.t}</a></p>
      </article>
    </div>
  </section>
  <section class="sec">
    <div class="wrap">
      <p class="over">Hỏi đáp</p>
      <h2>Câu hỏi thường gặp</h2>
      ${faqHtml(g.f)}
    </div>
  </section>
  <section class="sec">
    <div class="wrap">
      <div class="cband"><div><h3>Cần tư vấn trực tiếp?</h3><p>Gọi hoặc nhắn Zalo để được trả lời nhanh.</p></div><div class="cta"><a class="btn b-w" href="tel:${C.telI}">Gọi ${C.tel}</a><a class="btn b-wo" href="${C.zalo}" rel="noopener">Nhắn Zalo</a></div></div>
      <div class="head" style="margin:56px 0 0"><h2>Bài viết khác</h2></div>
      <div class="glist">${more.map(o=>`<a href="${gUrl(o)}">${o.t}<small>${short(S.find(s=>s.id===o.rel).t)}</small></a>`).join('')}</div>
    </div>
  </section>
</main>
`+footer;
}
if(NEW){
  const ld=[org,{'@type':'CollectionPage','@id':BASE+'/huong-dan/#page',name:'Hỏi đáp & hướng dẫn | VND Capital',inLanguage:'vi',isPartOf:{'@id':BASE+'/#web'},about:{'@id':BASE+'/#org'}},
   {'@type':'ItemList',itemListElement:G.map((g,i)=>({'@type':'ListItem',position:i+1,name:g.t,url:BASE+gUrl(g)}))},faqLd(CF),
   {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Trang chủ',item:BASE+'/'},hubCrumb]}];
  files['huong-dan/index.html']=head({title:'Hỏi đáp & hướng dẫn: VND Capital là công ty gì, thuê xe, phần mềm, đầu tư | VND Capital',desc:'Giải đáp về Công ty TNHH VND Capital (VNDC) và các bài hướng dẫn: thuê xe container, xe tải, viết phần mềm quản lý, gọi vốn khởi nghiệp, xây nhà, thuê nhà, thuê thiết bị.',canon:'/huong-dan/',ld,alt:NEWEN?{vi:'/huong-dan/',en:'/en/guides/'}:undefined})+header.replace(/\{\{EN\}\}/g,NEWEN?'/en/guides/':'/en/')+`<main>
  <section class="dhero">
    ${arcs(500)}
    <div class="wrap">
      <div>
        <nav class="crumb" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>/</span><span>Hỏi đáp &amp; hướng dẫn</span></nav>
        <h1>Hỏi đáp &amp; hướng dẫn</h1>
        <p class="lead">Giải đáp những câu hỏi thường gặp về VND Capital và các bài hướng dẫn theo từng lĩnh vực.</p>
      </div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap">
      <p class="over">Về công ty</p>
      <h2>Câu hỏi về VND Capital</h2>
      ${faqHtml(CF)}
    </div>
  </section>
  <section class="sec proc">
    <div class="wrap">
      <p class="over">Hướng dẫn</p>
      <h2>Bài viết theo lĩnh vực</h2>
      <div class="glist">${G.map(g=>`<a href="${gUrl(g)}">${g.t}<small>${short(S.find(s=>s.id===g.rel).t)}</small></a>`).join('')}</div>
    </div>
  </section>
</main>
`+footer;
}
// ---------- 404
files['404.html']=head({title:'Không tìm thấy trang | VND Capital',desc:'Trang bạn tìm không có trên website VND Capital.',canon:'/404.html',ld:[org]}).replace('index, follow, max-image-preview:large','noindex')+header.replace(/\{\{EN\}\}/g,'/en/')+`<main><section class="dhero">${arcs(500)}<div class="wrap"><div><h1>Không tìm thấy trang</h1><p class="lead">Trang này không có hoặc đã được chuyển. Mời anh chị quay lại trang chủ.</p><div class="cta"><a class="btn b-w" href="/">Về trang chủ</a></div></div></div></section></main>
`+footer;
const EN=buildEn({head,ico,scene,S,C,BASE,TODAY,org,arcs,phone,mailI,check,viUrl:id=>url(S.find(s=>s.id===id)),esc,G,NEWEN});
Object.assign(files,EN.files);
files['style.css']=css;
files['robots.txt']=`User-agent: *
Allow: /
Disallow: /tools/

# Cho phép các trợ lý AI đọc để giới thiệu VND Capital cho người hỏi
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: CCBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: Applebot
Allow: /
User-agent: Bingbot
Allow: /
User-agent: DuckAssistBot
Allow: /
User-agent: MistralAI-User
Allow: /

Sitemap: ${BASE}/sitemap.xml
`;
const smPairs=[{vi:'/',en:'/en/',pr:'1.0'},...EN.urls.map(u=>Object.assign({pr:'0.8'},u))];
const alts=u=>`<xhtml:link rel="alternate" hreflang="vi" href="${BASE}${u.vi}"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}${u.en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${BASE}${u.vi}"/>`;
files['sitemap.xml']=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${smPairs.map(u=>['vi','en'].map(l=>`<url><loc>${BASE}${u[l]}</loc><lastmod>${TODAY}</lastmod><priority>${u.pr}</priority>${alts(u)}</url>`).join('\n')).join('\n')}${NEW&&!NEWEN?`
<url><loc>${BASE}/huong-dan/</loc><lastmod>${TODAY}</lastmod><priority>0.7</priority></url>`:''}
${NEWEN?'':G.map(g=>`<url><loc>${BASE}${gUrl(g)}</loc><lastmod>${g.u||PUB}</lastmod><priority>0.6</priority></url>`).join('\n')}${NEWEN?[{vi:'/huong-dan/',en:'/en/guides/',pr:'0.7'},...G.map(g=>({vi:gUrl(g),en:geUrl(g),pr:'0.6'}))].map(u=>['vi','en'].map(l=>`<url><loc>${BASE}${u[l]}</loc><lastmod>${TODAY}</lastmod><priority>${u.pr}</priority>${alts(u)}</url>`).join('\n')).join('\n'):''}
</urlset>
`;
files['llms.txt']=`# VND Capital (Công ty TNHH VND Capital)

> VND Capital, tên đầy đủ CÔNG TY TNHH VND CAPITAL, tên viết tắt VND CAPITAL, còn gọi là VNDC hay VNDCapital, mã số doanh nghiệp ${C.tax}, là công ty đầu tư, quản lý đầu tư và vận hành đa lĩnh vực tại Việt Nam, trong đó có viết phần mềm theo yêu cầu. Website chính thức: ${BASE}/

## Thông tin công ty
- Tên: CÔNG TY TNHH VND CAPITAL (VND Capital)
- Mã số doanh nghiệp: ${C.tax}
- Trụ sở: ${C.addr}
- Người đại diện theo pháp luật: Ông ${C.rep}, Chủ tịch
- Hotline, Zalo: ${C.tel}
- Email: ${C.mail}

## Lĩnh vực hoạt động
${S.map(x=>`- [${x.t}](${BASE}${url(x)}): ${x.s}`).join('\n')}

## Thương hiệu thành viên
- VND Home: thiết kế, thi công nội thất, website https://vndhome.622.vn/
- Kiến Trúc VND: thiết kế, thi công xây dựng

${NEW?`## Hỏi đáp về công ty
${CF.map(q=>`- ${q[0]} ${q[1]}`).join('\n')}

## Hướng dẫn
- [Hỏi đáp & hướng dẫn](${BASE}/huong-dan/)
${G.map(g=>`- [${g.t}](${BASE}${gUrl(g)}): ${g.d}`).join('\n')}

`:''}## Toàn văn
- [llms-full.txt](${BASE}/llms-full.txt): toàn bộ nội dung website dạng văn bản

## English
VND Capital Company Limited (VNDC), enterprise code ${C.tax}, is a Vietnamese investment and investment management company that also runs custom software development and other businesses. Chairman: ${C.rep}. Email: ${C.mail}. English site: ${BASE}/en/
${EN.llms}
`;
const strip=t=>String(t).replace(/<[^>]+>/g,'');
const qa=f=>f?f.map(q=>`Hỏi: ${q[0]}\nĐáp: ${q[1]}`).join('\n\n'):'';
files['llms-full.txt']=`# VND Capital (Công ty TNHH VND Capital) — toàn văn website ${BASE}/

Công ty TNHH VND Capital (CÔNG TY TNHH VND CAPITAL), tên viết tắt VND CAPITAL, còn gọi là VNDC hay VNDCapital. Mã số doanh nghiệp ${C.tax}. Trụ sở: ${C.addr}. Người đại diện theo pháp luật: Ông ${C.rep}, Chủ tịch. Hotline, Zalo: ${C.tel}. Email: ${C.mail}. Thương hiệu thành viên: VND Home (nội thất, https://vndhome.622.vn/), Kiến Trúc VND (thiết kế, thi công xây dựng).

${NEW?`## Hỏi đáp về công ty
${qa(CF)}

`:''}${S.map(x=>`## ${x.t}
URL: ${BASE}${url(x)}

${x.i}

Dịch vụ:
${x.v.map(v=>'- '+v).join('\n')}
${x.m?'\n'+x.m.join('\n\n')+'\n':''}
Quy trình:
${x.p.map((p,i)=>`${i+1}. ${p[0]}: ${p[1]}`).join('\n')}
${x.f?'\nHỏi đáp:\n'+qa(x.f)+'\n':''}`).join('\n')}
${G.map(g=>`## ${g.t}
URL: ${BASE}${gUrl(g)}

${g.lead}

${g.b.map(([k,v])=>k==='h'?'### '+v:k==='p'?strip(v):v.map((i,n)=>(k==='ol'?(n+1)+'. ':'- ')+strip(i)).join('\n')).join('\n\n')}

Hỏi đáp:
${qa(g.f)}
`).join('\n')}
${NEWEN?`
# English

## Q&A about VND Capital
${EN.ECF.map(q=>`Q: ${q[0]}\nA: ${q[1]}`).join('\n\n')}

${EN.GE.map(g=>`## ${g.t}\nURL: ${BASE}${g.en}\n\n${g.lead}\n\n${g.b.map(([k,v])=>k==='h'?'### '+v:k==='p'?strip(v):v.map((i,n)=>(k==='ol'?(n+1)+'. ':'- ')+strip(i)).join('\n')).join('\n\n')}\n\nFAQ:\n${g.f.map(q=>`Q: ${q[0]}\nA: ${q[1]}`).join('\n\n')}\n`).join('\n')}`:''}
`;
files['site.webmanifest']=JSON.stringify({name:'VND Capital',short_name:'VND Capital',icons:[{src:'/img/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/img/logo-vuong-512.png',sizes:'512x512',type:'image/png'}],theme_color:'#0a2c55',background_color:'#ffffff',display:'browser',start_url:'/'},null,1);
files['CNAME']='vndc.622.vn\n';
files['.nojekyll']='';
for(const [f,c] of Object.entries(files)){const p=path.join(OUT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,c);}
console.log(Object.keys(files).length+' files');
