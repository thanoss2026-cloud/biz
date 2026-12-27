/**
 * Çerez onayı + Google Analytics yükleyici
 *
 * - Google Analytics SADECE ziyaretçi "Kabul Et" dedikten sonra yüklenir.
 *   Onay verilmeden hiçbir analitik çerez yazılmaz, Google'a istek gitmez.
 * - Tercih localStorage'da saklanır (CONSENT_KEY). Sürüm değişirse tekrar sorulur.
 * - Footer'a "Çerez Tercihleri" linki eklenir; ziyaretçi kararını her zaman değiştirebilir.
 * - Onay geri çekilirse GA çerezleri silinir ve sayfa yenilenir.
 */
(function () {
    'use strict';

    var GA_ID = 'G-PX1EE3M36Q';
    var CONSENT_KEY = 'biz_cookie_consent';
    var CONSENT_VERSION = 1;

    var TEXT = {
        tr: {
            title: 'Çerez Tercihleri',
            body: 'Sitemizin çalışması için zorunlu çerezleri kullanıyoruz. Ziyaretçi istatistiklerini anlamak için ise Google Analytics çerezlerini yalnızca onayınızla kullanırız.',
            more: 'Gizlilik Politikası',
            accept: 'Kabul Et',
            reject: 'Reddet',
            footer: 'Çerez Tercihleri'
        },
        en: {
            title: 'Cookie Preferences',
            body: 'We use strictly necessary cookies to run this site. Google Analytics cookies, which help us understand visitor statistics, are used only with your consent.',
            more: 'Privacy Policy',
            accept: 'Accept',
            reject: 'Reject',
            footer: 'Cookie Preferences'
        }
    };

    function lang() {
        try { return localStorage.getItem('preferred_lang') === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; }
    }

    function readConsent() {
        try {
            var v = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
            return v && v.version === CONSENT_VERSION ? v : null;
        } catch (e) { return null; }
    }

    function saveConsent(analytics) {
        try {
            localStorage.setItem(CONSENT_KEY, JSON.stringify({
                version: CONSENT_VERSION,
                analytics: !!analytics,
                date: new Date().toISOString()
            }));
        } catch (e) { /* localStorage kapalıysa tercih bu oturumla sınırlı kalır */ }
    }

    var gaLoaded = false;
    function loadAnalytics() {
        if (gaLoaded) return;
        gaLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA_ID);
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    }

    // _ga, _ga_XXXX, _gid gibi Analytics çerezlerini tüm olası domain varyasyonlarında sil
    function deleteAnalyticsCookies() {
        var host = location.hostname;
        var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (/^(_ga|_gid|_gat)/.test(name)) {
                domains.forEach(function (d) {
                    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
                });
            }
        });
    }

    function injectStyles() {
        if (document.getElementById('biz-consent-style')) return;
        var css = '' +
            '#biz-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;' +
            'background:#fff;color:#1d115a;border:2px solid #1d115a;border-radius:2px;padding:22px 24px;' +
            'font-family:Outfit,system-ui,sans-serif;font-weight:300;font-size:16px;line-height:1.5}' +
            '#biz-consent h2{margin:0 0 8px;font-size:20px;font-weight:900;line-height:1.1;color:#1d115a}' +
            '#biz-consent p{margin:0 0 16px}' +
            '#biz-consent a{font-weight:500;text-decoration:underline;text-underline-offset:3px}' +
            '#biz-consent .biz-consent-actions{display:flex;gap:10px;flex-wrap:wrap}' +
            '#biz-consent button{flex:1 1 140px;min-height:46px;padding:10px 16px;border-radius:2px;font:inherit;font-weight:500;color:#1d115a;cursor:pointer}' +
            '#biz-consent .biz-accept{background:#f0b501;border:2px solid #f0b501}' +
            '#biz-consent .biz-reject{background:#fff;border:2px solid #1d115a}' +
            '#biz-consent button:focus-visible,#biz-consent a:focus-visible{outline:3px solid #261578;outline-offset:2px}';
        var st = document.createElement('style');
        st.id = 'biz-consent-style';
        st.textContent = css;
        document.head.appendChild(st);
    }

    function closeBanner() {
        var el = document.getElementById('biz-consent');
        if (el) el.remove();
    }

    function showBanner() {
        if (document.getElementById('biz-consent')) return;
        injectStyles();
        var t = TEXT[lang()];
        var box = document.createElement('div');
        box.id = 'biz-consent';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-live', 'polite');
        box.setAttribute('aria-labelledby', 'biz-consent-title');
        box.setAttribute('aria-describedby', 'biz-consent-body');

        var h = document.createElement('h2');
        h.id = 'biz-consent-title';
        h.textContent = t.title;

        var p = document.createElement('p');
        p.id = 'biz-consent-body';
        p.textContent = t.body + ' ';
        var a = document.createElement('a');
        a.href = lang() === 'en' ? '/privacy-policy#cookies' : '/gizlilik-politikasi#cerezler';
        a.textContent = t.more;
        p.appendChild(a);

        var actions = document.createElement('div');
        actions.className = 'biz-consent-actions';
        // Reddet ve Kabul Et eşit görünürlükte (karanlık desen kullanılmıyor)
        var reject = document.createElement('button');
        reject.type = 'button';
        reject.className = 'biz-reject';
        reject.textContent = t.reject;
        var accept = document.createElement('button');
        accept.type = 'button';
        accept.className = 'biz-accept';
        accept.textContent = t.accept;
        actions.appendChild(reject);
        actions.appendChild(accept);

        box.appendChild(h);
        box.appendChild(p);
        box.appendChild(actions);
        document.body.appendChild(box);

        accept.addEventListener('click', function () { setConsent(true); });
        reject.addEventListener('click', function () { setConsent(false); });
    }

    function setConsent(analytics) {
        var previous = readConsent();
        saveConsent(analytics);
        closeBanner();
        if (analytics) {
            loadAnalytics();
        } else {
            deleteAnalyticsCookies();
            // GA bu sayfada zaten yüklendiyse durdurmanın tek güvenilir yolu sayfayı yenilemek
            if ((previous && previous.analytics) || gaLoaded) location.reload();
        }
    }

    // Footer'a "Çerez Tercihleri" linki ekle (footer'ı olan tüm sayfalarda)
    function addFooterLink() {
        if (document.getElementById('biz-consent-open')) return;
        var list = document.querySelector('.footer-links');
        if (!list) {
            // Link listesi olmayan footer'larda (ör. dahili sayfalar) küçük bir liste oluştur
            var footer = document.querySelector('footer');
            if (!footer) return;
            list = document.createElement('ul');
            list.className = 'footer-links';
            list.style.cssText = 'list-style:none;margin:12px 0 0;padding:0;text-align:center;font-size:13px';
            footer.appendChild(list);
        }
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.id = 'biz-consent-open';
        // Not: "#" kullanılmıyor; script.js'deki yumuşak kaydırma "#" ile querySelector hatası veriyor
        a.href = '#cerez-tercihleri';
        a.setAttribute('role', 'button');
        a.textContent = TEXT[lang()].footer;
        a.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
        li.appendChild(a);
        list.appendChild(li);
    }

    // Diğer scriptlerden de açılabilsin: window.bizCookieSettings()
    window.bizCookieSettings = showBanner;

    function init() {
        var c = readConsent();
        if (c && c.analytics) loadAnalytics();
        if (!c) showBanner();
        addFooterLink();
        // Footer bazı sayfalarda header.html ile birlikte sonradan yüklenebiliyor
        setTimeout(addFooterLink, 1500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
