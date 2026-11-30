---
title: "开放接口与生态接入 | OpenAPI · MCP · 云市场 - 信朴科技"
description: "信朴科技开放接口与生态接入：自研软件产品提供标准 OpenAPI 与 MCP 协议接入，可对接财务、OA、ERP 与自建中台；产品上架云市场与企业微信应用市场，并可按企业内网规范调整接口与鉴权方式。"
keywords: "OpenAPI,MCP,开放接口,云市场,企业微信应用,系统集成,私有化部署,软件ISV,信朴科技"
nav: "services"
date: 2026-11-30
draft: false
------

<style>
:root{
--brand:#1d4ed8;
--brand-text:#0f2c5e;
--accent:#f97316;
--text:#1f2937;
--text-2:#6b7280;
--text-3:#9ca3af;
--bg:#ffffff;
--bg-soft:#f9fafb;
--bg-section:#fafbfc;
--border:#e5e7eb;
--border-2:#d1d5db;
--radius:8px;
--radius-lg:12px;
--shadow:0 2px 8px rgba(0,0,0,.06);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
font-family:"PingFang SC","Microsoft YaHei",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
color:var(--text);background:var(--bg);line-height:1.7;font-size:15px;
-webkit-font-smoothing:antialiased;overflow-x:hidden;
}
a{color:inherit;text-decoration:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}

.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 24px;border-radius:6px;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s;border:1px solid transparent;font-family:inherit}
.btn-accent{background:var(--accent);color:#fff;border-color:var(--accent)}
.btn-accent:hover{background:#ea580c;border-color:#ea580c}
.btn-ghost{background:#fff;color:var(--text);border-color:var(--border-2)}
.btn-ghost:hover{border-color:var(--text);color:var(--text)}
.btn-lg{padding:12px 32px;font-size:15px}

.hero{
position:relative;
margin-top:50px;
min-height:480px;
padding:100px 0 56px;
background:#eaf2fc url(/assets/img/20260814/ban3.png) center/cover no-repeat;
overflow:hidden;
}
.hero::after{
content:"";position:absolute;inset:0;
background:linear-gradient(90deg,rgba(255,255,255,.85) 0%,rgba(255,255,255,.55) 45%,rgba(255,255,255,0) 75%);
pointer-events:none;
}
.hero .wrap{position:relative;z-index:2}
.hero-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--text-2);font-weight:500;margin-bottom:20px;letter-spacing:.02em}
.hero-eyebrow::before{content:"";width:24px;height:1px;background:var(--accent)}
.hero h1{font-size:44px;line-height:1.22;font-weight:800;letter-spacing:-.01em;margin-bottom:20px;max-width:680px}
.hero h1 .line1{display:block;color:var(--text)}
.hero h1 .line2{display:block;color:var(--brand)}
.hero .sub{font-size:15.5px;line-height:1.75;color:var(--text-2);max-width:560px;margin-bottom:22px}
.hero-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.hero-chips span{padding:5px 12px;font-size:12.5px;color:var(--text);background:rgba(255,255,255,.85);border:1px solid var(--border);border-radius:4px;backdrop-filter:blur(4px)}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap}

section{padding:72px 0}
.bg-soft{background:var(--bg-section)}
.sec-head{text-align:center;max-width:760px;margin:0 auto 48px}
.sec-eyebrow{font-size:12.5px;font-weight:600;color:var(--brand);letter-spacing:.12em;text-transform:uppercase;margin-bottom:14px}
.sec-title{font-size:30px;font-weight:700;letter-spacing:-.01em;line-height:1.35;margin-bottom:14px;color:var(--text)}
.sec-title .em{color:var(--brand-text)}
.sec-desc{font-size:14.5px;color:var(--text-2);line-height:1.8}

.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .7s cubic-bezier(.22,.61,.36,1)}
.reveal-in{opacity:1;transform:none}

