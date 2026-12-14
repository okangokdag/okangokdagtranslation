/* ==========================================================================
   OKAN GÖKDAĞ — Bilingual Portfolio Scripts (TR / EN)
   Vanilla JS: i18n language toggle, mobile menu, scroll spy, portfolio filter,
               image fallback handling, and contact form validation.
   ========================================================================== */

(function () {
  "use strict";

  const translations = {
    tr: {
      pageTitle: "Okan Gökdağ | EN⇄TR Çevirmen & Yerelleştirme Uzmanı",
      "a11y.skip": "Ana içeriğe atla",
      "nav.home": "Ana Sayfa",
      "nav.about": "Hakkımda",
      "nav.services": "Hizmetler",
      "nav.portfolio": "Portfolyo",
      "nav.tools": "Araçlar",
      "nav.contact": "İletişim",
      "nav.menuOpen": "Menüyü aç",
      "nav.menuClose": "Menüyü kapat",
      "theme.toDark": "Koyu temaya geç",
      "theme.toLight": "Açık temaya geç",

      "hero.locationBadge": "Manisa / İzmir, Türkiye · EN ⇄ TR",
      "hero.tagline": "İngilizce–Türkçe Çevirmen | Odak: Oyun Yerelleştirme ve Hukuk Çevirisi",
      "hero.taglineAlt": "EN>TR Translator | Focus: Game Localization & Legal Translation",
      "hero.lead":
        "Kültürel uyarlama (transcreation), terimce tutarlılığı ve bilgisayar destekli çeviri araçlarıyla oyun dünyalarını, resmi belgeleri ve görsel-işitsel içerikleri Türkçeye doğal ve akıcı biçimde aktarıyorum.",
      "hero.ctaPortfolio": "Portfolyoyu İncele",
      "hero.ctaContact": "İletişime Geç",
      "hero.metaEduLabel": "Eğitim",
      "hero.metaEduVal": "Dokuz Eylül Üni. · 4. Sınıf",
      "hero.metaLangLabel": "Diller",
      "hero.metaLangVal": "TR (Ana Dil) · EN (B2/C1) · ES (Başlangıç)",
      "hero.photoHint": "assets/images/profile.jpg",
      "hero.badgeSub": "Yerelleştirme & Hukuk",

      "focus.kicker": "UZMANLIK ODAĞI",
      "focus.title": "Öne Çıkan Uzmanlık Alanları",
      "focus.game.title": "Oyun Yerelleştirmesi",
      "focus.game.desc":
        "Oyun içi arayüz (UI) metinleri, diyaloglar ve eşya açıklamaları için kültürel uyarlama (transcreation) çalışmaları yürütüyorum.",
      "focus.legal.title": "Hukuk ve Ticari Metin Çevirisi",
      "focus.legal.desc":
        "Sözleşmeler, gizlilik metinleri, kurumsal yazışmalar ve başvuru evrakları için anlaşılır, güvenilir ve terim tutarlılığı yüksek çeviriler sunuyorum.",
      "focus.subtitling.title": "Altyazı Çevirisi",
      "focus.subtitling.desc":
        "Zaman kodlama ve okuma hızı (CPS/CPL) kontrolü yaparak SRT/ASS formatında profesyonel altyazılar hazırlıyorum.",

      "about.kicker": "PROFİL VE DENEYİM",
      "about.title": "Hakkımda",
      "about.bioHeading": "Akademik & Profesyonel Yaklaşım",
      "about.bio":
        "Merhaba! Ben Okan. Dokuz Eylül Üniversitesi İngilizce Mütercim ve Tercümanlık bölümü 4. sınıf öğrencisiyim. Akademik ve profesyonel çalışmalarımı oyun yerelleştirmesi, hukuk ve resmi belge çevirisi ile görsel-işitsel altyazı üretimi alanlarında yoğunlaştırıyorum. Çeviri çalışmalarımızda sadece dili aktarmakla kalmayıp; kültürel uyarlamayı, terimce tutarlılığını ve Phrase ile Subtitle Edit gibi bilgisayar destekli çeviri araçlarının etkin kullanımını hedefliyorum.",
      "about.downloadCv": "Özgeçmişi İndir (PDF)",
      "about.langHeading": "Dil Yetkinlikleri & Bilgiler",
      "about.langTrName": "Türkçe",
      "about.langTrLevel": "Ana Dil",
      "about.langEnName": "İngilizce",
      "about.langEnLevel": "C1+ Akademik ve Profesyonel",
      "about.langEsName": "İspanyolca",
      "about.langEsLevel": "Başlangıç Düzeyi",
      "about.factLocLabel": "Konum",
      "about.factFocusLabel": "Çalışma Çifti",
      "about.expTitle": "Deneyim",
      "about.eduTitle": "Eğitim",
      "about.certTitle": "Sertifikalar ve Yetkinlikler",

      "exp.item1.date": "Kasım 2026",
      "exp.item1.tag": "Sözlü İletişim & Saha Operasyonu",
      "exp.item1.org": "COEN MICE Etkinlik Ajansı — NATO Edge 2026 (Fuar İzmir)",
      "exp.item1.role": "Organizasyon ve Saha İletişim Ekibi",
      "exp.item1.desc":
        "Uluslararası katılımcılar ile güvenlik, sağlık ve organizasyon birimleri arasında anlık sözlü iletişim (liaison interpreting) desteği sağladım ve saha içi yönlendirme operasyonlarını yürüttüm.",

      "exp.item2.date": "Yaz 2026",
      "exp.item2.tag": "Resmi Belge & AB Projeleri",
      "exp.item2.org": "T.C. Şehzadeler Kaymakamlığı (Manisa)",
      "exp.item2.role": "Çeviri Stajyeri",
      "exp.item2.desc":
        "AB hibe proje taslakları, ilçe afet ve yangın eylem planları, resmi kurum brifing metinleri, tüketici hakları dilekçeleri ve Eurodesk 2026 rehberinin İngilizce-Türkçe çevirilerini gerçekleştirdim; aynı zamanda kurumsal çift dilli terimce derleme çalışmaları yürüttüm.",

      "exp.item3.date": "2026 – Devam Ediyor",
      "exp.item3.tag": "Akademik Araştırma & Altyazı",
      "exp.item3.org": "Lisans Bitirme Projesi — Dokuz Eylül Üniversitesi",
      "exp.item3.role": "Araştırmacı & Çevirmen",
      "exp.item3.desc":
        "Carmen Mangiron'un \"Subtitling in Game Localisation: A Descriptive Study\" adlı akademik makalesini Türkçeye çeviriyor ve oyun yerelleştirmede altyazı stratejileri üzerine kapsamlı bir çeviri süreci analizi raporu hazırlıyorum.",

      "edu.date": "2023 – 2027 (Beklenen Mezuniyet)",
      "edu.school": "Dokuz Eylül Üniversitesi — Edebiyat Fakültesi (İzmir)",
      "edu.degree": "İngilizce Mütercim ve Tercümanlık Lisans Programı (4. Sınıf)",
      "edu.courseLabel": "Odak Dersler:",
      "edu.c1": "Hukuk Çevirisi",
      "edu.c2": "Tıp Çevirisi",
      "edu.c3": "Görsel-İşitsel Çeviri (Altyazı)",
      "edu.c4": "Bilgisayar Destekli Çeviri (Phrase)",

      "cert.c1.title": "NATO Edge 2026 Katılım Sertifikası",
      "cert.c1.issuer": "COEN MICE Etkinlik Ajansı (Kasım 2026)",
      "cert.c2.title": "Oyun Yerelleştirme Kariyer Semineri Katılım Belgesi",
      "cert.c2.issuer": "Etkin Kampüs (2026)",
      "cert.c3.title": "Future-Proofing the Translation Profession in the AI Era Certification Program",
      "cert.c3.issuer": "Çevirmenlik Okulu / Cansu Franko (2025)",

      "services.kicker": "ÇÖZÜMLER & İŞ AKIŞI",
      "services.title": "Hizmetler",
      "services.subtitle":
        "Her projede alan uzmanlığımla çalışıyor, çok aşamalı kalite kontrol (QA) ve tutarlı terminoloji yönetimiyle ISO 17100 standartlarına uyumlu teslimat sağlıyorum.",
      "services.deliverablesLabel": "Teslimatlar",
      "services.qaLabel": "QA & İş Akışı",
      "services.isoKicker": "KALİTE STANDARTLARI",
      "services.isoTitle": "ISO 17100 Uyumlu Çeviri Kalite İş Akışı",
      "services.isoBadge": "ISO 17100 İş Akışı",
      "services.iso1.title": "Ön Hazırlık & Terimce",
      "services.iso1.desc":
        "Kaynak metin analizi, dosya hazırlığı, stil kılavuzu ve Phrase TermBase/TM kurulumu.",
      "services.iso2.title": "Çeviri & Öz Denetim",
      "services.iso2.desc":
        "Alan odaklı aktarım, kültürel uyarlama ve anlam/bütünlük açısından ilk öz denetim.",
      "services.iso3.title": "İki Dilli Revizyon & QA",
      "services.iso3.desc":
        "Kaynak-hedef karşılaştırmalı revizyon, terminoloji tutarlılığı, sayı/tag ve CPS/CPL QA denetimi.",
      "services.iso4.title": "Son Doğrulama & Teslimat",
      "services.iso4.desc":
        "Son okuma (proofreading), biçim ve dosya formatı doğrulaması ile temiz proje teslimi.",

      "services.s1.title": "Oyun Yerelleştirmesi",
      "services.s1.desc":
        "Bağımsız ve orta ölçekli oyun projeleri için arayüz sınırlarına tam uyan yaratıcı yerelleştirme ve LQA çalışmaları yürütüyorum.",
      "services.s1.d1": "UI metinleri, menüler, tooltip ve öğreticiler",
      "services.s1.d2": "Diyaloglar, hikaye (lore) ve eşya açıklamaları",
      "services.s1.d3": "Karakter sınırı kontrolü & değişken (placeholder) koruması",
      "services.s1.qa":
        "Bağlam analizi → Phrase TM/TB eşleştirme → Kültürel uyarlama → Tag & uzunluk QA kontrolü.",

      "services.s2.title": "Hukuk ve Ticari Metin Çevirisi",
      "services.s2.desc":
        "Şirketler, hukuk büroları ve bireysel başvurular için anlaşılır, gizlilik esasına dayalı ve terminoloji tutarlılığı yüksek ticari ve hukuki metin çevirileri sunuyorum.",
      "services.s2.d1": "Ticari sözleşmeler, gizlilik politikaları (NDA) ve kullanım koşulları",
      "services.s2.d2": "AB hibe çağrıları, proje taslakları ve eylem planları",
      "services.s2.d3": "Kurumsal yazışmalar, başvuru evrakları & çift dilli terimce",
      "services.s2.qa":
        "Terim taraması → Hukuki üslup ve format eşleştirme → Sayı/madde doğrulaması → Çift okuma.",

      "services.s3.title": "Altyazı Çevirisi",
      "services.s3.desc":
        "Oyun fragmanları, belgeseller, eğitim videoları ve dijital içerikler için teknik standartlara tam uyumlu profesyonel altyazılar hazırlıyorum.",
      "services.s3.d1": "Hassas zaman kodlama (spotting) ve sahne senkronizasyonu",
      "services.s3.d2": "SRT, ASS ve VTT formatlarında temiz dosya teslimi",
      "services.s3.d3": "Okuma hızı (CPS) ve satır uzunluğu (CPL) optimizasyonu",
      "services.s3.qa":
        "Dalga formu analizi → Doğal kısaltma ve deyim uyarlaması → Subtitle Edit teknik hata taraması.",

      "portfolio.kicker": "SEÇİLİ ÇALIŞMALAR & SUNUMLAR",
    "portfolio.title": "Portfolyo",
    "portfolio.subtitle":
      "Oyun yerelleştirmesi, görsel-işitsel çeviri ve gönüllülük çalışmaları kapsamında hazırladığım sunumlar ve proje örneklerim.",
    "portfolio.p1.badge": "Oyun Yerelleştirmesi",
    "portfolio.p1.title": "The Last of Us: Yerelleştirme ve Çeviri İncelemesi",
    "portfolio.p1.desc":
  "2024-2025 Bahar döneminde Bilimsel Yazma Becerisi dersi için arkadaşlarımla hazırladığım \"The Last of Us\" oyununun Türkçe yerelleştirme süreçlerini, karakter tonu aktarımını, görsel/kültürel uyarlama kararlarını ve oyun içi diyalog çevirisi stratejilerini incelediğimiz sunum çalışmamız.",
    
    "portfolio.p1.tag2": "Kültürel Uyarlama",
    "portfolio.p2.badge": "Gönüllülük & Eğitim",
    "portfolio.p2.title": "Gönüllü Öğretmenlik ve Gönüllülük Çalışmaları Projesi",
    "portfolio.p2.desc":
      "Gönüllülük Çalışmaları dersi kapsamında dört kişilik bir ekip olarak yürüttüğümüz gönüllü öğretmenlik sürecini, ilkokul öğrencileriyle gerçekleştirdiğimiz eğitim etkinliklerini ve proje çıktılarımızı aktardığımız sunum çalışmamız.",
    "portfolio.p2.tag1": "Gönüllü Öğretmenlik",
    "portfolio.p2.tag2": "İletişim & Ekip Çalışması",
"portfolio.p3.badge": "Görsel-İşitsel Çeviri",
 "portfolio.p3.title": "Görsel-İşitsel Çeviri Analizi: Dizi ve Belgesel Altyazı Stratejileri",
 "portfolio.p3.desc":
   "Multimedya Çeviri Çalışmaları dersi kapsamında \"Bir Başkadır\" dizisi ve \"Doğadaki İnsan\" belgeselinden kırptığım 4'er dakikalık kesitlere hazırladığım İngilizce altyazıların; kültürel aktarım, okuma hızı (CPS/CPL) ve ekrana sığdırma stratejileri üzerine karşılaştırmalı analizim.",
 "portfolio.p3.srcLabel": "TR · Kaynak Replikler",
 "portfolio.p3.tgtLabel": "EN · Çeviri Kararlarım",
 "portfolio.p3.tag1": "Kültürel Aktarım",
 "portfolio.p3.tag2": "Zaman Kodlama & CPS/CPL",
"portfolio.p4.badge": "Uluslararası Etkinlik & İrtibat",
 "portfolio.p4.title": "NATO Edge 2026: Operasyon ve Saha İrtibat Desteği",
 "portfolio.p4.desc":
   "16–19 Kasım 2026 tarihlerinde Fuar İzmir'de düzenlenen NATO Edge 2026 konferansında COEN MICE bünyesinde operasyon görevlisi olarak yer aldım. Uluslararası delegelerin yönlendirilmesinin yanı sıra, yabancı katılımcılar ile sağlık ekipleri ve emniyet birimleri arasında anlık İngilizce–Türkçe irtibat çevirisi desteği sağladım.",
 "portfolio.p4.tag1": "İrtibat Çevirisi (EN ↔ TR)",
 "portfolio.p4.tag2": "Saha & Operasyon Koordinasyonu",


      "tools.kicker": "TEKNOLOJİ VE KALİTE GÜVENCESİ",
      "tools.title": "Araçlar ve Çeviri Teknolojileri",
      "tools.t1.desc":
        "Çeviri belleği (TM) ve terimce (TB) yönetimiyle kapsamlı projelerde terminoloji tutarlılığını koruyor, otomatik kalite kontrolleriyle (QA) hatasız teslimat sağlıyorum.",
      "tools.t1.b1": "Translation Memory (TM) segment eşleştirme",
      "tools.t1.b2": "TermBase (TB) onaylı terim zorunluluğu",
      "tools.t1.b3": "Tag, sayı ve noktalama QA denetimi",
      "tools.t2.desc":
        "Ses dalga formu üzerinden hassas zaman kodlaması yapıyor, okuma hızı (CPS/CPL) sınırlarını optimize ederek SRT ve ASS formatlarında akıcı altyazılar hazırlıyorum.",
      "tools.t2.b1": "Waveform & shot-change zaman kodlama",
      "tools.t2.b2": "CPS / CPL okuma hızı ve satır kırılımı ayarı",
      "tools.t2.b3": "SRT, ASS ve WebVTT temiz dışa aktarım",
      "tools.t3.title": "Terminoloji & Yerelleştirme QA",
      "tools.t3.desc":
        "İki dilli terimceler oluşturuyor, arayüz (UI) karakter sınırlarına ve yer tutucu değişkenlere dikkat ederek çok aşamalı kültürel uyarlama ve son okuma süreçleri yürütüyorum.",
      "tools.t3.b1": "Çift dilli sözlük ve stil kılavuzu derleme",
      "tools.t3.b2": "UI metin uzunluğu ve değişken (regex/tag) kontrolü",
      "tools.t3.b3": "Kültürel uyarlama (transcreation) ve son okuma",

      "contact.kicker": "BİRLİKTE ÇALIŞALIM",
      "contact.title": "İletişim",
      "contact.subtitle":
        "Oyun yerelleştirme, hukuk çevirisi veya altyazı projeleriniz için doğrudan ulaşabilir ya da teklif formunu doldurabilirsiniz.",
      "contact.directTitle": "Doğrudan İletişim",
      "contact.emailLabel": "E-posta",
      "contact.locationLabel": "Konum",
      "contact.linkedinBtn": "LinkedIn Profilini Görüntüle",
      "contact.mailBtn": "E-posta Gönder",
      "contact.mapCaption":
        "Uzaktan (remote) küresel projeler ve İzmir / Manisa içi saha görevleri için uygun · UTC+3",
      "contact.formTitle": "Proje Teklifi ve İletişim Formu",

      "form.nameLabel": "Ad Soyad / Kurum *",
      "form.namePlaceholder": "Örn. Ayşe Yılmaz / Studio Nova",
      "form.emailLabel": "E-posta Adresi *",
      "form.emailPlaceholder": "ornek@kurum.com",
      "form.serviceLabel": "Hizmet Türü *",
      "form.serviceDefault": "Bir hizmet seçin...",
      "form.serviceGame": "Oyun Yerelleştirmesi",
      "form.serviceLegal": "Hukuk & Resmi Belge Çevirisi",
      "form.serviceSub": "Altyazı Çevirisi",
      "form.serviceOther": "Diğer",
      "form.detailsLabel": "Proje Detayları & Tahmini Kelime Sayısı *",
      "form.detailsPlaceholder":
        "Proje kapsamı, dosya formatı, hedef teslim tarihi ve tahmini kelime/dakika bilgisini paylaşın...",
      "form.submitBtn": "Teklif Talebi Gönder",

      "form.errName": "Lütfen adınızı veya kurum adını girin.",
      "form.errEmail": "Lütfen geçerli bir e-posta adresi girin.",
      "form.errService": "Lütfen bir hizmet türü seçin.",
      "form.errDetails": "Lütfen proje detaylarını ve yaklaşık kelime/süre bilgisini yazın (en az 15 karakter).",
      "form.successTitle": "Talebiniz doğrulandı ve hazır!",
      "form.successBody":
        "Statik web barındırma ortamında doğrudan göndermek için aşağıdaki bağlantı üzerinden e-posta istemcinizi açabilir veya gokdagokan1@gmail.com adresine yazabilirsiniz.",
      "form.mailtoBtn": "E-posta İstemcisinde Aç →",

      "footer.role": "EN⇄TR Çevirmen & Yerelleştirme Uzmanı",
      "footer.backToTop": "Yukarı Çık ↑",
      "footer.copy": "© 2026 Okan Gökdağ. Tüm hakları saklıdır."
    },
    en: {
      pageTitle: "Okan Gökdağ | EN>TR Translator & Localization Specialist",
      "a11y.skip": "Skip to main content",
      "nav.home": "Home",
      "nav.about": "About Me",
      "nav.services": "Services",
      "nav.portfolio": "Portfolio",
      "nav.tools": "Tools",
      "nav.contact": "Contact",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",

      "hero.locationBadge": "Manisa / İzmir, Türkiye · EN ⇄ TR",
      "hero.tagline": "EN>TR Translator | Focus: Game Localization & Legal Translation",
      "hero.taglineAlt": "İngilizce–Türkçe Çevirmen | Odak: Oyun Yerelleştirme ve Hukuk Çevirisi",
      "hero.lead":
        "Through cultural adaptation (transcreation), glossary consistency, and CAT tools, I translate game worlds, official documents, and audiovisual content into natural and fluent Turkish.",
      "hero.ctaPortfolio": "View Portfolio",
      "hero.ctaContact": "Contact Me",
      "hero.metaEduLabel": "Education",
      "hero.metaEduVal": "Dokuz Eylül Univ. · Senior Year",
      "hero.metaLangLabel": "Languages",
      "hero.metaLangVal": "TR (Native) · EN (B2/C1) · ES (Elementary)",
      "hero.photoHint": "assets/images/profile.jpg",
      "hero.badgeSub": "Localization & Legal",

      "focus.kicker": "CORE SPECIALIZATIONS",
      "focus.title": "Focus Areas",
      "focus.game.title": "Game Localization",
      "focus.game.desc":
        "I carry out cultural adaptation (transcreation) for in-game UI texts, character dialogues, and item descriptions.",
      "focus.legal.title": "Legal & Commercial Translation",
      "focus.legal.desc":
        "I provide clear, reliable, and terminology-consistent translations for contracts, privacy policies, corporate correspondence, and application documents.",
      "focus.subtitling.title": "Audiovisual Subtitling",
      "focus.subtitling.desc":
        "I produce professional subtitles in SRT/ASS formats with precise time-coding and reading speed (CPS/CPL) control.",

      "about.kicker": "PROFILE & BACKGROUND",
      "about.title": "About Me",
      "about.bioHeading": "Academic & Professional Approach",
      "about.bio":
        "Hello! I am Okan. I am a senior-year student in the Department of English Translation and Interpreting at Dokuz Eylül University. I focus on game localization, legal and official document translation, and audiovisual subtitling in my academic and translation works. In every translation workflow, I prioritize not just linguistic transfer, but cultural adaptation (transcreation), terminology consistency, and the effective use of CAT tools such as Phrase and Subtitle Edit.",
      "about.downloadCv": "Download CV (PDF)",
      "about.langHeading": "Languages & Quick Facts",
      "about.langTrName": "Turkish",
      "about.langTrLevel": "Native",
      "about.langEnName": "English",
      "about.langEnLevel": "C1+ Academic & Professional",
      "about.langEsName": "Spanish",
      "about.langEsLevel": "Beginner / Elementary",
      "about.factLocLabel": "Location",
      "about.factFocusLabel": "Language Pair",
      "about.expTitle": "Experience",
      "about.eduTitle": "Education",
      "about.certTitle": "Certifications & Training",

      "exp.item1.date": "November 2026",
      "exp.item1.tag": "Liaison Interpreting & Operations",
      "exp.item1.org": "COEN MICE Event Agency — NATO Edge 2026 (Fuar İzmir)",
      "exp.item1.role": "Organization & Liaison Support",
      "exp.item1.desc":
        "Provided ad-hoc liaison interpreting support between international delegates and security, medical, and event coordination teams, while managing on-site guidance operations.",

      "exp.item2.date": "Summer 2026",
      "exp.item2.tag": "Official Documents & EU Grants",
      "exp.item2.org": "Şehzadeler District Governorship (Manisa)",
      "exp.item2.role": "Translation Intern",
      "exp.item2.desc":
        "Translated EU grant project drafts, district emergency and firefighting action plans, official briefing texts, consumer rights petitions, and the Eurodesk 2026 guide between English and Turkish, while compiling bilingual institutional glossaries.",

      "exp.item3.date": "2026 – Present",
      "exp.item3.tag": "Academic Research & Subtitling",
      "exp.item3.org": "Senior Graduation Project — Dokuz Eylül University",
      "exp.item3.role": "Researcher & Translator",
      "exp.item3.desc":
        "Translating Carmen Mangiron's academic article \"Subtitling in Game Localisation: A Descriptive Study\" into Turkish and preparing a comprehensive translation process analysis report on subtitling strategies in game localization.",

      "edu.date": "2023 – 2027 (Expected Graduation)",
      "edu.school": "Dokuz Eylül University — Faculty of Letters (İzmir)",
      "edu.degree": "B.A. in English Translation and Interpreting (Senior Year)",
      "edu.courseLabel": "Focus Coursework:",
      "edu.c1": "Legal Translation",
      "edu.c2": "Medical Translation",
      "edu.c3": "Audiovisual Translation (Subtitling)",
      "edu.c4": "Computer-Assisted Translation (Phrase)",

      "cert.c1.title": "NATO Edge 2026 Certificate of Participation",
      "cert.c1.issuer": "COEN MICE Event Agency (November 2026)",
      "cert.c2.title": "Game Localization Career Seminar Certificate",
      "cert.c2.issuer": "Etkin Kampüs (2026)",
      "cert.c3.title": "Future-Proofing the Translation Profession in the AI Era Certification Program",
      "cert.c3.issuer": "Çevirmenlik Okulu / Cansu Franko (2025)",

      "services.kicker": "SOLUTIONS & WORKFLOW",
      "services.title": "Services",
      "services.subtitle":
        "I bring domain expertise to every project I work on, ensuring ISO 17100-compliant delivery through multi-pass quality assurance (QA) and consistent terminology management.",
      "services.deliverablesLabel": "Deliverables",
      "services.qaLabel": "QA & Workflow",
      "services.isoKicker": "QUALITY STANDARDS",
      "services.isoTitle": "ISO 17100 Quality Workflow",
      "services.isoBadge": "ISO 17100 Workflow",
      "services.iso1.title": "Pre-Production & TermBase",
      "services.iso1.desc":
        "Source analysis, file engineering, style-guide alignment, and Phrase TermBase/TM setup.",
      "services.iso2.title": "Translation & Self-Check",
      "services.iso2.desc":
        "Domain-accurate transfer, cultural transcreation, and initial completeness/accuracy self-check.",
      "services.iso3.title": "Bilingual Revision & QA",
      "services.iso3.desc":
        "Source-target comparative revision, terminology consistency, tag/numeral, and CPS/CPL QA checks.",
      "services.iso4.title": "Final Verification & Delivery",
      "services.iso4.desc":
        "Final proofreading, formatting and file-integrity verification prior to clean delivery.",

      "services.s1.title": "Game Localization",
      "services.s1.desc":
        "I carry out creative localization and LQA workflows for indie and mid-sized games while strictly respecting UI string limits.",
      "services.s1.d1": "UI strings, menus, tooltips, and tutorials",
      "services.s1.d2": "Dialogues, lore, and item descriptions",
      "services.s1.d3": "Character-limit checks & variable/tag preservation",
      "services.s1.qa":
        "Context review → Phrase TM/TB matching → Transcreation → Tag & length QA checks.",

      "services.s2.title": "Legal & Official Document Translation",
      "services.s2.desc":
        "I provide clear, confidential, and terminology-consistent commercial and legal translations for companies, law firms, and individual applications.",
      "services.s2.d1": "Commercial contracts, privacy policies (NDA) & terms of service",
      "services.s2.d2": "EU grant calls, project drafts, and action plans",
      "services.s2.d3": "Corporate correspondence, application documents & bilingual glossaries",
      "services.s2.qa":
        "Term extraction → Legal register & formatting parity → Number/clause verification → Proofreading.",

      "services.s3.title": "Audiovisual Subtitling",
      "services.s3.desc":
        "I produce professional subtitles fully compliant with technical standards for game trailers, documentaries, educational videos, and digital content.",
      "services.s3.d1": "Precise time-coding (spotting) and shot-change sync",
      "services.s3.d2": "Clean file delivery in SRT, ASS, and VTT formats",
      "services.s3.d3": "Reading speed (CPS) & line length (CPL) optimization",
      "services.s3.qa":
        "Waveform analysis → Natural condensation & idiom adaptation → Subtitle Edit technical QA.",

      "portfolio.kicker": "SELECTED WORKS & PRESENTATIONS",
    "portfolio.title": "Portfolio",
    "portfolio.subtitle":
      "Presentations and project samples I prepared in the fields of video game localization, audiovisual translation, and volunteering studies.",
    "portfolio.p1.badge": "Game Localization",
    "portfolio.p1.title": "The Last of Us: Localization and Translation Analysis",
   "portfolio.p1.desc":
  "A group presentation my peers and I prepared for the Academic Writing Skills course during the Spring 2024–2025 semester, examining the Turkish localization processes of \"The Last of Us,\" character voice transfer, visual/cultural adaptation decisions, and in-game dialogue translation strategies.",
    
    "portfolio.p1.tag2": "Cultural Adaptation",
    "portfolio.p2.badge": "Volunteering & Education",
    "portfolio.p2.title": "Volunteer Teaching and Volunteering Studies Project",
    "portfolio.p2.desc":
      "A group presentation showcasing the volunteer teaching process we carried out as a four-person team within the Volunteering Studies course, highlighting the educational activities we conducted with elementary school students and our key project outcomes.",
    "portfolio.p2.tag1": "Volunteer Teaching",
    "portfolio.p2.tag2": "Communication & Teamwork",
"portfolio.p3.badge": "Audiovisual Translation",
 "portfolio.p3.title": "Audiovisual Translation Analysis: Series & Documentary Subtitling Strategies",
 "portfolio.p3.desc":
   "A comparative reflection analysis on the English subtitles I produced for 4-minute clips from the Turkish drama series \"Ethos\" (Bir Başkadır) and the documentary \"Doğadaki İnsan\" for the Multimedia Translation Studies course, focusing on cultural transfer, reading speed (CPS/CPL), and screen space constraints.",
 "portfolio.p3.srcLabel": "TR · Source Lines",
 "portfolio.p3.tgtLabel": "EN · My Translation Choices",
 "portfolio.p3.tag1": "Cultural Transfer",
 "portfolio.p3.tag2": "Time-Coding & CPS/CPL",
"portfolio.p4.badge": "International Event & Liaison",
 "portfolio.p4.title": "NATO Edge 2026: Operations & On-Site Liaison Support",
 "portfolio.p4.desc":
   "Served as an operations staff member under COEN MICE at the NATO Edge 2026 conference held at Fuar İzmir (November 16–19, 2026). Alongside international delegate guidance, provided ad-hoc English–Turkish liaison interpreting between international attendees, medical personnel, and law enforcement teams.",
 "portfolio.p4.tag1": "Liaison Interpreting (EN ↔ TR)",
 "portfolio.p4.tag2": "Operations & Field Coordination",

      "tools.kicker": "TECHNOLOGY & QUALITY ASSURANCE",
      "tools.title": "Tools & Tech Stack",
      "tools.t1.desc":
        "I maintain terminological consistency across high-volume projects through Translation Memory (TM) and TermBase (TB) management, running automated QA checks for error-free delivery.",
      "tools.t1.b1": "Translation Memory (TM) leverage & segmentation",
      "tools.t1.b2": "TermBase (TB) approved terminology enforcement",
      "tools.t1.b3": "Tag, numeral, and punctuation QA verification",
      "tools.t2.desc":
        "I perform precision time-coding using audio waveforms and optimize reading speeds (CPS/CPL) to deliver natural subtitles in SRT and ASS formats.",
      "tools.t2.b1": "Waveform & shot-change time-coding",
      "tools.t2.b2": "CPS / CPL optimization and balanced line breaks",
      "tools.t2.b3": "Clean export in SRT, ASS, and WebVTT",
      "tools.t3.title": "Terminology & Localization QA",
      "tools.t3.desc":
        "I prepare bilingual glossaries and conduct multi-pass cultural adaptation and proofreading while strictly respecting UI string length limits and code variables.",
      "tools.t3.b1": "Bilingual glossary & style-guide compilation",
      "tools.t3.b2": "UI character limits & variable/regex integrity",
      "tools.t3.b3": "Cultural transcreation & final proofreading",

      "contact.kicker": "LET'S WORK TOGETHER",
      "contact.title": "Contact",
      "contact.subtitle":
        "Reach out directly or fill out the inquiry form for game localization, legal translation, or subtitling projects.",
      "contact.directTitle": "Direct Contact",
      "contact.emailLabel": "Email",
      "contact.locationLabel": "Location",
      "contact.linkedinBtn": "View LinkedIn Profile",
      "contact.mailBtn": "Send Email",
      "contact.mapCaption":
        "Available for remote global projects and on-site assignments in İzmir / Manisa · UTC+3",
      "contact.formTitle": "Project Inquiry Form",

      "form.nameLabel": "Name / Company *",
      "form.namePlaceholder": "e.g. Jane Doe / Studio Nova",
      "form.emailLabel": "Email Address *",
      "form.emailPlaceholder": "name@company.com",
      "form.serviceLabel": "Service Type *",
      "form.serviceDefault": "Select a service...",
      "form.serviceGame": "Game Localization",
      "form.serviceLegal": "Legal & Official Translation",
      "form.serviceSub": "Audiovisual Subtitling",
      "form.serviceOther": "Other",
      "form.detailsLabel": "Project Details & Estimated Word Count *",
      "form.detailsPlaceholder":
        "Share your project scope, file format, target deadline, and approximate word count or video duration...",
      "form.submitBtn": "Submit Inquiry",

      "form.errName": "Please enter your name or company name.",
      "form.errEmail": "Please enter a valid email address.",
      "form.errService": "Please select a service type.",
      "form.errDetails": "Please provide project details and estimated volume (at least 15 characters).",
      "form.successTitle": "Your inquiry is validated and ready!",
      "form.successBody":
        "On static hosting, click below to open your email client with the inquiry pre-filled, or email gokdagokan1@gmail.com directly.",
      "form.mailtoBtn": "Open in Email Client →",

      "footer.role": "EN>TR Translator & Localization Specialist",
      "footer.backToTop": "Back to Top ↑",
      "footer.copy": "© 2026 Okan Gökdağ. All rights reserved."
    }
  };

  let currentLang = "tr";
  let currentTheme = "light";

  // ------------------------------------------------------------------------
  // 0. Light / Dark Theme Switcher
  // ------------------------------------------------------------------------
  function updateThemeToggleLabels() {
    const dict = translations[currentLang] || translations.tr;
    const isDark = currentTheme === "dark";
    const label = isDark ? dict["theme.toLight"] : dict["theme.toDark"];
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", String(isDark));
    });
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (currentTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", currentTheme === "dark" ? "#0A192F" : "#FFFFFF");
    }

    updateThemeToggleLabels();

    try {
      localStorage.setItem("okan_portfolio_theme", currentTheme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function initThemeToggle() {
    let savedTheme = "light";
    try {
      const stored = localStorage.getItem("okan_portfolio_theme");
      if (stored === "dark" || stored === "light") {
        savedTheme = stored;
      }
    } catch (_) {
      savedTheme = "light";
    }

    applyTheme(savedTheme);

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    });
  }

  // ------------------------------------------------------------------------
  // 1. Local Image Drop-in Fallback Handler
  // ------------------------------------------------------------------------
  function initImageFallbacks() {
    const images = document.querySelectorAll("img[data-fallback-target]");
    images.forEach((img) => {
      const markLoaded = () => {
        img.classList.add("is-loaded");
        img.classList.remove("is-missing");
      };
      const markMissing = () => {
        img.classList.add("is-missing");
        img.classList.remove("is-loaded");
      };

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markMissing();
        }
      } else {
        img.addEventListener("load", markLoaded);
        img.addEventListener("error", markMissing);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 2. Bilingual Switcher (TR / EN)
  // ------------------------------------------------------------------------
  function applyLanguage(lang) {
    const dict = translations[lang] || translations.tr;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-label", expanded ? dict["nav.menuClose"] : dict["nav.menuOpen"]);
    }

    updateThemeToggleLabels();

    try {
      localStorage.setItem("okan_portfolio_lang", lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function initLanguageSwitcher() {
    let savedLang = "tr";
    try {
      const stored = localStorage.getItem("okan_portfolio_lang");
      if (stored === "en" || stored === "tr") {
        savedLang = stored;
      }
    } catch (_) {
      savedLang = "tr";
    }

    applyLanguage(savedLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-lang");
        if (selected && selected !== currentLang) {
          applyLanguage(selected);
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Responsive Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setDrawer(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
      const dict = translations[currentLang];
      toggle.setAttribute("aria-label", open ? dict["nav.menuClose"] : dict["nav.menuOpen"]);
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setDrawer(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setDrawer(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && !drawer.hidden) {
        setDrawer(false);
      }
    });
  }

  // ------------------------------------------------------------------------
  // 4. Active Navigation Link Highlight on Scroll
  // ------------------------------------------------------------------------
  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // ------------------------------------------------------------------------
  // 5. Portfolio Category Filter
  // ------------------------------------------------------------------------
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".portfolio-card");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");

        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("active", active);
          other.setAttribute("aria-selected", String(active));
        });

        cards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const visible = category === "all" || cardCategory === category;
          card.classList.toggle("is-hidden", !visible);
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 6. Contact Form Validation & Confirmation Feedback
  // ------------------------------------------------------------------------
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const serviceSelect = document.getElementById("service-type");
    const detailsInput = document.getElementById("project-details");
    const statusBox = document.getElementById("form-status");

    const errorEls = {
      name: document.getElementById("error-name"),
      email: document.getElementById("error-email"),
      service: document.getElementById("error-service"),
      details: document.getElementById("error-details")
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldError(input, errEl, message) {
      if (message) {
        input.classList.add("invalid");
        errEl.textContent = message;
      } else {
        input.classList.remove("invalid");
        errEl.textContent = "";
      }
    }

    function validateAll() {
      const dict = translations[currentLang];
      let valid = true;

      const nameVal = nameInput.value.trim();
      if (nameVal.length < 2) {
        setFieldError(nameInput, errorEls.name, dict["form.errName"]);
        valid = false;
      } else {
        setFieldError(nameInput, errorEls.name, "");
      }

      const emailVal = emailInput.value.trim();
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, errorEls.email, dict["form.errEmail"]);
        valid = false;
      } else {
        setFieldError(emailInput, errorEls.email, "");
      }

      if (!serviceSelect.value) {
        setFieldError(serviceSelect, errorEls.service, dict["form.errService"]);
        valid = false;
      } else {
        setFieldError(serviceSelect, errorEls.service, "");
      }

      const detailsVal = detailsInput.value.trim();
      if (detailsVal.length < 15) {
        setFieldError(detailsInput, errorEls.details, dict["form.errDetails"]);
        valid = false;
      } else {
        setFieldError(detailsInput, errorEls.details, "");
      }

      return valid;
    }

    [nameInput, emailInput, serviceSelect, detailsInput].forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("invalid")) {
          validateAll();
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateAll()) {
        statusBox.hidden = true;
        return;
      }

      const dict = translations[currentLang];
      const selectedOptionText = serviceSelect.options[serviceSelect.selectedIndex].textContent;
      const subject = encodeURIComponent(
        `[Portfolio Inquiry] ${selectedOptionText} — ${nameInput.value.trim()}`
      );
      const body = encodeURIComponent(
        `Name / Company: ${nameInput.value.trim()}\n` +
          `Email: ${emailInput.value.trim()}\n` +
          `Service: ${selectedOptionText}\n\n` +
          `Project Details:\n${detailsInput.value.trim()}`
      );
      const mailtoHref = `mailto:gokdagokan1@gmail.com?subject=${subject}&body=${body}`;

      statusBox.className = "form-status success";
      statusBox.innerHTML = "";

      const titleEl = document.createElement("strong");
      titleEl.textContent = dict["form.successTitle"];
      const bodyEl = document.createElement("p");
      bodyEl.textContent = dict["form.successBody"];
      bodyEl.style.marginTop = "0.35rem";

      const mailLink = document.createElement("a");
      mailLink.href = mailtoHref;
      mailLink.className = "form-mailto-link";
      mailLink.textContent = dict["form.mailtoBtn"];

      statusBox.append(titleEl, bodyEl, mailLink);
      statusBox.hidden = false;

      form.reset();
    });
  }

  // Initialize on DOMContentLoaded
  document.addEventListener("DOMContentLoaded", () => {
    initImageFallbacks();
    initThemeToggle();
    initLanguageSwitcher();
    initMobileMenu();
    initScrollSpy();
    initPortfolioFilter();
    initContactForm();
  });
})();
