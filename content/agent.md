---
title: "Agent 定制 | 自研底座与企业级平台双轨的业务智能体 - 信朴科技"
description: "信朴科技 Agent 定制：自研 AI 中台与企业级智能体平台双轨交付，覆盖销售助理、知识问答、流程协同与运营分析，通过 OpenAPI 与 MCP 接入企业自有系统，五步法完成从场景到交接的落地。"
keywords: "Agent定制,自研AI中台,OpenAPI,MCP,业务智能体,信朴科技"
nav: "services"
date: 2026-11-18
draft: false
------

<!doctype html>

<style>
:root{
--brand:#1d4ed8; --brand-text:#0f2c5e; --accent:#d9480f;
--text:#0a0e1a; --text-2:#5a6577; --text-3:#9aa4b8;
--bg:#ffffff; --bg-soft:#f4f6fa; --bg-section:#f4f6fa;
--border:#ebedf3; --border-2:#d9e2f0;
--radius:12px; --radius-lg:18px;
--shadow-sm:0 1px 2px rgba(10,14,26,.03); --shadow:0 8px 32px rgba(10,14,26,.06);
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--text);background:var(--bg);line-height:1.7;font-size:15px;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 24px}

.btn{display:inline-flex;align-items:center;gap:6px;padding:10px 24px;border-radius:6px;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s;border:1px solid transparent;font-family:inherit}
.btn-primary{background:var(--brand);color:#fff;border-color:var(--brand)}
.btn-primary:hover{background:#1e40af;border-color:#1e40af}
.btn-accent{background:var(--accent);color:#fff;border-color:var(--accent)}
.btn-accent:hover{background:#c2410c;border-color:#c2410c}
.btn-ghost{background:#fff;color:var(--text);border-color:var(--border-2)}
.btn-ghost:hover{border-color:var(--text);color:var(--text)}
.btn-lg{padding:12px 32px;font-size:15px}

.hero{position:relative;margin-top:50px;min-height:520px;padding:100px 0 56px;background:#eaf2fc url(/assets/img/20260814/ban3.png) center/cover no-repeat;overflow:hidden}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.85) 0%,rgba(255,255,255,.55) 45%,rgba(255,255,255,0) 75%);pointer-events:none}
.hero .wrap{position:relative;z-index:2}
#fluid-wrap{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;mix-blend-mode:multiply}
#fluid-wrap canvas{display:block;width:100%;height:100%}
.hero-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--text-2);font-weight:500;margin-bottom:20px;letter-spacing:.02em}
.hero-eyebrow::before{content:"";width:24px;height:1px;background:var(--accent)}
.hero h1{font-size:46px;line-height:1.22;font-weight:800;letter-spacing:-.01em;margin-bottom:20px;max-width:640px}
.hero h1 .line1{display:block;color:var(--text)}
.hero h1 .line2{display:block;color:var(--brand)}
.hero .sub{font-size:15.5px;line-height:1.75;color:var(--text-2);max-width:540px;margin-bottom:22px}
.hero-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.hero-chips span{padding:5px 12px;font-size:12.5px;color:var(--text);background:rgba(255,255,255,.85);border:1px solid var(--border);border-radius:4px;backdrop-filter:blur(4px)}
.hero-cta{display:flex;gap:12px;flex-wrap:wrap}

section{padding:72px 0}
.sec-head{text-align:center;max-width:760px;margin:0 auto 48px}
.sec-eyebrow{font-size:12.5px;font-weight:600;color:var(--brand);letter-spacing:.12em;text-transform:uppercase;margin-bottom:14px}
.sec-title{font-size:30px;font-weight:700;letter-spacing:-.01em;line-height:1.35;margin-bottom:14px;color:var(--text)}
.sec-title .em{color:var(--brand-text)}
.sec-desc{font-size:15px;color:var(--text-2);line-height:1.75}
.bg-soft{background:var(--bg-soft)}

.audience{padding:24px 0;background:var(--bg-soft);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.audience .wrap{display:flex;align-items:center;gap:24px;flex-wrap:wrap;justify-content:center}
.audience-label{font-size:13px;color:var(--text-2);font-weight:500;flex-shrink:0}
.audience-tags{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.audience-tags span{padding:6px 14px;font-size:13px;color:var(--text-2);font-weight:500;border-right:1px solid var(--border)}
.audience-tags span:last-child{border-right:none}

.pain-layer{margin-bottom:40px}
.pain-layer-head{display:flex;align-items:baseline;gap:12px;margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--border)}
.pain-layer-tag{font-size:14px;font-weight:600;color:var(--brand)}
.pain-layer-sub{font-size:13px;color:var(--text-3)}
.pain-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.pain-card{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:22px 24px;transition:all .2s;display:flex;gap:16px}
.pain-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.pain-icon{width:36px;height:36px;border-radius:6px;background:var(--bg-soft);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.pain-icon svg{width:20px;height:20px;color:var(--brand)}
.pain-body h4{font-size:15.5px;font-weight:600;color:var(--text);margin-bottom:6px}
.pain-body p{font-size:13.5px;color:var(--text-2);line-height:1.65;margin-bottom:8px}
.pain-solve{font-size:12.5px;color:var(--accent);font-weight:500}

.flow{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.flow-step{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:24px 18px;text-align:center;transition:all .2s}
.flow-step:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.flow-num{font-size:28px;font-weight:700;color:var(--brand);font-family:Georgia,serif;line-height:1;margin-bottom:10px;letter-spacing:.05em}
.flow-step h4{font-size:16px;font-weight:600;color:var(--text);margin-bottom:8px}
.flow-step .flow-tag{font-size:12px;color:var(--accent);font-weight:500;margin-bottom:8px}
.flow-step p{font-size:12.5px;color:var(--text-2);line-height:1.6}

.prod-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.prod-card{background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px 22px;transition:all .2s;display:flex;flex-direction:column}
.prod-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.prod-stage{font-size:11.5px;font-weight:600;color:var(--brand);letter-spacing:.08em;margin-bottom:14px}
.prod-icon{width:40px;height:40px;border-radius:6px;background:var(--bg-soft);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.prod-icon svg{width:22px;height:22px;color:var(--brand)}
.prod-card h4{font-size:16px;font-weight:600;color:var(--text);margin-bottom:8px}
.prod-scene{font-size:12.5px;color:var(--accent);font-weight:500;margin-bottom:14px;line-height:1.5}
.prod-features{list-style:none;margin-bottom:18px;flex:1}
.prod-features li{font-size:13px;color:var(--text-2);padding:4px 0;line-height:1.6;border-bottom:1px dashed var(--border)}
.prod-features li:last-child{border-bottom:none}
.prod-link{font-size:13px;font-weight:500;color:var(--brand);transition:all .2s;align-self:flex-start}
.prod-link:hover{color:var(--accent)}

.plan-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.plan-card{border-radius:var(--radius-lg);padding:28px 30px;transition:all .2s;background:#fff;border:1px solid var(--border)}
.plan-card:hover{box-shadow:var(--shadow)}
.plan-a{border-color:var(--brand);position:relative}
.plan-a::before{content:"推荐";position:absolute;top:0px;left:24px;background:var(--brand);color:#fff;font-size:11px;font-weight:500;padding:3px 10px;border-radius:4px}
.plan-badge{display:inline-block;font-size:12px;font-weight:500;color:var(--brand);margin-bottom:12px;letter-spacing:.04em}
.plan-card h4{font-size:19px;font-weight:600;color:var(--text);margin-bottom:8px}
.plan-tagline{font-size:13.5px;color:var(--text-2);line-height:1.6;margin-bottom:20px}
.plan-rows{margin-bottom:20px}
.plan-row{display:flex;gap:14px;padding:10px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:1.6}
.plan-row:last-child{border-bottom:1px solid var(--border)}
.plan-row .k{flex-shrink:0;width:76px;color:var(--text-2)}
.plan-row .v{flex:1;color:var(--text)}

.layer-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.layer-card{background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px 22px;position:relative;transition:all .2s}
.layer-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.layer-num{font-size:32px;font-weight:700;color:var(--bg-soft);font-family:Georgia,serif;line-height:1;margin-bottom:12px;display:inline-block}
.layer-icon{width:36px;height:36px;border-radius:6px;background:var(--bg-soft);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.layer-icon svg{width:20px;height:20px;color:var(--brand)}
.layer-card h4{font-size:15.5px;font-weight:600;color:var(--text);margin-bottom:6px;position:relative}
.layer-stage{font-size:12px;color:var(--accent);font-weight:500;margin-bottom:10px}
.layer-card p{font-size:13px;color:var(--text-2);line-height:1.65}

.agent-cloud{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width0px;margin:28px auto 0}
.agent-cloud span{padding:7px 16px;font-size:13.5px;color:var(--text-2);font-weight:500;background:#fff;border:1px solid var(--border);border-radius:4px;transition:all .2s;cursor:default}
.agent-cloud span:hover{border-color:var(--brand);color:var(--brand)}
.agent-cloud span.hot{color:var(--brand);border-color:var(--brand);font-weight:600}
.agent-cloud-note{text-align:center;font-size:13px;color:var(--text-3);margin-top:16px}

.stats-section{background:var(--bg-soft)}
.stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;background:#fff}
.stat-card{padding:32px 28px;text-align:center;border-right:1px solid var(--border);transition:all .2s}
.stat-card:last-child{border-right:none}
.stat-card:hover{background:var(--bg-soft)}
.stat-num{font-size:36px;font-weight:700;color:var(--text);line-height:1;margin-bottom:8px;font-family:Georgia,serif;letter-spacing:-.02em}
.stat-num .accent{color:var(--accent)}
.stat-num .unit{font-size:18px;color:var(--text-2);font-weight:600;margin-left:2px}
.stat-label{font-size:13px;color:var(--text-2);font-weight:500}

.case-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.case-card{background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);padding:28px;transition:all .2s}
.case-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.case-tag{font-size:12px;font-weight:500;color:var(--brand);margin-bottom:10px;display:inline-block}
.case-card h4{font-size:17px;font-weight:600;color:var(--text);margin-bottom:14px;line-height:1.5}
.case-metrics{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px}
.case-metric{padding:14px;border:1px solid var(--border);border-radius:6px;background:var(--bg-soft)}
.case-metric .v{font-size:20px;font-weight:700;color:var(--brand);line-height:1;margin-bottom:4px;font-family:Georgia,serif}
.case-metric .l{font-size:12px;color:var(--text-2);line-height:1.5}
.case-card p{font-size:13.5px;color:var(--text-2);line-height:1.7}

.why-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.why-card{background:#fff;border:1px solid var(--border);border-radius:var(--radius-lg);padding:28px 22px;text-align:center;transition:all .2s}
.why-card:hover{border-color:var(--brand);box-shadow:var(--shadow)}
.why-icon{width:44px;height:44px;border-radius:50%;background:var(--bg-soft);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.why-icon svg{width:22px;height:22px;color:var(--brand)}
.why-card h4{font-size:15.5px;font-weight:600;color:var(--text);margin-bottom:8px}
.why-card p{font-size:13px;color:var(--text-2);line-height:1.65}

.industry-cloud{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width0px;margin:0 auto}
.industry-cloud span{padding:7px 16px;font-size:13.5px;color:var(--text-2);font-weight:500;background:#fff;border:1px solid var(--border);border-radius:4px;transition:all .2s;cursor:default}
.industry-cloud span:hover{border-color:var(--brand);color:var(--brand)}
.industry-cloud span.hot{color:var(--brand);border-color:var(--brand);font-weight:600}

.honor-list{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:900px;margin:0 auto}
.honor-item{display:flex;align-items:center;gap:14px;padding:14px 20px;background:#fff;border:1px solid var(--border);border-radius:6px;transition:all .2s}
.honor-item:hover{border-color:var(--brand)}
.honor-medal{width:24px;height:24px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.honor-medal svg{width:12px;height:12px;color:#fff}
.honor-item p{font-size:13.5px;color:var(--text);line-height:1.6;font-weight:500}

.faq-list{max-width0px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.faq-item{background:#fff;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;transition:all .2s}
.faq-item:hover{border-color:var(--brand)}
.faq-item[open]{border-color:var(--brand);box-shadow:var(--shadow)}
.faq-q{padding:18px 24px;font-size:15px;font-weight:600;color:var(--text);cursor:pointer;display:flex;align-items:center;gap:12px;list-style:none}
.faq-q::-webkit-details-marker{display:none}
.faq-q::before{content:"Q";width:26px;height:26px;border-radius:50%;background:var(--bg-soft);border:1px solid var(--border);color:var(--brand);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.faq-item[open] .faq-q::before{background:var(--brand);color:#fff;border-color:var(--brand)}
.faq-q::after{content:"+";margin-left:auto;color:var(--text-3);font-size:20px;font-weight:300;transition:transform .25s}
.faq-item[open] .faq-q::after{transform:rotate(45deg);color:var(--brand)}
.faq-a{padding:0 24px 18px 62px;font-size:13.5px;color:var(--text-2);line-height:1.75}
.faq-a strong{color:var(--text);font-weight:600}

.cta-final{padding:60px 0;background:var(--bg-soft);border-top:1px solid var(--border);text-align:center}
.cta-final h2{font-size:26px;font-weight:700;color:var(--text);margin-bottom:12px}
.cta-final p{font-size:15px;color:var(--text-2);margin-bottom:28px;max-width:540px;margin-left:auto;margin-right:auto}
.cta-final .hero-cta{justify-content:center}
.cta-contact{margin-top:36px;padding-top:24px;border-top:1px solid var(--border);display:flex;gap:32px;justify-content:center;flex-wrap:wrap;font-size:13px;color:var(--text-2)}
.cta-contact .item{display:flex;align-items:center;gap:6px}
.cta-contact svg{width:15px;height:15px;color:var(--brand)}

footer{padding:24px 0;border-top:1px solid var(--border);color:var(--text-3);font-size:12.5px;text-align:center;background:#fff}

@media (max-width:1024px){
.hero{min-height:460px;padding:80px 0 48px}
.hero h1{font-size:36px}
.prod-grid,.layer-grid,.why-grid{grid-template-columns:repeat(2,1fr)}
.stats-grid{grid-template-columns:repeat(3,1fr)}
}
@media (max-width:680px){
section{padding:48px 0}
.sec-title{font-size:24px}
.hero{min-height:380px;padding:60px 0 40px}
.hero h1{font-size:26px}
.hero .sub{font-size:14.5px}
.pain-grid,.prod-grid,.layer-grid,.why-grid,.plan-grid,.case-grid,.stats-grid,.honor-list{grid-template-columns:1fr}
.flow{grid-template-columns:repeat(2,1fr)}
.case-metrics{grid-template-columns:1fr 1fr}
.stat-card{border-right:none;border-bottom:1px solid var(--border)}
.stat-card:last-child{border-bottom:none}
.stat-num{font-size:30px}
.cta-final h2{font-size:22px}
.btn-lg{padding:11px 24px;font-size:14px}
.faq-a{padding-left:24px}
}

section,.pain-card,.prod-card,.layer-card,.why-card,.flow-step,.model-card,.case-card,.honor-item,.stat-card,.plan-card,.industry-cloud span,.audience-tags span,.faq-item,.agent-cloud span{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .7s cubic-bezier(.22,.61,.36,1)}
.reveal-in{opacity:1 !important;transform:none !important}
.prod-grid>:nth-child(2),.layer-grid>:nth-child(2),.why-grid>:nth-child(2),.flow>:nth-child(2),.model-grid>:nth-child(2),.pain-grid>:nth-child(2),.case-grid>:nth-child(2),.honor-list>:nth-child(2),.stats-grid>:nth-child(2),.faq-list>:nth-child(2){transition-delay:.08s}
.prod-grid>:nth-child(3),.layer-grid>:nth-child(3),.why-grid>:nth-child(3),.flow>:nth-child(3),.model-grid>:nth-child(3),.pain-grid>:nth-child(3),.case-grid>:nth-child(3),.honor-list>:nth-child(3),.stats-grid>:nth-child(3),.faq-list>:nth-child(3){transition-delay:.16s}
.prod-grid>:nth-child(4),.layer-grid>:nth-child(4),.why-grid>:nth-child(4),.flow>:nth-child(4),.model-grid>:nth-child(4),.pain-grid>:nth-child(4),.case-grid>:nth-child(4),.honor-list>:nth-child(4),.stats-grid>:nth-child(4),.faq-list>:nth-child(4){transition-delay:.24s}
.prod-grid>:nth-child(5),.flow>:nth-child(5),.model-grid>:nth-child(5),.honor-list>:nth-child(5),.stats-grid>:nth-child(5),.faq-list>:nth-child(5){transition-delay:.32s}
.flow>:nth-child(6),.honor-list>:nth-child(6),.stats-grid>:nth-child(6),.faq-list>:nth-child(6){transition-delay:.4s}
.hero-eyebrow,.hero h1,.hero .sub,.hero-chips,.hero-cta{animation:heroIn .8s both}
.hero h1{animation-delay:.1s}
.hero .sub{animation-delay:.22s}
.hero-chips{animation-delay:.34s}
.hero-cta{animation-delay:.46s}
@keyframes heroIn{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.pain-card:hover,.prod-card:hover,.layer-card:hover,.why-card:hover,.model-card:hover,.case-card:hover,.faq-item:hover{transform:translateY(-4px)}
.flow-step:hover{transform:translateY(-4px) scale(1.02)}
.industry-cloud span:hover,.agent-cloud span:hover{transform:translateY(-2px)}
.stat-num .accent{display:inline-block;animation:numPulse 3s ease-in-out infinite}
@keyframes numPulse{0%,100%{opacity:1}50%{opacity:.65}}
.sec-title{position:relative}
.sec-title::after{content:"";display:block;width:0;height:3px;margin:14px auto 0;background:var(--accent);transition:width .8s .2s cubic-bezier(.22,.61,.36,1)}
.reveal-in .sec-title::after,.sec-head.reveal-in .sec-title::after{width:54px}
.sec-head{position:relative}
body{background:linear-gradient(135deg,#eaf2fc 0%,#ffffff 25%,#f0f6fc 50%,#ffffff 75%,#eaf2fc 100%);background-size:400% 400%;animation:bgFlow 22s ease-in-out infinite}
@keyframes bgFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.glow-host{position:relative}
.glow-host:not(section){overflow:hidden}
.glow-follow{position:absolute;inset:0;background:radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(29,78,216,.13), rgba(255,255,255,.07) 35%, transparent 70%);opacity:0;transition:opacity .35s ease;pointer-events:none;z-index:0;border-radius:inherit}
.glow-host:hover .glow-follow{opacity:1}
@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}section,.pain-card,.prod-card,.layer-card,.why-card,.flow-step,.model-card,.case-card,.honor-item,.stat-card,.plan-card,.industry-cloud span,.audience-tags span,.faq-item,.agent-cloud span{opacity:1 !important;transform:none !important}}
</style>


<div id="fluid-wrap"></div>

<!-- ══════════ Hero ══════════ -->
<header class="hero">
<div class="wrap">
<div class="hero-eyebrow">企业级 AI 能力建设服务商 · 自研软件产品产权自有</div>
<h1>
<span class="line1">Agent 定制服务</span>
<span class="line2">让 Agent 在业务里跑起来</span>
</h1>
<p class="sub">以「场景诊断 + Agent 定制 + 企业知识库 + FDE 现场共创」，不止交付一个工具，而是让 Agent 真正在真实业务里跑起来——自研底座与企业级智能体平台双轨，按企业条件选型。</p>
<div class="hero-chips">
<span>底座双轨</span><span>场景诊断</span><span>Agent 定制</span><span>企业知识库</span><span>FDE 现场共创</span>
</div>
<div class="hero-cta">
<a href="/contact.html#form" class="btn btn-accent btn-lg">预约定制咨询</a>
<a href="#product" class="btn btn-ghost btn-lg">查看定制服务</a>
</div>
</div>
</header>

<!-- ══════════ 服务对象 ══════════ -->
<section class="audience">
<div class="wrap">
<div class="audience-label">可服务行业</div>
<div class="audience-tags">
<span>国有企业</span><span>民营集团</span><span>新能源汽车</span><span>智慧出行</span>
<span>装备制造</span><span>半导体芯片</span><span>邮政物流</span><span>建材家居</span>
<span>知识产权</span><span>金融科技</span><span>游戏文娱</span><span>企业管理</span>
</div>
</div>
</section>

<!-- ══════════ 1. Agent 定制痛点 ══════════ -->
<section id="pain">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">PAIN POINTS</div>
<h2 class="sec-title">自建 Agent 难？<span class="em">6 大核心卡点</span>一站式破解</h2>
<p class="sec-desc">通用 AI 助手解决「会聊天」，解决不了「会干活」：不懂你的业务、不读你的资料、不接你的流程。企业真正需要的，是围绕自身业务定制的 AI 智能体（Agent）。</p>
</div>

<div class="pain-layer">
<div class="pain-layer-head">
<span class="pain-layer-tag">管理层</span>
<span class="pain-layer-sub">关心能否落地、是否贴合业务与投入产出</span>
</div>
<div class="pain-grid">
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></div>
<div class="pain-body">
<h4>买了 AI 工具 · 没人会搭</h4>
<p>工具买了，没人能搭出业务真正能用的 Agent，投入闲置。</p>
<span class="pain-solve">✓ FDE 现场共创，驻场一起建设</span>
</div>
</div>
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
<div class="pain-body">
<h4>通用 Agent · 不贴业务</h4>
<p>通用 AI 助手只会聊天不会干活，不懂企业业务与流程。</p>
<span class="pain-solve">✓ 围绕真实业务定制</span>
</div>
</div>
</div>
</div>

<div class="pain-layer">
<div class="pain-layer-head">
<span class="pain-layer-tag">业务骨干层</span>
<span class="pain-layer-sub">关心回答准确性、流程打通与岗位可用</span>
</div>
<div class="pain-grid">
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>
<div class="pain-body">
<h4>不懂业务 · 不读资料</h4>
<p>AI 不懂企业业务、不读企业资料，回答没依据、不可靠。</p>
<span class="pain-solve">✓ 企业知识库喂料，回答有依据</span>
</div>
</div>
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></div>
<div class="pain-body">
<h4>不接流程 · 用不起来</h4>
<p>Agent 不接企业流程，无法进入日常工作，停留在演示。</p>
<span class="pain-solve">✓ 流程打通，一个 Agent 一个岗位闭环</span>
</div>
</div>
</div>
</div>

<div class="pain-layer">
<div class="pain-layer-head">
<span class="pain-layer-tag">技术与一线层</span>
<span class="pain-layer-sub">关心知识前提、维护迭代与持续运营</span>
</div>
<div class="pain-grid">
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg></div>
<div class="pain-body">
<h4>没数据 · 没知识库能建吗</h4>
<p>担心没有现成数据与知识库，无法启动 Agent 建设。</p>
<span class="pain-solve">✓ 先建知识库，知识越全 Agent 越准</span>
</div>
</div>
<div class="pain-card">
<div class="pain-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg></div>
<div class="pain-body">
<h4>建好没人维护迭代</h4>
<p>交付后没人维护，Agent 越用越不准，知识不更新。</p>
<span class="pain-solve">✓ 培训交接 + 陪跑，持续迭代</span>
</div>
</div>
</div>
</div>
</div>
</section>

<!-- ══════════ 2. 诊断·定制·知识库·内化 四环闭环 ══════════ -->
<section id="flow" class="bg-soft">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">SERVICE LOOP</div>
<h2 class="sec-title">诊断 · 定制 · 知识库 · 内化，<span class="em">四环衔接的定制闭环</span></h2>
<p class="sec-desc">先诊断找场景、再定制做 Agent、配知识库做大脑、最后内化落地——一个服务商即可全部承接，四环循环迭代。</p>
</div>

<div class="flow">
<div class="flow-step">
<div class="flow-num">诊断</div>
<div class="flow-tag">先诊断再建设</div>
<h4>场景诊断与规划</h4>
<p>梳理业务场景，锁定高价值切入点</p>
</div>
<div class="flow-step">
<div class="flow-num">定制</div>
<div class="flow-tag">现场共创快速迭代</div>
<h4>Agent 定制与 FDE</h4>
<p>FDE 驻场共创，原型验证快速迭代</p>
</div>
<div class="flow-step">
<div class="flow-num">知识库</div>
<div class="flow-tag">资料变 Agent 大脑</div>
<h4>企业知识库建设</h4>
<p>文档 SOP 数据问答，统一入口复用</p>
</div>
<div class="flow-step">
<div class="flow-num">内化</div>
<div class="flow-tag">用起来留下来</div>
<h4>落地推广与内化</h4>
<p>试点培训推广，移交团队持续运行</p>
</div>
</div>

<div style="text-align:center;margin-top:36px">
<a href="/contact.html#form" class="btn btn-primary btn-lg">预约定制咨询</a>
</div>
</div>
</section>

<!-- ══════════ 3. 四大服务方向 ══════════ -->
<section id="product">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">SERVICE MODULES</div>
<h2 class="sec-title">四大服务方向，<span class="em">覆盖 Agent 定制全周期</span></h2>
<p class="sec-desc">诊断、定制、知识库、内化四个方向覆盖 Agent 定制全周期需求——可独立采购，也可组合使用，按企业阶段灵活搭配。</p>
</div>

<div class="prod-grid">
<div class="prod-card">
<div class="prod-stage">STAGE 01 · 诊断</div>
<div class="prod-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></div>
<h4>场景诊断与规划</h4>
<div class="prod-scene">场景：先诊断再建设</div>
<ul class="prod-features">
<li>业务场景梳理 · 访谈盘点</li>
<li>优先级排序 · 锁定高价值</li>
<li>避免盲目投入</li>
<li>输出建设路径与范围</li>
</ul>
<a href="/contact.html#form" class="prod-link">立即咨询 →</a>
</div>

<div class="prod-card">
<div class="prod-stage">STAGE 02 · 定制</div>
<div class="prod-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
<h4>Agent 定制与 FDE</h4>
<div class="prod-scene">场景：现场共创快速迭代</div>
<ul class="prod-features">
<li>FDE 驻场共创 · 与业务一起</li>
<li>原型验证 · 快速迭代</li>
<li>五步法推进 · 场景到推广</li>
<li>需求快速变成可用 Agent</li>
</ul>
<a href="/contact.html#form" class="prod-link">立即咨询 →</a>
</div>

<div class="prod-card">
<div class="prod-stage">STAGE 03 · 知识库</div>
<div class="prod-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg></div>
<h4>企业知识库建设</h4>
<div class="prod-scene">场景：资料变 Agent 大脑</div>
<ul class="prod-features">
<li>文档 · SOP · 数据 · 问答整理</li>
<li>统一入口 · 持续更新复用</li>
<li>回答有依据 · 可复用</li>
<li>知识即资产</li>
</ul>
<a href="/contact.html#form" class="prod-link">立即咨询 →</a>
</div>

<div class="prod-card">
<div class="prod-stage">STAGE 04 · 内化</div>
<div class="prod-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
<h4>落地推广与内化</h4>
<div class="prod-scene">场景：用起来留下来</div>
<ul class="prod-features">
<li>试点 · 培训 · 推广</li>
<li>移交团队 · 自己会迭代</li>
<li>持续运行 · 陪跑支持</li>
<li>用起来才算交付完成</li>
</ul>
<a href="/contact.html#form" class="prod-link">立即咨询 →</a>
</div>
</div>
</div>
</section>

<!-- ══════════ 4. 底座双轨选型 ══════════ -->
<section id="platform">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">DUAL PLATFORM</div>
<h2 class="sec-title">底座双轨，<span class="em">按企业条件选型</span></h2>
<p class="sec-desc">同一个交付方法论（诊断、FDE 共创、知识库、内化），跑在两种底座上：数据敏感与深度定制选自研底座，全员普及与轻场景快速起步选企业级智能体平台。两者可组合使用。</p>
</div>

<div class="plan-grid">
<div class="plan-card plan-a">
<span class="plan-badge">自研底座 · 深度</span>
<h4>自研 AI 中台 + 业务系统</h4>
<p class="plan-tagline">云与 AI 一体化的自研底座，软件产权自有，承载核心业务与数据合规要求高的场景。</p>
<div class="plan-rows">
<div class="plan-row"><span class="k">适用场景</span><span class="v">数据敏感、私有化部署、深度定制、自有系统对接</span></div>
<div class="plan-row"><span class="k">对接能力</span><span class="v">OpenAPI 与 MCP 接入企业自有系统</span></div>
<div class="plan-row"><span class="k">部署形态</span><span class="v">SaaS 订阅或私有化部署</span></div>
<div class="plan-row"><span class="k">自主程度</span><span class="v">源码级控制，流程与数据自主可控</span></div>
</div>
<a href="/contact.html#form" class="btn btn-primary btn-lg">咨询自研底座</a>
</div>

<div class="plan-card plan-b">
<span class="plan-badge">企业级平台 · 快速</span>
<h4>企业级智能体平台交付</h4>
<p class="plan-tagline">基于企业级智能体平台生态交付，开通即用，复用平台生态资产（技能、专家、连接器等）。</p>
<div class="plan-rows">
<div class="plan-row"><span class="k">适用场景</span><span class="v">轻量场景快速起步、全员日常使用、按席位扩展</span></div>
<div class="plan-row"><span class="k">生态复用</span><span class="v">平台生态资产复用，场景搭建周期短</span></div>
<div class="plan-row"><span class="k">部署形态</span><span class="v">平台 SaaS 开通，平台级安全与运维</span></div>
<div class="plan-row"><span class="k">适合阶段</span><span class="v">AI 应用普及期与轻场景验证</span></div>
</div>
<a href="/contact.html#form" class="btn btn-ghost btn-lg">咨询平台交付</a>
</div>
</div>

<div class="agent-cloud-note">两种底座可组合：平台承载全员普及与轻场景，自研底座承载核心业务与私有化部署——同一套五步法交付方法论贯穿两种底座</div>
</div>
</section>

<!-- ══════════ 5. 交付方案对比 ══════════ -->
<section id="plan" class="bg-soft">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">DELIVERY PLAN</div>
<h2 class="sec-title">两种交付方案，<span class="em">按企业阶段选择</span></h2>
<p class="sec-desc">方案 A 单场景 Agent 试点适合希望快速验证 Agent 价值的企业；方案 B 多岗位 Agent 体系适合希望系统化建设 Agent 矩阵的企业。两种方式可独立采购，也可组合使用。</p>
</div>

<div class="plan-grid">
<div class="plan-card plan-a">
<span class="plan-badge">方案 A · 推荐</span>
<h4>单场景 Agent 试点</h4>
<p class="plan-tagline">先选一个高价值场景，FDE 现场共创做出可用 Agent，见效后再扩大。</p>
<div class="plan-rows">
<div class="plan-row"><span class="k">适用企业</span><span class="v">希望快速验证 Agent 价值的企业</span></div>
<div class="plan-row"><span class="k">内容特点</span><span class="v">单场景诊断 + 原型 + 试点验证</span></div>
<div class="plan-row"><span class="k">交付形式</span><span class="v">FDE 现场共创 + 五步法推进</span></div>
<div class="plan-row"><span class="k">适合阶段</span><span class="v">Agent 落地起步期</span></div>
<div class="plan-row"><span class="k">课后支持</span><span class="v">试点验证 + 迭代优化</span></div>
</div>
<a href="/contact.html#form" class="btn btn-accent btn-lg">预约试点咨询</a>
</div>

<div class="plan-card plan-b">
<span class="plan-badge">方案 B · 灵活</span>
<h4>多岗位 Agent 体系</h4>
<p class="plan-tagline">围绕多个岗位建设 Agent 矩阵，形成岗位闭环与跨部门协同。</p>
<div class="plan-rows">
<div class="plan-row"><span class="k">适用企业</span><span class="v">希望系统化建设 Agent 能力的企业</span></div>
<div class="plan-row"><span class="k">内容特点</span><span class="v">多岗位 Agent 矩阵 + 知识库</span></div>
<div class="plan-row"><span class="k">交付形式</span><span class="v">FDE 驻场 + 团队共创 + 交接</span></div>
<div class="plan-row"><span class="k">适合阶段</span><span class="v">Agent 应用深化期</span></div>
<div class="plan-row"><span class="k">课后支持</span><span class="v">内化体系 + 持续运营</span></div>
</div>
<a href="/contact.html#form" class="btn btn-primary btn-lg">预约体系咨询</a>
</div>
</div>
</div>
</section>

<!-- ══════════ 5. 可定制 Agent 类型 ══════════ -->
<section id="layer">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">AGENT TYPES</div>
<h2 class="sec-title">7 类可定制 Agent，<span class="em">覆盖常见业务场景</span></h2>
<p class="sec-desc">知识问答、智能客服、销售辅助、运营分析、报告生成、流程协同、研发辅助——七大类型覆盖常见业务，也可按场景组合。</p>
</div>

<div class="layer-grid">
<div class="layer-card">
<div class="layer-num">01</div>
<div class="layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
<h4>知识问答 Agent</h4>
<div class="layer-stage">类型：内部知识检索</div>
<p>基于企业知识库回答内部问题，规范、准确、随时可用。</p>
</div>

<div class="layer-card">
<div class="layer-num">02</div>
<div class="layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
<h4>智能客服 Agent</h4>
<div class="layer-stage">类型：客户咨询应答</div>
<p>自动应答客户咨询，沉淀话术与常见问题，降低人工成本。</p>
</div>

<div class="layer-card">
<div class="layer-num">03</div>
<div class="layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-6"/></svg></div>
<h4>销售辅助 Agent</h4>
<div class="layer-stage">类型：销售跟进</div>
<p>客户咨询回复、销售材料与跟进、商机整理与营销文案。</p>
</div>

<div class="layer-card">
<div class="layer-num">04</div>
<div class="layer-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg></div>
<h4>报告生成 Agent</h4>
<div class="layer-stage">类型：文档自动生成</div>
<p>文档报告、会议纪要、方案草拟，自动生成释放重复劳动。</p>
</div>
</div>

<div class="agent-cloud">
<span class="hot">知识问答</span>
<span class="hot">智能客服</span>
<span>销售辅助</span>
<span>运营分析</span>
<span class="hot">报告生成</span>
<span>流程协同</span>
<span>研发辅助</span>
</div>
<div class="agent-cloud-note">七大类型可按业务场景组合——例如「客服 + 知识问答」构成完整的对外服务闭环</div>
</div>
</section>

<!-- ══════════ 6. 定制成果数据 ══════════ -->
<section class="stats-section">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">CUSTOMIZATION OUTCOMES</div>
<h2 class="sec-title">不止交付工具，<span class="em">更有跑通的真实成果</span></h2>
<p class="sec-desc">信朴科技以自研软件产品为底座，让 Agent 真正在业务里跑起来。</p>
</div>

<div class="stats-grid">
<div class="stat-card">
<div class="stat-num"><span class="accent">自研</span></div>
<div class="stat-label">软件产品产权自有</div>
</div>
<div class="stat-card">
<div class="stat-num"><span class="accent">双形态</span></div>
<div class="stat-label">SaaS 订阅与私有化部署</div>
</div>
<div class="stat-card">
<div class="stat-num"><span class="accent">7</span><span class="unit">类</span></div>
<div class="stat-label">可定制 Agent</div>
</div>
<div class="stat-card">
<div class="stat-num"><span class="accent">5</span><span class="unit">步</span></div>
<div class="stat-label">落地五步法</div>
</div>
<div class="stat-card">
<div class="stat-num"><span class="accent">4</span><span class="unit">类</span></div>
<div class="stat-label">岗位场景覆盖</div>
</div>
<div class="stat-card">
<div class="stat-num"><span class="accent">1</span><span class="unit">个</span></div>
<div class="stat-label">Agent 一个岗位闭环</div>
</div>
</div>
</div>
</section>

<!-- ══════════ 7. 案例 ══════════ -->
<section>
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">CUSTOMER CASES</div>
<h2 class="sec-title">真实客户实践，<span class="em">验证 Agent 可落地</span></h2>
<p class="sec-desc">不同行业、不同岗位的 Agent 场景不同，信朴科技按「先诊断、后定制」的方式交付。</p>
</div>

<div class="case-grid">
<div class="case-card">
<span class="case-tag">新能源汽车 · 头部车企</span>
<h4>知识问答 + 智能客服 Agent，构成对外服务闭环</h4>
<div class="case-metrics">
<div class="case-metric">
<div class="v">知识库喂料</div>
<div class="l">回答有依据可复用</div>
</div>
<div class="case-metric">
<div class="v">FDE 共创</div>
<div class="l">驻场与业务一起建设</div>
</div>
</div>
<p>FDE 现场共创搭建知识问答与智能客服 Agent，企业知识库喂料让回答有依据，构成完整的对外客户服务闭环，沉淀话术与常见问题。</p>
</div>

<div class="case-card">
<span class="case-tag">智慧出行 · 网约车平台</span>
<h4>运营分析 Agent，嵌入日常经营流程</h4>
<div class="case-metrics">
<div class="case-metric">
<div class="v">五步法</div>
<div class="l">场景到推广交接</div>
</div>
<div class="case-metric">
<div class="v">岗位闭环</div>
<div class="l">一个 Agent 覆盖一个岗位</div>
</div>
</div>
<p>通过场景诊断锁定运营分析高价值环节，FDE 现场共创搭建 Agent，五步法推进从原型到推广交接，嵌入日常经营流程持续运行。</p>
</div>
</div>
</div>
</section>

<!-- ══════════ 8. 为什么选信朴科技 ══════════ -->
<section id="why" class="bg-soft">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">WHY XOMAPS<sup></sup></div>
<h2 class="sec-title">业务起点 · 知识喂料，<span class="em">FDE 现场 + 陪跑推广</span></h2>
<p class="sec-desc">自研软件底座——云与 AI 一体化的落地服务能力，让 Agent 真正在业务里跑起来。</p>
</div>

<div class="why-grid">
<div class="why-card">
<div class="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
<h4>业务起点</h4>
<p>关注员工每天做什么、哪里最耗时，不从某个模型或工具出发设计方案。</p>
</div>
<div class="why-card">
<div class="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg></div>
<h4>知识库喂料</h4>
<p>把企业资料变成 Agent 的知识，回答有依据、越用越准。</p>
</div>
<div class="why-card">
<div class="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg></div>
<h4>FDE 现场共创</h4>
<p>驻场与业务团队一起迭代，快速验证，不走弯路。</p>
</div>
<div class="why-card">
<div class="why-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
<h4>陪跑推广落地</h4>
<p>试点、培训、交接、内化——用起来才算交付完成。</p>
</div>
</div>
</div>
</section>

<!-- ══════════ 9. 行业覆盖 ══════════ -->
<section>
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">INDUSTRY COVERAGE</div>
<h2 class="sec-title">多行业方向，<span class="em">自研底座持续沉淀</span></h2>
<p class="sec-desc">Agent 定制与 AI 落地可服务新能源汽车、出行、装备制造、半导体、邮政、建材、知识产权、金融科技等行业。</p>
</div>

<div class="industry-cloud">
<span class="hot">新能源汽车</span>
<span class="hot">智慧出行</span>
<span class="hot">装备制造</span>
<span class="hot">半导体芯片</span>
<span>邮政物流</span>
<span>建材家居</span>
<span>知识产权</span>
<span>金融科技</span>
<span>游戏文娱</span>
<span>企业管理</span>
<span>电梯装备</span>
<span>支付服务</span>
<span>联合专利</span>
<span>陶瓷卫浴</span>
<span>攀岩运动</span>
<span>知识服务平台</span>
</div>

<div style="text-align:center;margin-top:36px">
<a href="/contact.html#form" class="btn btn-primary btn-lg">预约定制咨询</a>
</div>
</div>
</section>

<!-- ══════════ 10. 荣誉背书 ══════════ -->
<section class="bg-soft">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">HONORS & ENDORSEMENT</div>
<h2 class="sec-title">权威认可与<span class="em">资质背书</span></h2>
<p class="sec-desc">自研软件底座，云与 AI 一体化的落地服务能力。</p>
</div>

<div class="honor-list">
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>自研软件产品，产权自有</p>
</div>
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>SaaS 订阅与私有化部署双形态</p>
</div>
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>企业 AI 能力建设与应用落地服务商</p>
</div>
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>FDE 现场解决方案工程团队，五步法共创落地</p>
</div>
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>云与 AI 一体化，Agent 定制 + 知识库 + 用量配套</p>
</div>
<div class="honor-item">
<div class="honor-medal"><svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
<p>一站式全包交付：域名、服务器、证书与解析配齐</p>
</div>
</div>
</div>
</section>

<!-- ══════════ 11. 常见问题 ══════════ -->
<section id="faq">
<div class="wrap">
<div class="sec-head">
<div class="sec-eyebrow">FAQ</div>
<h2 class="sec-title">高频问题，<span class="em">一页说清</span></h2>
<p class="sec-desc">关于定制周期、知识前提、维护迭代、与现成工具区别及服务关系，你最关心的都在这里。</p>
</div>

<div class="faq-list">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "url": "https://www.xomaps.com/agent.html",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "自研底座和企业级智能体平台怎么选？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "按数据敏感度、部署形态与场景深度选：数据敏感、私有化、深度定制选自研底座；全员普及、轻场景、快速起步选企业级智能体平台。两者可组合——平台做普及与轻场景，自研底座承载核心业务，信朴科技的交付方法论在两种底座上一致。"
      }
    },
    {
      "@type": "Question",
      "name": "定制一个 Agent 需要多久？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "按场景复杂度而定，通常数周内完成原型与试点；复杂场景可分期建设，先从高价值场景切入。"
      }
    },
    {
      "@type": "Question",
      "name": "没有数据 / 知识库能建吗？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "可以。可先建设企业知识库，信朴科技协助梳理企业资料、SOP 与问答；知识越全，Agent 越准。"
      }
    },
    {
      "@type": "Question",
      "name": "建好之后谁来维护？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "交付包含培训交接与陪跑，企业团队可自行更新知识、迭代提示词；需要时也可购买持续的运营支持。"
      }
    },
    {
      "@type": "Question",
      "name": "和买现成的 Agent 有什么区别？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "现成工具解决通用问题；信朴科技的定制 Agent围绕真实业务设计，与企业知识库、流程打通，并由 FDE 现场共创保证落地。"
      }
    },
    {
      "@type": "Question",
      "name": "与 AI 落地服务是什么关系？",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Agent 定制是 AI 落地服务中的核心环节——两者可组合采购，配合企业知识库建设、培训与咨询，形成完整闭环。"
      }
    }
  ]
}
</script>

<details class="faq-item" open>
<summary class="faq-q">自研底座和企业级智能体平台怎么选？</summary>
<div class="faq-a">
按数据敏感度、部署形态与场景深度选：<strong>数据敏感、私有化、深度定制选自研底座</strong>；全员普及、轻场景、快速起步选企业级智能体平台。两者可组合——平台做普及与轻场景，自研底座承载核心业务，信朴科技的交付方法论在两种底座上一致。
</div>
</details>

<details class="faq-item" open>
<summary class="faq-q">定制一个 Agent 需要多久？</summary>
<div class="faq-a">
按场景复杂度而定，通常<strong>数周内完成原型与试点</strong>；复杂场景可分期建设，先从高价值场景切入。
</div>
</details>

<details class="faq-item">
<summary class="faq-q">没有数据 / 知识库能建吗？</summary>
<div class="faq-a">
可以。可<strong>先建设企业知识库</strong>，信朴科技协助梳理企业资料、SOP 与问答；知识越全，Agent 越准。
</div>
</details>

<details class="faq-item">
<summary class="faq-q">建好之后谁来维护？</summary>
<div class="faq-a">
交付包含<strong>培训交接与陪跑</strong>，企业团队可自行更新知识、迭代提示词；需要时也可购买持续的运营支持。
</div>
</details>

<details class="faq-item">
<summary class="faq-q">和买现成的 Agent 有什么区别？</summary>
<div class="faq-a">
现成工具解决通用问题；信朴科技的定制 Agent<strong>围绕真实业务设计</strong>，与企业知识库、流程打通，并由 FDE 现场共创保证落地。
</div>
</details>

<details class="faq-item">
<summary class="faq-q">与 AI 落地服务是什么关系？</summary>
<div class="faq-a">
Agent 定制是 AI 落地服务中的<strong>核心环节</strong>——两者可组合采购，配合企业知识库建设、培训与咨询，形成完整闭环。
</div>
</details>
</div>
</div>
</section>



<script>
(function(){
// 滚动显现：元素进入视口加 reveal-in
var sels='section,.sec-head,.pain-card,.prod-card,.layer-card,.why-card,.flow-step,.model-card,.case-card,.honor-item,.stat-card,.plan-card,.industry-cloud span,.audience-tags span,.faq-item,.agent-cloud span';
var els=document.querySelectorAll(sels);
var io=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){e.target.classList.add('reveal-in');io.unobserve(e.target);}
});
},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(el){io.observe(el);});

// 数字计数动画：进入视口时从 0 滚到目标值
var nums=document.querySelectorAll('.stat-num');
var nio=new IntersectionObserver(function(es){
es.forEach(function(e){
if(e.isIntersecting){
var acc=e.target.querySelector('.accent');
if(acc){
var end=parseInt(acc.textContent,10);
if(!isNaN(end)&&end>0){
var st=performance.now(),dur=1400;
(function step(now){
var p=Math.min((now-st)/dur,1);
acc.textContent=Math.floor(p*end);
if(p<1)requestAnimationFrame(step);else acc.textContent=end;
})(st);
}
}
nio.unobserve(e.target);
}
});
},{threshold:.5});
nums.forEach(function(el){nio.observe(el);});

// 鼠标跟随淡蓝白光影
var glowSels='section,.pain-card,.prod-card,.layer-card,.why-card,.flow-step,.model-card,.case-card,.plan-card,.honor-item,.stat-card,.faq-item';
document.querySelectorAll(glowSels).forEach(function(el){
el.classList.add('glow-host');
var g=document.createElement('div');
g.className='glow-follow';
el.insertBefore(g,el.firstChild);
el.addEventListener('mousemove',function(e){
var r=el.getBoundingClientRect();
g.style.setProperty('--mx',(e.clientX-r.left)+'px');
g.style.setProperty('--my',(e.clientY-r.top)+'px');
});
});
})();
</script>

<!-- ══════════ WebGL 流体特效（Three.js） ══════════ -->
<script src="/assets/js/vendor/three.min.js"></script>
<script>
(function(){
// 降级检查：移动端 / 减少动画 / 无 WebGL 直接退出
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
if(window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches) return;
if(typeof THREE === 'undefined') return;

var wrap = document.getElementById('fluid-wrap');
if(!wrap) return;

var testCanvas = document.createElement('canvas');
var gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
if(!gl) return;

// ─── 配置（品牌蓝色系） ───
var CFG = {
dt: 0.014,
viscous: 30,
pressureIter: 12,
cursorSize: 100,
mouseForce: 20,
simScale: 0.4,
palette: ['#1d4ed8', '#93c5fd'],  // 品牌蓝 → 浅蓝
};

// ─── Shader 源码 ───
var VERT = [
'attribute vec3 position;',
'uniform vec2 px;',
'uniform vec2 boundarySpace;',
'varying vec2 uv;',
'void main(){',
'  vec3 pos = position;',
'  vec2 scale = 1.0 - boundarySpace * 2.0;',
'  pos.xy = pos.xy * scale;',
'  uv = vec2(0.5) + (pos.xy) * 0.5;',
'  gl_Position = vec4(pos, 1.0);',
'}'
].join('\n');

var ADVECT = [
'precision highp float;',
'uniform sampler2D velocity;',
'uniform float dt;',
'uniform vec2 fboSize;',
'uniform vec2 px;',
'varying vec2 uv;',
'void main(){',
'  vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;',
'  vec2 spot_new = uv;',
'  vec2 vel_old = texture2D(velocity, uv).xy;',
'  vec2 spot_old = spot_new - vel_old * dt * ratio;',
'  vec2 vel_new1 = texture2D(velocity, spot_old).xy;',
'  vec2 spot_new2 = spot_old + vel_new1 * dt * ratio;',
'  vec2 error = spot_new2 - spot_new;',
'  vec2 spot_new3 = spot_new - error / 2.0;',
'  vec2 vel_2 = texture2D(velocity, spot_new3).xy;',
'  vec2 spot_old2 = spot_new3 - vel_2 * dt * ratio;',
'  gl_FragColor = vec4(texture2D(velocity, spot_old2).xy, 0.0, 1.0);',
'}'
].join('\n');

var MOUSE_V = [
'precision highp float;',
'attribute vec3 position;',
'attribute vec2 uv;',
'uniform vec2 center, scale, px;',
'varying vec2 vUv;',
'void main(){',
'  vec2 pos = position.xy * scale * 2.0 * px + center;',
'  vUv = uv;',
'  gl_Position = vec4(pos, 0.0, 1.0);',
'}'
].join('\n');

var MOUSE_F = [
'precision highp float;',
'uniform vec2 force;',
'varying vec2 vUv;',
'void main(){',
'  vec2 circle = (vUv - 0.5) * 2.0;',
'  float d = 1.0 - min(length(circle), 1.0);',
'  d *= d;',
'  gl_FragColor = vec4(force * d, 0.0, 1.0);',
'}'
].join('\n');

var VISCOUS = [
'precision highp float;',
'uniform sampler2D velocity;',
'uniform sampler2D velocity_new;',
'uniform float v, dt;',
'uniform vec2 px;',
'varying vec2 uv;',
'void main(){',
'  vec2 old = texture2D(velocity, uv).xy;',
'  vec2 n0 = texture2D(velocity_new, uv + vec2(px.x*2.0, 0.0)).xy;',
'  vec2 n1 = texture2D(velocity_new, uv - vec2(px.x*2.0, 0.0)).xy;',
'  vec2 n2 = texture2D(velocity_new, uv + vec2(0.0, px.y*2.0)).xy;',
'  vec2 n3 = texture2D(velocity_new, uv - vec2(0.0, px.y*2.0)).xy;',
'  vec2 newv = (4.0 * old + v * dt * (n0 + n1 + n2 + n3)) / (4.0 * (1.0 + v * dt));',
'  gl_FragColor = vec4(newv, 0.0, 1.0);',
'}'
].join('\n');

var DIVERGENCE = [
'precision highp float;',
'uniform sampler2D velocity;',
'uniform float dt;',
'uniform vec2 px;',
'varying vec2 uv;',
'void main(){',
'  float x0 = texture2D(velocity, uv - vec2(px.x, 0.0)).x;',
'  float x1 = texture2D(velocity, uv + vec2(px.x, 0.0)).x;',
'  float y0 = texture2D(velocity, uv - vec2(0.0, px.y)).y;',
'  float y1 = texture2D(velocity, uv + vec2(0.0, px.y)).y;',
'  gl_FragColor = vec4((x1 - x0 + y1 - y0) / 2.0 / dt, 0.0, 0.0, 1.0);',
'}'
].join('\n');

var PRESSURE = [
'precision highp float;',
'uniform sampler2D pressure;',
'uniform sampler2D divergence;',
'uniform vec2 px;',
'varying vec2 uv;',
'void main(){',
'  float p0 = texture2D(pressure, uv + vec2(px.x*2.0, 0.0)).r;',
'  float p1 = texture2D(pressure, uv - vec2(px.x*2.0, 0.0)).r;',
'  float p2 = texture2D(pressure, uv + vec2(0.0, px.y*2.0)).r;',
'  float p3 = texture2D(pressure, uv - vec2(0.0, px.y*2.0)).r;',
'  float div = texture2D(divergence, uv).r;',
'  gl_FragColor = vec4((p0 + p1 + p2 + p3) / 4.0 - div, 0.0, 0.0, 1.0);',
'}'
].join('\n');

var GRAD_SUB = [
'precision highp float;',
'uniform sampler2D pressure;',
'uniform sampler2D velocity;',
'uniform vec2 px;',
'uniform float dt;',
'varying vec2 uv;',
'void main(){',
'  float p0 = texture2D(pressure, uv + vec2(px.x, 0.0)).r;',
'  float p1 = texture2D(pressure, uv - vec2(px.x, 0.0)).r;',
'  float p2 = texture2D(pressure, uv + vec2(0.0, px.y)).r;',
'  float p3 = texture2D(pressure, uv - vec2(0.0, px.y)).r;',
'  vec2 v = texture2D(velocity, uv).xy;',
'  v = v - vec2(p0 - p1, p2 - p3) * 0.5 * dt;',
'  gl_FragColor = vec4(v, 0.0, 1.0);',
'}'
].join('\n');

var DISPLAY = [
'precision highp float;',
'uniform sampler2D velocity;',
'uniform sampler2D palette;',
'uniform vec4 bgColor;',
'varying vec2 uv;',
'void main(){',
'  vec2 vel = texture2D(velocity, uv).xy;',
'  float lenv = clamp(length(vel), 0.0, 1.0) * 0.5;',
'  vec3 c = texture2D(palette, vec2(lenv, 0.5)).rgb;',
'  gl_FragColor = vec4(mix(bgColor.rgb, c, lenv), mix(bgColor.a, 1.0, lenv));',
'}'
].join('\n');

// ─── 初始化 ───
var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.autoClear = false;
renderer.setClearColor(0xffffff, 1);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
wrap.appendChild(renderer.domElement);

// 调色板
var colors = CFG.palette;
var palData = new Uint8Array(colors.length * 4);
colors.forEach(function(hex, i){
var c = new THREE.Color(hex);
palData[4*i]   = Math.round(255 * c.r);
palData[4*i+1] = Math.round(255 * c.g);
palData[4*i+2] = Math.round(255 * c.b);
palData[4*i+3] = 255;
});
var palette = new THREE.DataTexture(palData, colors.length, 1, THREE.RGBAFormat);
palette.magFilter = THREE.LinearFilter;
palette.minFilter = THREE.LinearFilter;
palette.wrapS = THREE.ClampToEdgeWrapping;
palette.wrapT = THREE.ClampToEdgeWrapping;
palette.needsUpdate = true;

// 状态
var simW = 1, simH = 1;
var cellScale = new THREE.Vector2(1, 1);
var fboSize   = new THREE.Vector2(1, 1);
var boundarySpace = new THREE.Vector2(1, 1);
var mouse = {
coords:     new THREE.Vector2(0, 0),
coords_old: new THREE.Vector2(0, 0),
diff:       new THREE.Vector2(0, 0),
};

// Render Targets
var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
var rtOpts = {
type: isIOS ? THREE.HalfFloatType : THREE.FloatType,
depthBuffer: false, stencilBuffer: false,
minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping,
};
var RT = {};
['vel_0','vel_1','vel_visc0','vel_visc1','div','press_0','press_1'].forEach(function(name){
RT[name] = new THREE.WebGLRenderTarget(1, 1, rtOpts);
});

var camera = new THREE.Camera();
var quadGeo = new THREE.PlaneGeometry(2, 2);

function makePass(fragShader, uniforms){
var mat = new THREE.RawShaderMaterial({ vertexShader: VERT, fragmentShader: fragShader, uniforms: uniforms });
var mesh = new THREE.Mesh(quadGeo, mat);
var scene = new THREE.Scene();
scene.add(mesh);
return { scene: scene, mesh: mesh, uniforms: uniforms };
}
function renderPass(pass, output){
pass.mesh.material.uniforms = pass.uniforms;
renderer.setRenderTarget(output || null);
renderer.render(pass.scene, camera);
}

var advect = makePass(ADVECT, {
boundarySpace: { value: cellScale }, px: { value: cellScale }, fboSize: { value: fboSize },
velocity: { value: RT.vel_0.texture }, dt: { value: CFG.dt }
});
var viscous = makePass(VISCOUS, {
boundarySpace: { value: boundarySpace }, px: { value: cellScale },
velocity: { value: RT.vel_1.texture }, velocity_new: { value: RT.vel_visc0.texture },
v: { value: CFG.viscous }, dt: { value: CFG.dt }
});
var divPass = makePass(DIVERGENCE, {
boundarySpace: { value: boundarySpace }, px: { value: cellScale },
velocity: { value: RT.vel_visc0.texture }, dt: { value: CFG.dt }
});
var pressPass = makePass(PRESSURE, {
boundarySpace: { value: boundarySpace }, px: { value: cellScale },
pressure: { value: RT.press_0.texture }, divergence: { value: RT.div.texture }
});
var gradPass = makePass(GRAD_SUB, {
boundarySpace: { value: boundarySpace }, px: { value: cellScale },
pressure: { value: RT.press_0.texture }, velocity: { value: RT.vel_visc0.texture },
dt: { value: CFG.dt }
});

// 鼠标力 Pass
var mouseMat = new THREE.RawShaderMaterial({
vertexShader: MOUSE_V, fragmentShader: MOUSE_F,
blending: THREE.AdditiveBlending, depthWrite: false,
uniforms: {
px: { value: cellScale }, force: { value: new THREE.Vector2(0,0) },
center: { value: new THREE.Vector2(0,0) }, scale: { value: new THREE.Vector2(CFG.cursorSize, CFG.cursorSize) }
}
});
var mouseMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mouseMat);
var mouseScene = new THREE.Scene();
mouseScene.add(mouseMesh);

// 显示 Pass
var displayMat = new THREE.RawShaderMaterial({
vertexShader: VERT, fragmentShader: DISPLAY,
transparent: false, depthWrite: false, depthTest: false,
uniforms: { velocity: { value: RT.vel_0.texture }, palette: { value: palette }, bgColor: { value: new THREE.Vector4(1,1,1,1) } }
});
var displayScene = new THREE.Scene();
displayScene.add(new THREE.Mesh(quadGeo, displayMat));

// ─── Resize（全页 viewport） ───
function resize(){
var w = Math.max(1, window.innerWidth);
var h = Math.max(1, window.innerHeight);
renderer.setSize(w, h, false);
simW = Math.max(1, Math.round(w * CFG.simScale));
simH = Math.max(1, Math.round(h * CFG.simScale));
fboSize.set(simW, simH);
cellScale.set(1/simW, 1/simH);
for(var k in RT) RT[k].setSize(simW, simH);
}
window.addEventListener('resize', resize);
resize();

// ─── 鼠标输入（全页跟踪） ───
function updateMouse(cx, cy){
var nx = cx / window.innerWidth;
var ny = cy / window.innerHeight;
mouse.coords.set(2 * nx - 1, -(2 * ny - 1));
}
window.addEventListener('mousemove', function(e){ updateMouse(e.clientX, e.clientY); });

// ─── 标签页不可见时停帧（省电） ───
var visible = !document.hidden;
document.addEventListener('visibilitychange', function(){
visible = !document.hidden;
if(visible && !rafId) rafId = requestAnimationFrame(frame);
});

// ─── 主循环 ───
var rafId = null;
function frame(){
if(!visible){ rafId = null; return; }

mouse.diff.subVectors(mouse.coords, mouse.coords_old);
mouse.coords_old.copy(mouse.coords);
boundarySpace.copy(cellScale);

// 1. Advection
advect.uniforms.velocity.value = RT.vel_0.texture;
advect.uniforms.fboSize.value = fboSize;
renderPass(advect, RT.vel_1);

// 2. Mouse force
var fx = (mouse.diff.x / 2) * CFG.mouseForce;
var fy = (mouse.diff.y / 2) * CFG.mouseForce;
var cs = CFG.cursorSize * cellScale.x;
var sy = CFG.cursorSize * cellScale.y;
mouseMat.uniforms.force.value.set(fx, fy);
mouseMat.uniforms.center.value.set(
Math.min(Math.max(mouse.coords.x, -1 + cs + 2*cellScale.x), 1 - cs - 2*cellScale.x),
Math.min(Math.max(mouse.coords.y, -1 + sy + 2*cellScale.y), 1 - sy - 2*cellScale.y)
);
mouseMat.uniforms.px.value = cellScale;
renderer.setRenderTarget(RT.vel_1);
renderer.render(mouseScene, camera);

// 3. Viscous
viscous.uniforms.velocity.value = RT.vel_1.texture;
viscous.uniforms.velocity_new.value = RT.vel_1.texture;
renderPass(viscous, RT.vel_visc0);

// 4. Divergence
divPass.uniforms.velocity.value = RT.vel_visc0.texture;
renderPass(divPass, RT.div);

// 5. Pressure (Jacobi ×12)
renderer.setRenderTarget(RT.press_0);
renderer.clear();
var pIn = RT.press_0, pOut = RT.press_1;
for(var i = 0; i < CFG.pressureIter; i++){
pressPass.uniforms.pressure.value = pIn.texture;
renderPass(pressPass, pOut);
var tmp = pIn; pIn = pOut; pOut = tmp;
}

// 6. Gradient subtract
gradPass.uniforms.velocity.value = RT.vel_visc0.texture;
gradPass.uniforms.pressure.value = pIn.texture;
renderPass(gradPass, RT.vel_0);

// 7. Display
displayMat.uniforms.velocity.value = RT.vel_0.texture;
renderer.setRenderTarget(null);
renderer.clear();
renderer.render(displayScene, camera);

rafId = requestAnimationFrame(frame);
}
rafId = requestAnimationFrame(frame);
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
/* ===== 配色变量（改这里即可整体换肤） ===== */
.side-tools{
--st-brand:#2563eb;       /* ★ 品牌主色 */
--st-brand-2:#3b82f6;     /* ★ 品牌辅色（渐变末端） */
--st-brand-text:#0f2c5e;  /* 标题/二维码说明文字色 */
--st-text:#1f2937;        /* 气泡文字色 */
--st-text-3:#6b7280;      /* 次要文字色 */
--st-line:#dbe7f5;        /* 边框色 */
--st-white:#ffffff;
}

/* ===== 工具栏容器 ===== */
.side-tools{
position:fixed;right:18px;top:50%;transform:translateY(-50%);
z-index:9999;display:flex;flex-direction:column;gap:10px;
font-family:"PingFang SC","Microsoft YaHei",system-ui,-apple-system,sans-serif;
}
.side-tool{
position:relative;width:48px;height:48px;border-radius:13px;
background:var(--st-white);border:1px solid var(--st-line);
box-shadow:0 4px 14px rgba(30,58,138,0.10);
display:flex;align-items:center;justify-content:center;
cursor:pointer;transition:all .25s;color:var(--st-brand);
text-decoration:none;
}
.side-tool:hover{
background:linear-gradient(135deg,var(--st-brand) 0%,var(--st-brand-2) 100%);
color:#fff;border-color:transparent;
transform:translateX(-4px);box-shadow:0 8px 20px rgba(37,99,235,0.35);
}
.side-tool svg{width:22px;height:22px}

/* ===== 文字提示气泡 ===== */
.side-tool .tip{
position:absolute;right:58px;top:50%;
transform:translateY(-50%) translateX(8px);
white-space:nowrap;background:#fff;color:var(--st-text);
font-size:13px;padding:7px 13px;border-radius:9px;
border:1px solid var(--st-line);box-shadow:0 4px 14px rgba(30,58,138,0.12);
opacity:0;visibility:hidden;pointer-events:none;transition:all .25s;
}
.side-tool .tip::after{
content:"";position:absolute;right:-6px;top:50%;transform:translateY(-50%);
border:6px solid transparent;border-left-color:#fff;
}
.side-tool:hover .tip{opacity:1;visibility:visible;transform:translateY(-50%) translateX(0)}

/* ===== 微信二维码弹窗 ===== */
.side-tool .qr-popup{
position:absolute;right:58px;top:50%;
transform:translateY(-50%) translateX(8px) scale(.92);
background:#fff;border:1px solid var(--st-line);border-radius:14px;padding:12px;
box-shadow:0 8px 28px rgba(30,58,138,0.18);
opacity:0;visibility:hidden;pointer-events:none;
transition:all .3s;text-align:center;width:168px;
}
.side-tool .qr-popup .qr-img{
width:144px;height:144px;border:1px solid var(--st-line);border-radius:8px;
overflow:hidden;background:#fff;margin:0 auto;
}
.side-tool .qr-popup .qr-img img{width:100%;height:100%;display:block;object-fit:cover}
.side-tool .qr-popup .qr-label{
font-size:12.5px;color:var(--st-brand-text);font-weight:600;margin-top:8px;
}
.side-tool .qr-popup .qr-sub{font-size:11.5px;color:var(--st-text-3);margin-top:2px}
.side-tool:hover .qr-popup{opacity:1;visibility:visible;transform:translateY(-50%) translateX(0) scale(1)}
.side-tool.qr-open .qr-popup{opacity:1;visibility:visible;transform:translateY(-50%) translateX(0) scale(1)}

/* ===== 在线咨询按钮：主行动召唤，常驻品牌色 + 脉冲提示 ===== */
.side-tool.consult-btn{
background:linear-gradient(135deg,var(--st-brand) 0%,var(--st-brand-2) 100%);
color:#fff;border-color:transparent;
box-shadow:0 6px 18px rgba(37,99,235,0.40);
}
.side-tool.consult-btn:hover{
transform:translateX(-4px) scale(1.05);box-shadow:0 10px 26px rgba(37,99,235,0.55);
}
.side-tool.consult-btn .tip{background:var(--st-brand);color:#fff;border-color:transparent}
.side-tool.consult-btn .tip::after{border-left-color:var(--st-brand)}
.side-tool.consult-btn .ring{
position:absolute;inset:0;border-radius:13px;border:2px solid var(--st-brand-2);
pointer-events:none;animation:sidePulse 2.2s ease-out infinite;
}
@keyframes sidePulse{
0%{transform:scale(1);opacity:.6}
70%{transform:scale(1.4);opacity:0}
100%{transform:scale(1.4);opacity:0}
}

/* ===== 回到顶部按钮：默认隐藏，滚动后出现 ===== */
.side-tool.top-btn{opacity:0;visibility:hidden;transform:translateX(20px);transition:all .3s}
.side-tool.top-btn.show{opacity:1;visibility:visible;transform:translateX(0)}

/* ===== 移动端适配 ===== */
@media (max-width:640px){
.side-tools{right:10px;gap:8px}
.side-tool{width:42px;height:42px;border-radius:11px}
.side-tool svg{width:19px;height:19px}
.side-tool .tip{display:none}
}
</style>