/* ===== 接入能力 ===== */
.cap-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.cap-card{
background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);
padding:32px 28px;transition:all .2s;
}
.cap-card:hover{border-color:var(--brand);box-shadow:var(--shadow);transform:translateY(-4px)}
.cap-card .cap-icon{
width:48px;height:48px;border-radius:12px;margin-bottom:18px;
display:flex;align-items:center;justify-content:center;
background:linear-gradient(135deg,rgba(29,78,216,.12),rgba(29,78,216,.03));color:var(--brand);
}
.cap-card .cap-icon svg{width:24px;height:24px}
.cap-card h4{font-size:17px;font-weight:700;color:var(--text);margin-bottom:10px}
.cap-card p{font-size:13.5px;color:var(--text-2);line-height:1.8}

/* ===== 生态上架 ===== */
.eco-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.eco-card{
background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);
padding:36px 32px;transition:all .2s;
}
.eco-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.eco-card .eco-tag{display:inline-block;font-size:12px;font-weight:700;color:var(--accent);letter-spacing:.16em;text-transform:uppercase;margin-bottom:16px}
.eco-card h4{font-size:19px;font-weight:700;color:var(--text);margin-bottom:12px}
.eco-card p{font-size:13.5px;color:var(--text-2);line-height:1.8}

/* ===== 对接流程 ===== */
.flow-band{
background:linear-gradient(135deg,#1d4ed8 0%,#1e40af 100%);
border-radius:var(--radius-lg);padding:44px 48px;color:#fff;
}
.flow-band h4{font-size:20px;font-weight:800;margin-bottom:22px}
.flow-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.flow-step .fs-num{font-size:12px;font-weight:700;letter-spacing:.14em;color:rgba(255,255,255,.65);margin-bottom:8px}
.flow-step h5{font-size:15.5px;font-weight:700;margin-bottom:6px}
.flow-step p{font-size:12.5px;color:rgba(255,255,255,.78);line-height:1.7}

/* ===== FAQ ===== */
.faq-list{max-width:820px;margin:0 auto}
.faq-item{background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);margin-bottom:14px;overflow:hidden}
.faq-item summary{
padding:20px 24px;font-size:15px;font-weight:600;color:var(--text);cursor:pointer;list-style:none;
display:flex;align-items:center;justify-content:space-between;gap:12px;
}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{content:"+";font-size:20px;color:var(--brand);font-weight:400;flex:none}
.faq-item[open] summary::after{content:"-"}
.faq-item .faq-a{padding:0 24px 20px;font-size:13.5px;color:var(--text-2);line-height:1.85}

/* ===== CTA ===== */
.cta{padding:72px 0;text-align:center}
.cta h3{font-size:24px;font-weight:700;color:var(--text);margin-bottom:12px}
.cta p{font-size:14px;color:var(--text-2);margin-bottom:28px}
.cta .btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}

@media (max-width:768px){
.hero{min-height:380px;padding:60px 0 40px}
.hero h1{font-size:30px}
section{padding:56px 0}
.cap-grid{grid-template-columns:1fr}
.eco-grid{grid-template-columns:1fr}
.flow-steps{grid-template-columns:1fr 1fr}
.flow-band{padding:32px 24px}
}
@media (prefers-reduced-motion:reduce){
.reveal{opacity:1;transform:none;transition:none}
}
</style>

<!-- ══════════ Hero ══════════ -->
<header class="hero">
<div class="wrap">
<div class="hero-eyebrow">软件 ISV · 自研软件产品的开放能力</div>
<h1>
<span class="line1">开放接口与生态接入</span>
<span class="line2">让自研系统融入企业既有 IT 版图</span>
</h1>
<p class="sub">自研软件产品提供标准 OpenAPI 与 MCP 协议接入，可对接财务、OA、ERP 与企业自建中台；产品上架云市场与企业微信应用市场，并可按企业内网规范调整接口与鉴权方式。</p>
<div class="hero-chips">
<span>OpenAPI 标准接口</span>
<span>MCP 协议接入</span>
<span>云市场上架</span>
<span>企业微信应用上架</span>
</div>
<div class="hero-cta">
<a href="/contact.html#form" class="btn btn-accent btn-lg">咨询接入方案</a>
<a href="#caps" class="btn btn-ghost btn-lg">查看接入能力</a>
</div>
</div>
</header>

