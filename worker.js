// 官网入口收敛：非 www 主机名（apex xomaps.com 等）301 到 www，
// 避免双入口重复内容稀释搜索引擎收录；www 直接透传静态资源。
const CANONICAL_HOST = "www.xomaps.com";

// 旧路径 301 收敛（2026-11-30 官网去微闻化改版）：
// workbuddy-training 页更名 licensing；客户案例整体下线，收敛到服务中心。
const REDIRECTS = {
  "/workbuddy-training.html": "/licensing.html",
  "/cases/": "/services.html",
  "/cases": "/services.html",
  "/case-gac-aion.html": "/services.html",
  "/case-ruqi-mobility.html": "/services.html",
  "/case-yinsheng-pay.html": "/services.html",
  "/case-guangri-elevator.html": "/services.html",
  "/case-guomin-tech.html": "/services.html",
  "/case-dongpeng-ceramics.html": "/services.html",
  "/case-qizhidao.html": "/services.html",
  "/case-china-post-yunnan.html": "/services.html",
  "/case-huajin-ip.html": "/services.html",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== CANONICAL_HOST) {
      return Response.redirect(
        "https://" + CANONICAL_HOST + url.pathname + url.search,
        301,
      );
    }
    const target = REDIRECTS[url.pathname];
    if (target) {
      return Response.redirect(
        "https://" + CANONICAL_HOST + target + url.search,
        301,
      );
    }
    // html_handling=none 关闭了根路径 index.html 的默认映射，这里显式补上
    if (url.pathname === "/") {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url.origin), request),
      );
    }
    return env.ASSETS.fetch(request);
  },
};
