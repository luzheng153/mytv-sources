// 樱花资源 TVBox JS 爬虫（仅做 UA 伪装，数据直接复用官方 maccms JSON 接口）
// TVBoxOS 的 OkGo 固定使用 okhttp UA，会被 yhzy.cc 的防火墙返回 403，因此用 JS 爬虫自带浏览器 UA 请求。
var BASE = "https://yhzy.cc/api.php/provide/vod/";
var UA = "Mozilla/5.0 (Linux; Android 6.0.1; TVBox) AppleWebKit/537.36";

function get(url) {
    try {
        var res = req(url, {
            headers: {
                "User-Agent": UA,
                "Accept": "application/json,text/plain,*/*"
            },
            timeout: 15000
        });
        if (res && res.content) return res.content;
    } catch (e) {}
    return "";
}

function init(cfg) {}

function home(filter) {
    return get(BASE + "?ac=list");
}

function category(tid, pg, filter, extend) {
    return get(BASE + "?ac=detail&t=" + tid + "&pg=" + pg);
}

function detail(id) {
    return get(BASE + "?ac=detail&ids=" + id);
}

function search(wd, quick) {
    return get(BASE + "?ac=detail&wd=" + encodeURIComponent(wd));
}

function play(flag, id, flags) {
    return JSON.stringify({
        parse: 0,
        playUrl: "",
        url: id,
        header: { "User-Agent": UA }
    });
}

function __jsEvalReturn() {
    return {
        init: init,
        home: home,
        category: category,
        detail: detail,
        search: search,
        play: play
    };
}