<!-- ══════════ 1. 接入能力 ══════════ -->
<section id="caps">
<div class="wrap">
<div class="sec-head reveal">
<div class="sec-eyebrow">INTEGRATION CAPABILITIES</div>
<h2 class="sec-title">三种接入方式，<span class="em">覆盖主流企业系统</span></h2>
<p class="sec-desc">从数据同步到流程打通，从传统系统到 AI Agent 调用，自研产品按企业 IT 版图选择合适的接入方式。</p>
</div>

<div class="cap-grid">
<div class="cap-card reveal">
<div class="cap-icon">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
</div>
<h4>OpenAPI 标准接口</h4>
<p>核心业务能力以 RESTful OpenAPI 开放：资源、订单、流程与报表数据可读写，支持对接财务、OA、ERP 与企业自建中台，接口文档与联调支持随交付提供。</p>
</div>
<div class="cap-card reveal">
<div class="cap-icon">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/></svg>
</div>
<h4>MCP 协议接入</h4>
<p>支持 MCP（Model Context Protocol）协议，企业 AI Agent 与智能助手可直接调用产品能力，把业务系统纳入企业 AI 体系，无需为每个 Agent 重复开发适配。</p>
</div>
<div class="cap-card reveal">
<div class="cap-icon">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
</div>
<h4>内网规范适配</h4>
<p>可按企业内网安全规范调整接口与鉴权方式：IP 白名单、专有网关、定制鉴权头等，满足内网审计与数据流转边界要求。</p>
</div>
</div>
</div>
</section>

<!-- ══════════ 2. 生态上架 ══════════ -->
<section class="bg-soft" id="eco">
<div class="wrap">
<div class="sec-head reveal">
<div class="sec-eyebrow">ECOSYSTEM</div>
<h2 class="sec-title">上架主流企业生态，<span class="em">在熟悉的入口使用</span></h2>
<p class="sec-desc">产品已上架云市场与企业微信应用市场，企业可以在既有采购与协作入口直接开通，不需要改变使用习惯。</p>
</div>

<div class="eco-grid">
<div class="eco-card reveal">
<div class="eco-tag">Channel 01</div>
<h4>云市场服务商入驻</h4>
<p>产品已在主流云市场上架，企业通过云市场完成采购与开通，走企业既有云支出与结算流程，采购合规、账目清晰。</p>
</div>
<div class="eco-card reveal">
<div class="eco-tag">Channel 02</div>
<h4>企业微信应用上架</h4>
<p>产品以企业微信应用形态上架，员工在企业微信工作台直接进入，消息触达与组织架构权限与企业微信打通，无需单独安装客户端。</p>
</div>
</div>
</div>
</section>

<!-- ══════════ 3. 对接流程 ══════════ -->
<section id="flow">
<div class="wrap">
<div class="flow-band reveal">
<h4>标准对接流程</h4>
<div class="flow-steps">
<div class="flow-step"><div class="fs-num">STEP 01</div><h5>需求梳理</h5><p>确认对接系统、数据范围与鉴权要求</p></div>
<div class="flow-step"><div class="fs-num">STEP 02</div><h5>方案确认</h5><p>输出接口清单、字段映射与内网适配方案</p></div>
<div class="flow-step"><div class="fs-num">STEP 03</div><h5>联调测试</h5><p>接口文档与联调支持，真实数据验证</p></div>
<div class="flow-step"><div class="fs-num">STEP 04</div><h5>上线交接</h5><p>监控与运维交接，文档归档留存</p></div>
</div>
</div>
</div>
</section>

