document.addEventListener('DOMContentLoaded', async () => {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        try {
            const res = await fetch('header.html');
            const html = await res.text();
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = html;
            while(tempDiv.firstChild) {
                headerPlaceholder.parentNode.insertBefore(tempDiv.firstChild, headerPlaceholder);
            }
            headerPlaceholder.remove();
        } catch(e) {
            console.error('Error loading header:', e);
        }
    }

    const header = document.getElementById('header');
    const reveals = document.querySelectorAll('.reveal');

    // --- Mobil menü (hamburger) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        const setMenu = (open) => {
            navLinks.classList.toggle('active', open);
            menuToggle.classList.toggle('open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
        };
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setMenu(!navLinks.classList.contains('active'));
        });
        // Link seçilince, dışarı tıklanınca veya Escape ile kapat
        navLinks.addEventListener('click', (e) => {
            const a = e.target.closest('a');
            if (a && a.getAttribute('href') !== '#') setMenu(false);
        });
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) { setMenu(false); menuToggle.focus(); }
        });
        // Masaüstü genişliğine geçilirse menüyü sıfırla
        window.matchMedia('(min-width: 992px)').addEventListener('change', (mq) => { if (mq.matches) setMenu(false); });
        // "Ürünlerimiz" gibi alt menü başlıkları (href="#") sayfayı yukarı kaydırmasın
        navLinks.querySelectorAll('li.dropdown > a[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
    }

    // Header scroll background and position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 38) { // Top bar height
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    reveals.forEach(el => revealObserver.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('.nav-links a[href^="#"], .hero-btns a[href^="#"], .footer-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Açık olan sayfayı menüde işaretle
    const markCurrentPage = () => {
        const current = window.location.pathname.replace(/^\//, '').replace(/\.html$/, '') || 'anasayfa';
        document.querySelectorAll('.nav-links > li > a:not(.btn)').forEach(a => {
            const route = routeMap[a.getAttribute('href')];
            const here = routeMap[current === 'index' ? 'anasayfa' : current];
            if (route && here && route.tr === here.tr) a.setAttribute('aria-current', 'page');
        });
    };

    // --- URL Routing Map ---
    const routeMap = {
        "anasayfa": { tr: "anasayfa", en: "home" },
        "home": { tr: "anasayfa", en: "home" },
        "hizmetler": { tr: "hizmetler", en: "services" },
        "services": { tr: "hizmetler", en: "services" },
        "hakkimizda": { tr: "hakkimizda", en: "about-us" },
        "about-us": { tr: "hakkimizda", en: "about-us" },
        "iletisim": { tr: "iletisim", en: "contact" },
        "contact": { tr: "iletisim", en: "contact" },
        "kullanim-kosullari": { tr: "kullanim-kosullari", en: "terms-of-use" },
        "terms-of-use": { tr: "kullanim-kosullari", en: "terms-of-use" },
        "gizlilik-politikasi": { tr: "gizlilik-politikasi", en: "privacy-policy" },
        "privacy-policy": { tr: "gizlilik-politikasi", en: "privacy-policy" },
        "kvkk": { tr: "kvkk", en: "gdpr" },
        "gdpr": { tr: "kvkk", en: "gdpr" },
        "sosyal-medya-yonetimi": { tr: "sosyal-medya-yonetimi", en: "social-media-intelligence" },
        "social-media-intelligence": { tr: "sosyal-medya-yonetimi", en: "social-media-intelligence" }
    };

    // --- Multi-Language Support & Cloud Dynamic Content ---
    const defaultTranslations = {
        tr: {
            title: "BIZ IT Works | Web, Mobil & Yapay Zeka Çözümleri",
            meta_description: "BIZ IT Works helps businesses accelerate digital transformation with AI solutions, custom software development, workflow automation, cloud services, cybersecurity, managed IT services and expert outsourcing.",
            meta_keywords: "yazılım outsourcing, yazılım kiralama, web geliştirme, mobil uygulama, yapay zeka, kurumsal yazılım",
            nav_home: "Ana Sayfa",
            nav_products: "Ürünlerimiz <i class=\"fas fa-chevron-down\" style=\"font-size: 0.7rem; margin-left: 3px;\"></i>",
            nav_products_plain: "Ürünlerimiz",
            nav_smi: "Sosyal Medya Yönetimi",
            nav_careers: "Kariyer",
            slide_1_subtitle: "Kurumsal Çözümler",
            slide_1_title: "<span lang=\"en\">Outsourcing</span> &amp; Kaynak Yönetimi",
            slide_1_text: "Projelerinize uygun yetenekleri esnek ve ölçeklenebilir BT kaynağı modelleriyle sağlıyoruz.",
            slide_2_subtitle: "Geleceğin Teknolojisi",
            slide_2_title: "Yapay Zeka (AI)",
            slide_2_text: "Üretken yapay zeka ve makine öğrenimiyle süreçlerinizi otomatikleştirin, verimliliği artırın.",
            slide_3_subtitle: "Kusursuz Deneyim",
            slide_3_title: "Dijital Deneyim Platformu (DXP)",
            slide_3_text: "Müşterilerinize her temas noktasında kişiselleştirilmiş ve bütünleşik dijital deneyimler sunun.",
            slide_btn: "İncele",
            slide_prev: "Önceki slayt",
            slide_next: "Sonraki slayt",
            stat_satisfaction_val: "%98",
            references_title: "Referanslarımız",
            references_subtitle: "Güvenilir iş ortaklarımızla birlikte büyüyoruz.",
            value_1_title: "Çeviklik",
            value_1_p: "Değişen pazar koşullarına ve müşteri gereksinimlerine hızla uyum sağlıyoruz. Çevik (Agile) çalışma prensiplerimiz sayesinde projelerde maksimum verimlilik sunuyoruz.",
            value_2_title: "Şeffaflık",
            value_2_p: "Süreçlerimizin her adımında müşterilerimizle açık ve sürekli bir iletişim halindeyiz. Raporlamalarımız ve ilerleme takip araçlarımız her zaman erişilebilirdir.",
            value_3_title: "Kalite",
            value_3_p: "Yalnızca çalışan yazılım değil; test edilmiş, güvenli, temiz ve kolay ölçeklenebilir kod mimarisi üretiyoruz. Küresel standartları benimsiyoruz.",
            smi_page_title: "Sosyal Medya Yönetimi ve Analizi",
            smi_title: "Algıyı İzliyor, Yönetiyor, Güçlendiriyoruz",
            smi_subtitle: "İzleme, analiz, müdahale ve raporlamayı tek platformda, SMI-Biz'de buluşturuyoruz.",
            smi_1_title: "Monitoring & Erken Uyarı",
            smi_1_p: "Tüm dijital kanallarda 7/24 marka takibi; olumlu/olumsuz içerikler ayrıştırılır, riskli sinyaller erken tespit edilir.",
            smi_2_title: "Social Listening",
            smi_2_p: "AI destekli analitik (Talkwalker): geniş dijital kapsam, rakip analizi, Share of Voice ve sentiment kıyaslaması.",
            smi_3_title: "Influencer Marketing",
            smi_3_p: "Nano ve mikro influencer'larla yüksek etkileşim; arkadaş tavsiyesi etkisi, güven ve daha iyi ROI.",
            smi_4_title: "Kriz Yönetimi",
            smi_4_p: "15 dk'da ilk müdahale; eskalasyon matrisi, onaylı mesaj şablonları ve pozitif yorumla dengeleme.",
            smi_5_title: "Moderasyon & Topluluk",
            smi_5_p: "Empatik, marka tonuna uygun iletişimle hızlı geri dönüş; negatif algıyı sadakate dönüştürme.",
            smi_6_title: "Seeding",
            smi_6_p: "Doğru mesajı doğru platformlarda doğal kullanıcı diliyle yayma; bilinirlik, güven ve karar etkisi.",
            smi_stat_1: "<span>15 dk</span> ilk yanıt, 24 saatte tam çözüm (SLA)",
            smi_stat_2: "<span>%70+</span> nano & mikro influencer",
            smi_stat_3: "<span>10.000+</span> aktif profil havuzu",
            smi_stat_4: "<span>7/24</span> AI destekli izleme",
            nav_services: "Hizmetler",
            nav_about: "Hakkımızda",
            nav_contact: "İletişim",
            btn_get_quote: "Teklif Al",
            hero_ghost: "OUTSOURCING",
            hero_title: 'Geleceğin Teknolojilerini <br><span class="gradient-text">Birlikte İnşa Edelim</span>',
            hero_subtitle: "Kurumsal ihtiyaçlarınıza özel, ölçeklenebilir ve yüksek performanslı yazılım ekipleriyle işinizi dijital dünyada bir adım öne taşıyın.",
            btn_view_services: "Hizmetlerimizi İnceleyin",
            btn_know_us: "Bizi Tanıyın",
            stat_experts: "Uzman Geliştirici",
            stat_projects: "Tamamlanan Proje",
            stat_experience: "Yıllık Tecrübe",
            stat_satisfaction: "Müşteri Memnuniyeti",
            services_title: "Uzmanlık Alanlarımız",
            services_subtitle: "En son teknolojileri kullanarak iş süreçlerinizi optimize eden çözümler sunuyoruz.",
            service_1_title: "Web & Mobil Geliştirme",
            service_1_desc: "Modern, responsive ve kullanıcı odaklı web ve mobil uygulamalar geliştiriyoruz.",
            service_2_title: "Yapay Zeka & AI",
            service_2_desc: "Veri analitiği ve yapay zeka çözümleri ile iş kararlarınızı veriye dayalı hale getirin.",
            service_3_title: "Bulut & DevOps",
            service_3_desc: "Güvenli, ölçeklenebilir bulut altyapıları ve sürekli entegrasyon süreçleri kuruyoruz.",
            about_title: 'Neden <span class="gradient-text">BIZ IT Works</span>?',
            about_desc: "Yazılım outsourcing sadece kod yazmak değildir; doğru iş ortağını bulmaktır. BIZ IT Works olarak, projelerinize sadece iş gücü değil, vizyon ve teknik derinlik katıyoruz.",
            feature_1: '<i class="fas fa-check-circle"></i> Çevik (Agile) Metodoloji',
            feature_2: '<i class="fas fa-check-circle"></i> Küresel Kalite Standartları',
            feature_3: '<i class="fas fa-check-circle"></i> Şeffaf İletişim & Süreç Takibi',
            feature_4: '<i class="fas fa-check-circle"></i> Esnek Ekip Yapılandırması',
            about_quote: '"Teknoloji ile iş dünyasını birleştiriyoruz."',
            contact_title: "Hemen Başlayalım",
            contact_subtitle: "Projenizi anlatın, size en uygun ekibi ve stratejiyi birlikte belirleyelim.",
            label_contact_email: "E-posta:",
            contact_email_val: "info@bizitworks.com",
            label_contact_phone: "Telefon:",
            contact_phone_val: "02162256651",
            label_contact_address: "Adres:",
            contact_address_val: "Küçükbakkalköy Mah. Yüksel Sok. No:10 Workinton\nAtaşehir – İstanbul",
            form_name: "Adınız Soyadınız",
            form_email: "E-posta Adresiniz",
            form_message: "Mesajınız",
            btn_send: "Gönder",
            form_sending: "Gönderiliyor...",
            form_success: "Mesajınız başarıyla gönderildi! Sizinle en kısa sürede iletişime geçeceğiz.",
            form_kvkk_note: "Kişisel verilerinizin nasıl işlendiğini <a href=\"kvkk\" style=\"color: inherit; text-decoration: underline;\">KVKK Aydınlatma Metni</a>'nde bulabilirsiniz.",
            form_error: "Mesajınız şu anda gönderilemedi. Lütfen tekrar deneyin veya bize doğrudan e-posta gönderin:",
            footer_copy: "© 2026 BIZ IT Works. Tüm hakları saklıdır.",
            footer_terms: "Kullanım Koşulları",
            footer_privacy: "Gizlilik Politikası",
            footer_kvkk: "KVKK Aydınlatma Metni",
            // Subpages TR
            nav_kvkk: "KVKK",
            nav_privacy: "Gizlilik Politikası",
            nav_terms: "Kullanım Koşulları",
            sub_about_title: "Hakkımızda",
            sub_about_subtitle: "Teknoloji ortağınız olarak hikayemiz, vizyonumuz ve değerlerimiz.",
            sub_about_hero_p: "BIZ IT Works olarak, işletmelerin teknolojik dönüşümlerini hızlandırmak için yenilikçi, sürdürülebilir ve yüksek performanslı yazılım outsourcing çözümleri sunuyoruz.",
            sub_about_values_title: "Değerlerimiz",
            sub_about_vision_title: "Vizyonumuz",
            sub_about_vision_p: "Yazılım outsourcing alanında küresel düzeyde güvenilir, inovatif ve değer yaratan bir lider olmak.",
            sub_about_mission_title: "Misyonumuz",
            sub_about_mission_p: "Müşterilerimizin iş süreçlerini optimize etmek, rekabet güçlerini artırmak ve en yüksek standartlarda teknik uzmanlığı çevik bir şekilde sunmak.",
            sub_services_title: "Hizmetlerimiz",
            sub_services_subtitle: "Endüstri standartlarında modern ve ölçeklenebilir yazılım çözümleri.",
            sub_services_hero_p: "İş hedeflerinize ulaşmanız için özel olarak tasarlanmış geniş teknik yelpazemiz ve esnek outsourcing modellerimiz.",
            sub_services_item1_title: "Dış Kaynak ve Operasyon Yönetimi",
            sub_services_item1_p: "İşletmelerin değişen ihtiyaçlarına hızlı yanıt verebilmesi için uzman kaynakları, süreçleri ve operasyonları etkin şekilde yönetiyoruz. Yazılım geliştirme, teknik destek, operasyon yönetimi, proje ekipleri ve iş süreçleri alanlarında esnek dış kaynak çözümleri sunuyoruz.\nDoğru yeteneklerin doğru projelerde konumlandırılmasıyla maliyetleri optimize ederken operasyonel verimliliği artırıyor, kurumların büyüme hedeflerine odaklanmasını sağlıyoruz.",
            sub_services_item2_title: "Anahtar Teslim Teknoloji Projeleri",
            sub_services_item2_p: "İhtiyaç analizinden canlı kullanıma kadar tüm proje yaşam döngüsünü uçtan uca yönetiyoruz. Analiz, tasarım, geliştirme, test, entegrasyon ve destek süreçlerini tek bir çatı altında sunarak projelerin zamanında ve bütçe dahilinde tamamlanmasını sağlıyoruz.\nHer projede ölçülebilir iş sonuçları üretmeye ve sürdürülebilir çözümler geliştirmeye odaklanıyoruz.",
            sub_services_item3_title: "Yönetilen BT Hizmetleri (MSP)",
            sub_services_item3_p: "Bilgi teknolojileri altyapılarınızı proaktif olarak yönetiyor, izliyor ve sürekli geliştiriyoruz. Sunucu yönetimi, kullanıcı desteği, güvenlik izleme, sistem bakımı ve bulut operasyonları gibi kritik hizmetleri uzman ekiplerimizle yürütüyoruz.\nYönetilen hizmet yaklaşımımız sayesinde işletmeler BT operasyonlarını güvenle dış kaynak olarak yönetebilirken kendi ekiplerini stratejik iş hedeflerine yönlendirebilir.",
            sub_services_item4_title: "Dijital Dönüşüm Çözümleri",
            sub_services_item4_p: "Dijital dönüşüm yolculuğunuzda iş süreçlerinizi modern teknolojilerle yeniden tasarlıyoruz. Verimliliği artıran, maliyetleri azaltan ve kullanıcı deneyimini iyileştiren dijital platformlar geliştiriyoruz.\nKurumsal uygulamalar, web ve mobil çözümler, otomasyon sistemleri ve veri odaklı teknolojilerle işletmelerin geleceğe hazırlanmasına destek oluyoruz.",
            sub_services_item5_title: "Finansal Teknoloji Çözümleri",
            sub_services_item5_p: "Finans sektörünün ihtiyaçlarına yönelik güvenli, ölçeklenebilir ve regülasyonlara uyumlu teknolojik çözümler geliştiriyoruz. Dijital ödeme sistemleri, finansal entegrasyonlar, müşteri doğrulama süreçleri ve finansal operasyon platformları alanlarında uzmanlık sunuyoruz.\nKuruluşların finansal süreçlerini hızlandırırken güvenlik ve mevzuat uyumluluğunu ön planda tutuyoruz.",
            sub_services_item6_title: "Yapay Zekâ Çözümleri",
            sub_services_item6_p: "Veriyi anlamlı içgörülere dönüştüren yapay zekâ çözümleri geliştiriyoruz. İş süreçlerinin otomasyonu, tahmine dayalı analizler, karar destek sistemleri ve akıllı uygulamalarla kurumların operasyonel verimliliğini artırıyoruz.\nYapay zekâyı yalnızca teknoloji değil, iş sonuçları üreten stratejik bir dönüşüm aracı olarak ele alıyoruz.",
            sub_services_item7_title: "Agentic AI ve Üretken Yapay Zekâ Çözümleri",
            sub_services_item7_p: "Yeni nesil yapay zekâ teknolojileriyle çalışan dijital iş gücü oluşturuyoruz. Otonom görev yönetimi gerçekleştiren AI Agent'lar, kurumsal bilgi yönetimi sistemleri, akıllı asistanlar ve üretken yapay zekâ çözümleri geliştiriyoruz.\nKurumların bilgiye erişimini hızlandıran, süreçleri otomatikleştiren ve çalışan verimliliğini artıran yenilikçi çözümler sunuyoruz.",
            sub_services_item8_title: "Siber Güvenlik ve Risk Yönetimi",
            sub_services_item8_p: "Dijital varlıklarınızı gelişmiş siber tehditlere karşı korumak için kapsamlı güvenlik hizmetleri sunuyoruz. Risk analizleri, güvenlik değerlendirmeleri, güvenlik operasyonları, uyumluluk çalışmaları ve olay müdahale süreçlerini yönetiyoruz.\nSiber güvenliği yalnızca bir teknoloji yatırımı değil, kurumsal sürdürülebilirliğin temel unsurlarından biri olarak görüyoruz.",
            sub_services_item9_title: "Bulut ve Altyapı Hizmetleri",
            sub_services_item9_p: "Bulut teknolojileri sayesinde işletmelerin daha esnek, güvenli ve ölçeklenebilir altyapılara sahip olmasını sağlıyoruz. Bulut geçiş projeleri, mimari tasarım, operasyon yönetimi ve güvenlik çözümleriyle kurumların dijital altyapılarını modernize ediyoruz.\nMicrosoft Azure, AWS ve Google Cloud platformlarında uzman çözümler sunuyoruz.",
            sub_services_item10_title: "Sosyal Medya ve Dijital İletişim Yönetimi",
            sub_services_item10_p: "Markaların dijital dünyadaki görünürlüğünü artırmak için stratejik sosyal medya yönetimi hizmetleri sunuyoruz. İçerik planlama, içerik üretimi, topluluk yönetimi, reklam kampanyaları ve performans analizleriyle markaların hedef kitleleriyle daha güçlü bağlar kurmasını sağlıyoruz.\nVeri odaklı yaklaşımımız sayesinde dijital yatırımların ölçülebilir sonuçlar üretmesine katkı sağlıyoruz.",
            sub_services_item11_title: "İş Süreçleri ve İş Akışı Yönetimi",
            sub_services_item11_p: "Kurumların operasyonel süreçlerini dijitalleştirerek daha hızlı, izlenebilir ve verimli hale getiriyoruz. Talep, onay, satın alma, insan kaynakları, bilgi teknolojileri ve operasyon süreçlerini merkezi platformlar üzerinden yönetilebilir hale getiriyoruz.\nİş akışlarının otomatikleştirilmesi sayesinde hata oranlarını azaltırken süreç performansını artırıyoruz.",
            sub_services_item12_title: "Proje ve Program Yönetimi",
            sub_services_item12_p: "Karmaşık projelerin planlama, yürütme ve kontrol süreçlerini uluslararası standartlar doğrultusunda yönetiyoruz. Proje yönetim ofisi (PMO) kurulumu, kaynak planlama, risk yönetimi ve performans takibi konularında uzman destek sağlıyoruz.\nProjelerin stratejik hedeflerle uyumlu ilerlemesini sağlayarak yatırım değerini artırıyoruz.",
            sub_services_item13_title: "Proje Portföy Yönetimi (PPM)",
            sub_services_item13_p: "Kuruluşların tüm proje ve yatırım portföylerini merkezi olarak yönetmesine yardımcı oluyoruz. Önceliklendirme, kapasite planlama, bütçe kontrolü ve performans takibi süreçlerini tek bir yapı altında birleştiriyoruz.\nPPM yaklaşımı sayesinde yöneticiler daha doğru kararlar alabilir ve kaynaklarını en yüksek değeri yaratacak projelere yönlendirebilir.",
            sub_services_item14_title: "CRM ve Müşteri Deneyimi Çözümleri",
            sub_services_item14_p: "Müşteri ilişkilerini güçlendiren ve satış süreçlerini optimize eden CRM çözümleri sunuyoruz. Satış, pazarlama ve müşteri hizmetleri ekiplerini ortak bir platform üzerinde buluşturarak müşteri deneyimini iyileştiriyoruz.\nKurumsal CRM dönüşüm projelerinde analizden uygulamaya kadar uçtan uca destek sağlıyoruz.",
            sub_services_item15_title: "Telekomünikasyon ve OSS/BSS Çözümleri",
            sub_services_item15_p: "Telekomünikasyon sektörüne özel operasyon ve iş destek sistemleri geliştiriyoruz. Müşteri yönetimi, servis aktivasyonu, faturalandırma, ağ operasyonları ve performans yönetimi alanlarında ölçeklenebilir çözümler sunuyoruz.\nOperatörler, servis sağlayıcılar ve teknoloji şirketleri için yüksek hacimli ve kritik operasyonları destekleyen modern platformlar tasarlıyoruz.",
            sub_services_item16_title: "BizITWorks Yaklaşımı",
            sub_services_item16_p: "BizITWorks olarak teknoloji, operasyon ve iş süreçlerini tek çatı altında birleştiriyor; kurumların dijital dönüşüm yolculuğunda güvenilir iş ortağı olarak konumlanıyoruz. Uzman ekiplerimiz ve sektör deneyimimizle işletmelerin verimliliklerini artırmalarına, maliyetlerini optimize etmelerine ve sürdürülebilir büyüme sağlamalarına destek oluyoruz.",
            sub_contact_title: "İletişim",
            sub_contact_subtitle: "Bizimle iletişime geçin, fikirlerinizi hayata geçirelim.",
            sub_contact_hero_p: "Sorularınız, iş ortaklığı talepleriniz ve teklif almak için bizimle dilediğiniz kanal üzerinden irtibat kurabilirsiniz.",
            sub_contact_form_title: "Bize Mesaj Gönderin",
            sub_contact_info_title: "İletişim Bilgileri",
            sub_kvkk_title: "KVKK Aydınlatma Metni",
            sub_kvkk_subtitle: "Kişisel verilerinizin korunması ve işlenmesi hakkında bilgilendirme.",
            sub_privacy_title: "Gizlilik Politikası",
            sub_privacy_subtitle: "Web sitemizi kullanırken toplanan verileriniz ve gizlilik haklarınız.",
            sub_terms_title: "Kullanım Koşulları",
            sub_terms_subtitle: "bizitworks.com web sitesi kullanım şartları ve yasal sorumluluklar."
        },
        en: {
            // ENGLISH TRANSLATIONS (Identical structure to TR)
            title: "BIZ IT Works | Web, Mobile & AI Solutions",
            meta_description: "BIZ IT Works helps businesses accelerate digital transformation with AI solutions, custom software development, workflow automation, cloud services, cybersecurity, managed IT services and expert outsourcing.",
            meta_keywords: "software outsourcing, staff augmentation, web development, mobile app, artificial intelligence, enterprise software",
            nav_home: "Home",
            nav_products: "Products <i class=\"fas fa-chevron-down\" style=\"font-size: 0.7rem; margin-left: 3px;\"></i>",
            nav_products_plain: "Products",
            nav_smi: "Social Media Management",
            nav_careers: "Careers",
            slide_1_subtitle: "Enterprise Solutions",
            slide_1_title: "Outsourcing &amp; Resource Management",
            slide_1_text: "We provide the right talent for your projects with flexible, scalable IT resourcing models.",
            slide_2_subtitle: "Technology of the Future",
            slide_2_title: "Artificial Intelligence",
            slide_2_text: "Automate your processes and increase efficiency with generative AI and machine learning.",
            slide_3_subtitle: "Seamless Experience",
            slide_3_title: "Digital Experience Platform (DXP)",
            slide_3_text: "Offer your customers personalized, integrated digital experiences at every touchpoint.",
            slide_btn: "Explore",
            slide_prev: "Previous slide",
            slide_next: "Next slide",
            stat_satisfaction_val: "98%",
            references_title: "Our References",
            references_subtitle: "We grow together with our trusted business partners.",
            value_1_title: "Agility",
            value_1_p: "We adapt quickly to changing market conditions and customer requirements. Our agile working principles let us deliver maximum efficiency in projects.",
            value_2_title: "Transparency",
            value_2_p: "We communicate openly and continuously with our customers at every step of our processes. Our reports and progress tracking tools are always accessible.",
            value_3_title: "Quality",
            value_3_p: "We produce not just working software, but a tested, secure, clean and easily scalable code architecture. We adopt global standards.",
            smi_page_title: "Social Media Management and Analytics",
            smi_title: "We Monitor, Manage and Strengthen Perception",
            smi_subtitle: "We bring monitoring, analysis, response and reporting together on one platform: SMI-Biz.",
            smi_1_title: "Monitoring & Early Warning",
            smi_1_p: "24/7 brand monitoring across all digital channels; positive and negative content is separated and risk signals are detected early.",
            smi_2_title: "Social Listening",
            smi_2_p: "AI-powered analytics (Talkwalker): broad digital coverage, competitor analysis, share of voice and sentiment comparison.",
            smi_3_title: "Influencer Marketing",
            smi_3_p: "High engagement with nano and micro influencers; the effect of a friend's recommendation, trust and better ROI.",
            smi_4_title: "Crisis Management",
            smi_4_p: "First response within 15 minutes; escalation matrix, approved message templates and balancing with positive comments.",
            smi_5_title: "Moderation & Community",
            smi_5_p: "Fast replies with empathetic, on-brand communication; turning negative perception into loyalty.",
            smi_6_title: "Seeding",
            smi_6_p: "Spreading the right message on the right platforms in natural user language; impact on awareness, trust and decisions.",
            smi_stat_1: "<span>15 min</span> first response, full resolution in 24 hours (SLA)",
            smi_stat_2: "<span>70%+</span> nano & micro influencers",
            smi_stat_3: "<span>10,000+</span> active profile pool",
            smi_stat_4: "<span>24/7</span> AI-powered monitoring",
            feature_1: "<i class=\"fas fa-check-circle\"></i> Agile Methodology",
            feature_2: "<i class=\"fas fa-check-circle\"></i> Global Quality Standards",
            feature_3: "<i class=\"fas fa-check-circle\"></i> Transparent Communication & Process Tracking",
            feature_4: "<i class=\"fas fa-check-circle\"></i> Flexible Team Structure",
            nav_services: "Services",
            nav_about: "About Us",
            nav_contact: "Contact",
            btn_get_quote: "Get Quote",
            hero_ghost: "TECHNOLOGY",
            hero_title: 'Let\'s Build the <br><span class="gradient-text">Future Together</span>',
            hero_subtitle: "Take your business a step forward in the digital world with scalable and high-performance software teams tailored to your corporate needs.",
            btn_view_services: "Explore Services",
            btn_know_us: "Get to Know Us",
            stat_experts: "Expert Developers",
            stat_projects: "Completed Projects",
            stat_experience: "Years of Experience",
            stat_satisfaction: "Client Satisfaction",
            services_title: "Our Areas of Expertise",
            services_subtitle: "We offer solutions that optimize your business processes using the latest technologies.",
            service_1_title: "Web & Mobile Development",
            service_1_desc: "We develop modern, responsive, and user-oriented web and mobile applications.",
            service_2_title: "Artificial Intelligence",
            service_2_desc: "Make your business decisions data-driven with data analytics and AI solutions.",
            service_3_title: "Cloud & DevOps",
            service_3_desc: "We build secure, scalable cloud infrastructures and continuous integration processes.",
            about_title: 'Why <span class="gradient-text">BIZ IT Works</span>?',
            about_desc: "Software outsourcing is not just about writing code; it's about finding the right business partner. At BIZ IT Works, we add vision and technical depth to your projects, not just labor.",
            about_quote: '"We bridge technology and the business world."',
            contact_title: "Let's Get Started",
            contact_subtitle: "Tell us about your project, let's define the best team and strategy together.",
            label_contact_email: "Email:",
            contact_email_val: "info@bizitworks.com",
            label_contact_phone: "Phone:",
            contact_phone_val: "+90 216 225 66 51",
            label_contact_address: "Address:",
            contact_address_val: "Küçükbakkalköy Mah. Yüksel Sok. No:10 Workinton\nAtaşehir – Istanbul",
            form_name: "Your Name & Surname",
            form_email: "Your Email Address",
            form_message: "Your Message",
            btn_send: "Send",
            form_sending: "Sending...",
            form_success: "Your message has been sent successfully! We will get in touch with you shortly.",
            form_kvkk_note: "You can find out how your personal data is processed in our <a href=\"gdpr\" style=\"color: inherit; text-decoration: underline;\">Privacy Notice</a>.",
            form_error: "Your message could not be sent right now. Please try again or email us directly:",
            footer_copy: "© 2026 BIZ IT Works. All rights reserved.",
            footer_terms: "Terms of Use",
            footer_privacy: "Privacy Policy",
            footer_kvkk: "GDPR Information",
            // Subpages EN
            nav_kvkk: "GDPR",
            nav_privacy: "Privacy Policy",
            nav_terms: "Terms of Use",
            sub_about_title: "About Us",
            sub_about_subtitle: "Our story, vision, and core values as your technology partner.",
            sub_about_hero_p: "At BIZ IT Works, we provide innovative, sustainable, and high-performance software outsourcing solutions to accelerate the technological transformation of businesses.",
            sub_about_values_title: "Our Values",
            sub_about_vision_title: "Our Vision",
            sub_about_vision_p: "To be a globally trusted, innovative, and value-creating leader in the software outsourcing industry.",
            sub_about_mission_title: "Our Mission",
            sub_about_mission_p: "To optimize our clients' business processes, increase their competitiveness, and deliver technical expertise at the highest standards with agility.",
            sub_services_title: "Our Services",
            sub_services_subtitle: "Modern and scalable software solutions aligned with industry standards.",
            sub_services_hero_p: "Our wide technical stack and flexible outsourcing models specifically tailored to achieve your business goals.",
            sub_services_item1_title: "Outsourcing and Operations Management",
            sub_services_item1_p: "We manage expert resources, processes and operations effectively so that businesses can respond quickly to changing needs. We offer flexible outsourcing solutions in software development, technical support, operations management, project teams and business processes.\nBy placing the right talent on the right projects, we optimize costs, increase operational efficiency and let organizations focus on their growth goals.",
            sub_services_item2_title: "Turnkey Technology Projects",
            sub_services_item2_p: "We manage the entire project life cycle end to end, from needs analysis to go-live. By bringing analysis, design, development, testing, integration and support together under one roof, we ensure projects are completed on time and within budget.\nIn every project, we focus on producing measurable business results and developing sustainable solutions.",
            sub_services_item3_title: "Managed IT Services (MSP)",
            sub_services_item3_p: "We proactively manage, monitor and continuously improve your IT infrastructure. Our expert teams run critical services such as server management, user support, security monitoring, system maintenance and cloud operations.\nWith our managed services approach, businesses can confidently outsource their IT operations while directing their own teams to strategic business goals.",
            sub_services_item4_title: "Digital Transformation Solutions",
            sub_services_item4_p: "We redesign your business processes with modern technologies on your digital transformation journey. We develop digital platforms that increase efficiency, reduce costs and improve the user experience.\nWith enterprise applications, web and mobile solutions, automation systems and data-driven technologies, we help businesses prepare for the future.",
            sub_services_item5_title: "Financial Technology Solutions",
            sub_services_item5_p: "We develop secure, scalable and regulation-compliant technology solutions for the needs of the financial sector. We offer expertise in digital payment systems, financial integrations, customer verification processes and financial operations platforms.\nWe speed up organizations' financial processes while keeping security and regulatory compliance at the forefront.",
            sub_services_item6_title: "Artificial Intelligence Solutions",
            sub_services_item6_p: "We develop AI solutions that turn data into meaningful insights. We increase organizations' operational efficiency with business process automation, predictive analytics, decision support systems and smart applications.\nWe treat AI not merely as a technology, but as a strategic transformation tool that delivers business results.",
            sub_services_item7_title: "Agentic AI and Generative AI Solutions",
            sub_services_item7_p: "We build a digital workforce powered by next-generation AI technologies. We develop AI agents that manage tasks autonomously, enterprise knowledge management systems, smart assistants and generative AI solutions.\nWe offer innovative solutions that speed up access to information, automate processes and increase employee productivity.",
            sub_services_item8_title: "Cybersecurity and Risk Management",
            sub_services_item8_p: "We provide comprehensive security services to protect your digital assets against advanced cyber threats. We manage risk analyses, security assessments, security operations, compliance work and incident response processes.\nWe see cybersecurity not just as a technology investment, but as one of the foundations of corporate sustainability.",
            sub_services_item9_title: "Cloud and Infrastructure Services",
            sub_services_item9_p: "We help businesses achieve more flexible, secure and scalable infrastructures through cloud technologies. We modernize organizations' digital infrastructures with cloud migration projects, architectural design, operations management and security solutions.\nWe offer expert solutions on Microsoft Azure, AWS and Google Cloud.",
            sub_services_item10_title: "Social Media and Digital Communications Management",
            sub_services_item10_p: "We offer strategic social media management services to increase brands' visibility in the digital world. With content planning, content production, community management, advertising campaigns and performance analysis, we help brands build stronger bonds with their target audiences.\nOur data-driven approach helps digital investments produce measurable results.",
            sub_services_item11_title: "Business Process and Workflow Management",
            sub_services_item11_p: "We digitize organizations' operational processes to make them faster, traceable and more efficient. We make request, approval, purchasing, human resources, IT and operations processes manageable through central platforms.\nBy automating workflows, we reduce error rates while improving process performance.",
            sub_services_item12_title: "Project and Program Management",
            sub_services_item12_p: "We manage the planning, execution and control of complex projects in line with international standards. We provide expert support in project management office (PMO) setup, resource planning, risk management and performance tracking.\nWe increase the value of investments by keeping projects aligned with strategic goals.",
            sub_services_item13_title: "Project Portfolio Management (PPM)",
            sub_services_item13_p: "We help organizations manage all their project and investment portfolios centrally. We bring prioritization, capacity planning, budget control and performance tracking together in a single structure.\nWith the PPM approach, managers can make better decisions and direct their resources to the projects that will create the most value.",
            sub_services_item14_title: "CRM and Customer Experience Solutions",
            sub_services_item14_p: "We offer CRM solutions that strengthen customer relationships and optimize sales processes. We improve the customer experience by bringing sales, marketing and customer service teams together on a shared platform.\nWe provide end-to-end support in enterprise CRM transformation projects, from analysis to implementation.",
            sub_services_item15_title: "Telecommunications and OSS/BSS Solutions",
            sub_services_item15_p: "We develop operations and business support systems specifically for the telecommunications sector. We offer scalable solutions in customer management, service activation, billing, network operations and performance management.\nWe design modern platforms that support high-volume, critical operations for operators, service providers and technology companies.",
            sub_services_item16_title: "The BizITWorks Approach",
            sub_services_item16_p: "At BizITWorks, we bring technology, operations and business processes together under one roof and act as a trusted partner in organizations' digital transformation. With our expert teams and industry experience, we help businesses increase their efficiency, optimize their costs and achieve sustainable growth.",
            sub_contact_title: "Contact",
            sub_contact_subtitle: "Get in touch with us, let's bring your ideas to life.",
            sub_contact_hero_p: "You can reach us through any channel for questions, business partnership requests, and project quotes.",
            sub_contact_form_title: "Send Us a Message",
            sub_contact_info_title: "Contact Information",
            sub_kvkk_title: "GDPR Information",
            sub_kvkk_subtitle: "Information about processing and protection of your personal data.",
            sub_privacy_title: "Privacy Policy",
            sub_privacy_subtitle: "Your data collected while using our website and your privacy rights.",
            sub_terms_title: "Terms of Use",
            sub_terms_subtitle: "Terms and conditions of using bizitworks.com and legal responsibilities."
        }
    };

    let translations = defaultTranslations;

    // --- Firebase Logic ---
    if (typeof firebase !== 'undefined' && typeof isFirebaseConfigured === 'function' && isFirebaseConfigured()) {
        firebase.initializeApp(firebaseConfig);
        const db = firebase.database();
        // Güvenlik: Ziyaretçiler yalnızca herkese açık içerik düğümlerini (tr/en) okur.
        // site_content kökü (adaylar, yönetici sayfaları vb.) asla istemciye çekilmez.
        const cloudData = {};
        const applyCloudContent = () => {
            translations = {
                tr: { ...defaultTranslations.tr, ...cloudData.tr },
                en: { ...defaultTranslations.en, ...cloudData.en }
            };
            const currentLang = localStorage.getItem('preferred_lang') || 'tr';
            setLanguage(currentLang);
            localStorage.setItem('bizsolutions_content_cache', JSON.stringify(translations));
        };

        // Listen for Real-time Updates
        ['tr', 'en'].forEach((lang) => {
            db.ref('site_content/' + lang).on('value', (snapshot) => {
                const val = snapshot.val();
                if (val) {
                    cloudData[lang] = val;
                    applyCloudContent();
                }
            });
        });
    } else {
        // Fallback to Local Cache if Firebase is not configured
        const cached = localStorage.getItem('bizsolutions_content_cache');
        if (cached) {
            // Önbellekte olmayan yeni anahtarlar varsayılan metinlerden gelir
            const saved = JSON.parse(cached);
            translations = {
                tr: { ...defaultTranslations.tr, ...saved.tr },
                en: { ...defaultTranslations.en, ...saved.en }
            };
        }
    }

    function setLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                let content = translations[lang][key];
                // <title>: düz metin olarak ayarla ve marka adını koru
                // (aynı çeviri anahtarı sayfadaki <h1> için de kullanılıyor)
                if (el.tagName === 'TITLE') {
                    const text = String(content);
                    document.title = text.includes('BIZ IT Works') ? text : text + ' | BIZ IT Works';
                    return;
                }
                if (typeof content === 'string') {
                    content = content.replace(/\n/g, '<br>');
                }
                el.innerHTML = content;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
                el.setAttribute('aria-label', translations[lang][key]);
            }
        });

        document.querySelectorAll('[data-i18n-label]').forEach(el => {
            const text = translations[lang] && translations[lang][el.getAttribute('data-i18n-label')];
            if (text) el.setAttribute('aria-label', text);
        });

        const langDisplay = document.getElementById('current-lang');
        if (langDisplay) langDisplay.innerText = lang.toUpperCase();
        
        // Türkçe büyük harf dönüşümü (i -> İ) sayfa diline göre yapılır
        document.documentElement.lang = lang;
        localStorage.setItem('preferred_lang', lang);

        document.querySelectorAll('.lang-option').forEach(opt => {
            opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
        });

        // --- Update Navigation Links ---
        document.querySelectorAll('a').forEach(a => {
            const href = a.getAttribute('href');
            if (!href) return;
            // "hizmetler#yapay-zeka" gibi bölüm bağlantılarında bölüm adı korunur
            const [path, hash] = href.split('#');
            if (routeMap[path]) {
                a.setAttribute('href', routeMap[path][lang] + (hash ? '#' + hash : ''));
            }
        });

        // --- Update Interactive Link Hrefs ---
        const emailLink = document.getElementById('contact-email-link');
        const phoneLink = document.getElementById('contact-phone-link');
        const addressLink = document.getElementById('contact-address-link');

        if (emailLink && translations[lang].contact_email_val) {
            emailLink.href = `mailto:${translations[lang].contact_email_val}`;
        }
        if (phoneLink && translations[lang].contact_phone_val) {
            phoneLink.href = `tel:${translations[lang].contact_phone_val.replace(/\s/g, '')}`;
        }
        if (addressLink && translations[lang].contact_address_val) {
            addressLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(translations[lang].contact_address_val)}`;
        }
    }

    markCurrentPage();

    // Init language
    const savedLang = localStorage.getItem('preferred_lang') || 'tr';
    setLanguage(savedLang);

    // Yasal metinlerde dil sonradan seçildiği için #cookies gibi bölüme burada gidilir
    const hashTarget = document.querySelector('.policy-box') && location.hash && document.getElementById(location.hash.slice(1));
    if (hashTarget) hashTarget.scrollIntoView();

    // Language switcher event listeners
    document.querySelectorAll('.lang-option').forEach(opt => {
        // Klavye ile seçilebilsin (mobil menüdeki seçenekler role="button")
        opt.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opt.click(); }
        });
        opt.addEventListener('click', () => {
            const lang = opt.getAttribute('data-lang');
            setLanguage(lang);
            
            let currentPath = window.location.pathname.replace(/^\//, '').replace(/\.html$/, '');
            if (currentPath === '' || currentPath === 'index') currentPath = 'anasayfa';
            
            if (routeMap[currentPath] && routeMap[currentPath][lang] !== currentPath) {
                window.location.href = '/' + routeMap[currentPath][lang];
            }
        });
    });

    // --- İletişim formu: mesajlar FormSubmit üzerinden hr@bizitworks.com adresine e-posta olarak gider ---
    // Not: FormSubmit ilk gönderimde hr@ adresine bir "Activate Form" e-postası yollar;
    // o e-postadaki butona tıklanana kadar mesajlar iletilmez.
    const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/hr@bizitworks.com';
    const CONTACT_FALLBACK_EMAIL = 'hr@bizitworks.com';

    const form = document.querySelector('.contact-form');
    if (form) {
        // Sonuç mesajı alanı (ekran okuyucular için aria-live)
        const status = document.createElement('p');
        status.className = 'form-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        status.style.display = 'none';
        form.appendChild(status);

        const showStatus = (type, text, withMailLink) => {
            status.textContent = text;
            status.style.display = 'block';
            status.className = 'form-status ' + type;
            if (withMailLink) {
                status.appendChild(document.createTextNode(' '));
                const a = document.createElement('a');
                a.href = 'mailto:' + CONTACT_FALLBACK_EMAIL;
                a.textContent = CONTACT_FALLBACK_EMAIL;
                a.style.color = 'inherit';
                a.style.textDecoration = 'underline';
                status.appendChild(a);
            }
        };

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const lang = localStorage.getItem('preferred_lang') === 'en' ? 'en' : 'tr';
            const t = translations[lang] || defaultTranslations[lang];
            const btn = form.querySelector('button[type="submit"], button');

            const val = n => (form.querySelector(`[name="${n}"]`)?.value || '').trim();
            const name = val('name'), email = val('email'), message = val('message');

            // Spam tuzağı: gerçek kullanıcılar bu gizli alanı görmez/doldurmaz
            if (val('_honey')) {
                form.reset();
                showStatus('ok', t.form_success);
                return;
            }
            if (!name || !email || !message) return; // tarayıcı "required" doğrulaması zaten uyarır

            btn.innerText = t.form_sending;
            btn.disabled = true;
            status.style.display = 'none';

            try {
                const res = await fetch(CONTACT_ENDPOINT, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        message: message,
                        page: location.pathname,
                        _subject: 'bizitworks.com İletişim Formu: ' + name,
                        _replyto: email,
                        _template: 'table',
                        _captcha: 'false'
                    })
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok || !(data.success === true || data.success === 'true')) {
                    throw new Error(data.message || ('HTTP ' + res.status));
                }
                form.reset();
                showStatus('ok', t.form_success);
            } catch (err) {
                console.error('İletişim formu gönderilemedi:', err);
                // Form temizlenmez; kullanıcı yazdığını kaybetmez
                showStatus('error', t.form_error, true);
            } finally {
                btn.innerText = t.btn_send;
                btn.disabled = false;
            }
        });
    }
});