<!-- ══════════ 4. FAQ ══════════ -->
<section id="faq">
<div class="wrap">
<div class="sec-head reveal">
<div class="sec-eyebrow">FAQ</div>
<h2 class="sec-title">常见<span class="em">问题</span></h2>
<p class="sec-desc">关于接口开放范围与接入方式的高频问题。</p>
</div>

<div class="faq-list">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://www.xomaps.com/token-supply.html",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "哪些能力可以通过 OpenAPI 调用？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "核心业务能力均以标准接口开放，包括资源管理、订单流程、状态流转与统计报表的读写。交付时提供接口文档、联调环境与技术支持；具体开放范围以商务确认为准。"
      }
    },
    {
      "@type": "Question",
      "name": "MCP 接入适合什么场景？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "适合企业已建设或计划建设 AI Agent 体系的场景：智能助手通过 MCP 协议直接调用产品能力完成查询与操作，业务系统成为企业 AI 体系的一部分，避免为每个 Agent 单独开发适配。"
      }
    },
    {
      "@type": "Question",
      "name": "企业内网环境能否部署与接入？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "可以。私有化部署支持企业自有或独享环境，接口与鉴权方式可按内网安全规范调整（IP 白名单、专有网关、定制鉴权头等），满足内网审计与数据流转边界要求。"
      }
    },
    {
      "@type": "Question",
      "name": "通过云市场或企业微信购买有什么不同？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "产品能力完全一致，差别在采购与入口：云市场走企业既有云支出结算流程；企业微信应用在工作台直接进入、与组织架构权限打通。也可以直接与商务签约采购。"
      }
    }
  ]
}
</script>

<details class="faq-item reveal">
<summary>哪些能力可以通过 OpenAPI 调用？</summary>
<div class="faq-a">核心业务能力均以标准接口开放，包括资源管理、订单流程、状态流转与统计报表的读写。交付时提供<strong>接口文档、联调环境与技术支持</strong>；具体开放范围以商务确认为准。</div>
</details>
<details class="faq-item reveal">
<summary>MCP 接入适合什么场景？</summary>
<div class="faq-a">适合企业已建设或计划建设 <strong>AI Agent 体系</strong>的场景：智能助手通过 MCP 协议直接调用产品能力完成查询与操作，业务系统成为企业 AI 体系的一部分，避免为每个 Agent 单独开发适配。</div>
</details>
<details class="faq-item reveal">
<summary>企业内网环境能否部署与接入？</summary>
<div class="faq-a">可以。私有化部署支持企业自有或独享环境，接口与鉴权方式可按<strong>内网安全规范调整</strong>（IP 白名单、专有网关、定制鉴权头等），满足内网审计与数据流转边界要求。</div>
</details>
<details class="faq-item reveal">
<summary>通过云市场或企业微信购买有什么不同？</summary>
<div class="faq-a">产品能力完全一致，差别在采购与入口：<strong>云市场</strong>走企业既有云支出结算流程；<strong>企业微信应用</strong>在工作台直接进入、与组织架构权限打通。也可以直接与商务签约采购。</div>
</details>
</div>
</div>
</section>

<!-- ══════════ CTA ══════════ -->
<section class="cta">
<div class="wrap">
<h3>规划自研系统与企业 IT 版图的对接？</h3>
<p>说明需要对接的系统与场景，商务与技术人员会给出接入方案与接口清单。</p>
<div class="btns">
<a href="/contact.html#form" class="btn btn-accent btn-lg">联系信朴科技</a>
<a href="/licensing.html" class="btn btn-ghost btn-lg">了解软件授权与订阅</a>
</div>
</div>
</section>

<script>
(function(){
var sels='.cap-card,.eco-card,.flow-band,.faq-item,.sec-head';
var els=document.querySelectorAll(sels);
var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){e.target.classList.add('reveal-in');io.unobserve(e.target);}
});
},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(el){io.observe(el);});
})();
</script>
<style>
:root{
--brand:#2563eb;
--brand-2:#3b82f6;
--brand-text:#0f2c5e;
--text:#0a0e1a;
--text-2:#4b5563;
--bg:#ffffff;
--border:#ebedf3;

/* 底部导航条专属（淡蓝白浅色版） */
--ft-bg:#ffffff;
--ft-bg-2:#e0f2fe;
--ft-text:#1f2937;
--ft-text-2:#4b5563;
--ft-text-3:#6b7280;
--ft-line:#dbe7f5;
--ft-hover:#2563eb;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
font-family:"PingFang SC","Microsoft YaHei",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
color:var(--text);background:#f8fafc;line-height:1.7;font-size:15px;
-webkit-font-smoothing:antialiased;
}
a{color:inherit;text-decoration:none}
ul{list-style:none}

/* ===== 占位内容，用于演示 ===== */
.demo-page{min-height:120vh;background:linear-gradient(180deg,#f0f9ff 0%,#ffffff 40%,#f1f5f9 100%);padding:80px 24px 120px}
.demo-section{max-width:1200px;margin:0 auto}
.demo-section h1{font-size:34px;font-weight:800;color:var(--brand-text);margin-bottom:14px}
.demo-section p{font-size:16px;color:var(--text-2);max-width:640px;line-height:1.8}

/* ══════════════════════════════════════
底部导航条 Footer
══════════════════════════════════════ */
.footer{
background:linear-gradient(135deg,#ffffff 0%,#eff6ff 40%,#e0f2fe 75%,#ffffff 100%);
color:var(--ft-text-2);
position:relative;
overflow:hidden;
border-top:1px solid var(--ft-line);
}
/* 顶部品牌光带 */
.footer::before{
content:"";
position:absolute;top:0;left:0;right:0;height:3px;
background:linear-gradient(90deg,#2563eb 0%,#3b82f6 30%,#7fb0ff 60%,#2563eb 100%);
}
/* 背景装饰光晕 */
.footer::after{
content:"";
position:absolute;top:-180px;right:-120px;width:480px;height:480px;border-radius:50%;
background:radial-gradient(circle,rgba(37,99,235,0.07) 0%,transparent 65%);
pointer-events:none;
}

.footer-inner{
max-width:1200px;margin:0 auto;padding:56px 24px 0;
position:relative;z-index:1;text-align: left;
}

/* ===== 主体四栏 ===== */
.footer-grid{
display:grid;
grid-template-columns:1.35fr 0.85fr 1.05fr 1.15fr;
gap:48px 40px;
padding-bottom:44px;
}

.ft-title{
font-size:15px;font-weight:700;color:var(--brand-text);
letter-spacing:.05em;margin-bottom:18px;
display:flex;align-items:center;gap:8px;
}
.ft-title::before{
content:"";width:3px;height:14px;border-radius:2px;
background:linear-gradient(180deg,var(--brand-2),#7fb0ff);
}

/* —— 第 1 栏：品牌 + 简介 —— */
.ft-brand .logo-row{display:flex;align-items:center;gap:10px;margin-bottom:16px}
.ft-brand .logo-row img{height:34px}
.ft-brand .logo-name{font-size:18px;font-weight:800;color:var(--brand-text);letter-spacing:.02em}
.ft-brand p{font-size:13.5px;line-height:1.9;color:var(--ft-text-2)}
.ft-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.ft-badges span{
font-size:12px;color:var(--ft-text-2);
border:1px solid var(--ft-line);border-radius:999px;
padding:3px 12px;background:rgba(37,99,235,0.05);
}

/* —— 第 2 栏：服务项目（7 项） —— */
.ft-links li{margin-bottom:4px}
.ft-links a{
display:inline-flex;align-items:center;gap:8px;
font-size:13.5px;color:var(--ft-text-2);padding:5px 0;
transition:color .2s,transform .2s;
}
.ft-links a::before{
content:"";width:5px;height:5px;border-radius:50%;
background:var(--ft-text-3);transition:background .2s;
}
.ft-links a:hover{color:var(--brand);transform:translateX(3px)}
.ft-links a:hover::before{background:var(--ft-hover)}

/* —— 第 3 栏：联系方式 —— */
.ft-contact li{
display:flex;gap:10px;margin-bottom:14px;
font-size:13.5px;line-height:1.7;
}
.ft-contact svg{width:16px;height:16px;flex:none;margin-top:4px;color:var(--ft-hover)}
.ft-contact .k{color:var(--ft-text-3);font-size:12px;display:block}
.ft-contact .v{color:var(--ft-text)}
.ft-contact a.v:hover{color:var(--ft-hover)}
.ft-contact .v-strong{
font-size:19px;font-weight:800;color:var(--brand-text);letter-spacing:.02em;
font-variant-numeric:tabular-nums;
}

/* —— 第 4 栏：二维码 + 公众号 + 留言入口 —— */
.ft-qrcode{
display:flex;gap:16px;align-items:flex-start;
}
.qr-box{
width:104px;height:104px;flex:none;
background:#fff;border-radius:10px;padding:8px;
border:1px solid var(--ft-line);
box-shadow:0 4px 14px rgba(30,58,138,0.10);
}
.qr-box svg{width:100%;height:100%;display:block}
.qr-info{padding-top:4px}
.qr-info .gzh-name{
font-size:14px;font-weight:700;color:var(--brand-text);margin-bottom:6px;
display:flex;align-items:center;gap:6px;
}
.qr-info .gzh-name svg{width:15px;height:15px;color:#6bdb8b}
.qr-info p{font-size:12.5px;color:var(--ft-text-3);line-height:1.8}

/* 留言入口按钮 */
.ft-message{
margin-top:18px;display:flex;flex-direction:column;gap:10px;
}
.ft-msg-btn{
display:flex;align-items:center;justify-content:center;gap:8px;
padding:11px 18px;border-radius:10px;
font-size:14px;font-weight:600;
transition:all .25s;
}
.ft-msg-btn svg{width:16px;height:16px}
.ft-msg-primary{
background:linear-gradient(135deg,var(--brand) 0%,var(--brand-2) 100%);
color:#fff;box-shadow:0 4px 16px rgba(37,99,235,0.4);
}
.ft-msg-primary:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(37,99,235,0.5)}
.ft-msg-ghost{
border:1px solid var(--ft-line);color:var(--ft-text);
background:rgba(255,255,255,0.65);
}
.ft-msg-ghost:hover{border-color:var(--brand);color:var(--brand);background:#fff}

/* ===== 分隔线 + 底部信息栏（备案号） ===== */
.footer-bottom{
border-top:1px solid var(--ft-line);
padding:20px 0 24px;
display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;
}
.fb-left{font-size:12.5px;color:var(--ft-text-3)}
.fb-left a:hover{color:var(--ft-hover)}
.fb-right{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.fb-right a,.fb-right span{
font-size:12.5px;color:var(--ft-text-3);transition:color .2s;
display:inline-flex;align-items:center;gap:6px;
}
.fb-right a:hover{color:var(--ft-hover)}
.fb-right svg{width:13px;height:13px;opacity:.7}

/* ===== 响应式 ===== */
@media (max-width:1024px){
.footer-grid{grid-template-columns:1fr 1fr;gap:40px 32px}
}
@media (max-width:640px){
.footer-inner{padding:44px 20px 0}
.footer-grid{grid-template-columns:1fr;gap:36px}
.footer-bottom{flex-direction:column;text-align:center}
.fb-right{justify-content:center}
}
</style>

<style>
