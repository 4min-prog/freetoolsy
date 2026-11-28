export interface GuideBlock {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideLocalized {
  title: string;
  desc: string;
  intro: string;
  blocks: GuideBlock[];
}

export interface Guide {
  slug: string;
  relatedTools: string[];
  content: { en: GuideLocalized; tr: GuideLocalized };
}

export const GUIDE_ORDER: string[] = [
  "what-is-a-qr-code",
  "how-to-create-strong-passwords",
  "what-is-base64-encoding",
  "how-to-convert-currency",
  "what-is-json-formatter",
  "what-is-meta-tags",
  "how-to-convert-png-to-jpg",
  "webp-vs-png-vs-jpg",
  "what-is-sha-256",
  "how-to-calculate-bmi",
  "how-to-convert-color-formats",
  "how-to-convert-unix-timestamps",
  "what-is-json-ld",
  "how-to-calculate-electricity-cost",
  "what-is-compound-interest",
  "markdown-to-html-guide",
  "what-is-a-mime-type",
  "how-to-write-robots-txt",
  "how-to-check-color-contrast-wcag",
  "how-to-format-sql-queries",
  "json-vs-csv-when-to-use",
  "what-is-hreflang-multilingual-seo",
  "url-structure-explained",
  "what-is-reading-time",
  "how-to-remove-emoji-from-text",
  "totp-two-factor-authentication-explained",
  "wheel-of-names-random-picker-guide",
  "how-to-compress-images",
  "how-to-decode-a-jwt",
  "how-to-generate-a-uuid",
  "how-to-calculate-a-tip",
  "what-is-typing-speed-wpm",
  "how-to-remove-image-background",
  "how-to-check-password-strength",
  "url-encoding-explained",
  "how-to-calculate-loan-emi",
  "how-to-create-a-favicon",
  "how-to-make-an-acronym-from-a-name",
  "how-to-write-cron-expressions",
];

const GUIDE_LIST: Guide[] = [
  {
    slug: "what-is-json-formatter",
    relatedTools: ["json-formatter", "json-csv-converter", "yaml-json-converter"],
    content: {
      en: {
        title: "What is a JSON formatter and how do you use it?",
        desc: "Learn what JSON formatting is, why clean indentation matters, and how to format, validate and pretty-print JSON instantly in your browser.",
        intro:
          "JSON (JavaScript Object Notation) is the most common format for exchanging data between servers and browsers. A JSON formatter takes a raw, single-line JSON string and reprints it with consistent indentation so it is easy to read, debug and maintain.",
        blocks: [
          {
            h2: "Why does formatting JSON matter?",
            paragraphs: [
              "APIs and config files often return JSON as one long, unreadable line. That makes it hard to spot a missing brace, a wrong key, or a nested value you want to change. A formatter adds two-space indentation and line breaks without touching the data itself, so you can scan the structure at a glance.",
              "Formatting is the first step of debugging. Once the JSON is readable, you can compare it against the API documentation, find incorrect field names, and copy valid snippets into your own code.",
            ],
          },
          {
            h2: "How to format JSON with FreetoolsY",
            paragraphs: [
              "Open the Json Formatter tool, paste the raw JSON into the text area and click format. The tool adds indentation and shows a clear error when the input is invalid, so you also get a free JSON validator.",
            ],
            bullets: [
              "Paste a JSON API response or config snippet (or press 'Try sample data').",
              "The tool validates the input first — invalid JSON is reported, not formatted.",
              "Copy the formatted result with one click and paste it into your editor.",
            ],
          },
          {
            h2: "JSON formatting best practices",
            paragraphs: [
              "Use two-space indentation for most projects. Keep keys quoted and avoid trailing commas. If you move data between formats, convert JSON to CSV or YAML instead of editing the string by hand — FreetoolsY ships dedicated converters for both.",
              "Once your JSON is clean, a formatting rule in your editor keeps it that way automatically. The tool shares the same approach: short, repeatable steps that keep your data intact.",
            ],
          },
        ],
      },
      tr: {
        title: "JSON formatlayıcı nedir ve nasıl kullanılır?",
        desc: "JSON formatlamanın ne olduğunu, temiz girintinin neden önemli olduğunu ve tarayıcınızda JSON'a nasıl anında biçim verip doğrulayacağınızı öğrenin.",
        intro:
          "JSON (JavaScript Object Notation), sunucular ve tarayıcılar arasında veri alışverişinde kullanılan en yaygın formattır. Bir JSON formatter, ham ve tek satırlık JSON metnini tutarlı girintiyle yeniden yazar; böylece veriyi okumak, hata ayıklamak ve düzenlemek kolaylaşır.",
        blocks: [
          {
            h2: "JSON'u biçimlendirmek neden önemli?",
            paragraphs: [
              "API'ler ve yapılandırma dosyaları JSON'u genellikle okunması güç tek bir uzun satır olarak döndürür. Bu durum, eksik bir parantezi, yanlış bir anahtarı veya değiştirmek istediğiniz iç içe bir değeri fark etmeyi zorlaştırır. Formatter, verinin kendisine dokunmadan iki boşluklu girinti ve satır sonları ekler; böylece yapıyı bir bakışta tararsınız.",
              "Biçimlendirme hata ayıklamanın ilk adımıdır. JSON okunabilir hale gelince dokümantasyonla karşılaştırabilir, hatalı alan adlarını bulabilir ve geçerli parçaları kendi kodunuza kopyalayabilirsiniz.",
            ],
          },
          {
            h2: "FreetoolsY ile JSON nasıl biçimlendirilir?",
            paragraphs: [
              "Json Formatter aracını açın, ham JSON'u metin alanına yapıştırın ve format düğmesine basın. Araç girintiyi ekler ve giriş geçersizse net bir hata gösterir; böylece ücretsiz bir JSON doğrulayıcı da elde etmiş olursunuz.",
            ],
            bullets: [
              "Bir API yanıtını veya yapılandırma parçasını yapıştırın (ya da 'Örnek veriyle dene' tuşuna basın).",
              "Araç önce girişi doğrular — geçersiz JSON biçimlendirilmez, hata olarak bildirilir.",
              "Sonucu tek tıkla kopyalayın ve editörünüze yapıştırın.",
            ],
          },
          {
            h2: "JSON formatlama ipuçları",
            paragraphs: [
              "Çoğu proje için iki boşluklu girinti kullanın. Anahtarları tırnaklı tutun ve sondaki virgüllerden kaçının. Veriyi formatlar arasında taşıyacaksanız metni elle düzenlemek yerine JSON'u CSV veya YAML'a dönüştürün — FreetoolsY ikisi için de hazır dönüştürücüler sunar.",
              "JSON'unuz temizlendikten sonra editörünüzdeki formatlama kuralı onu otomatik olarak korur. Araç da aynı yaklaşımı paylaşır: veriyi bozmadan, kısa ve tekrarlanabilir adımlar.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-meta-tags",
    relatedTools: ["meta-tag-generator", "serp-preview", "keyword-density-checker"],
    content: {
      en: {
        title: "Meta tags explained: writing title & description for SEO",
        desc: "Understand the essential meta tags — title tag and meta description — and how to write optimized, click-worthy metadata for every page.",
        intro:
          "Meta tags are short HTML snippets that describe what a page is about. Search engines and social platforms use them to show your page in results and shares. The two most important ones are the title tag and the meta description.",
        blocks: [
          {
            h2: "Title tag: your headline in search results",
            paragraphs: [
              "The title tag appears as the clickable headline in Google and is usually cut off around 60 characters. Keep the most important phrase at the start, add your brand at the end, and use one clear keyword rather than stuffing several.",
              "A good pattern is: Primary Keyword – Secondary Keyword | Brand. Write naturally, because people click on understandable results.",
            ],
          },
          {
            h2: "Meta description: the ad for your page",
            paragraphs: [
              "The meta description is the grey text under the title in search results. Google often writes its own snippet, but a well-written description of around 150-160 characters improves click-through. Describe the value you offer and include one action-oriented phrase.",
              "Avoid repeating the title, keyword stuffing, and quoting. Accurate, specific descriptions build trust and reduce bounce.",
            ],
            bullets: [
              "One H1 per page containing the main keyword.",
              "Keep the title under 60 characters and the description around 155.",
              "Every page needs unique metadata — never duplicate the homepage title.",
            ],
          },
          {
            h2: "Generate meta tags in seconds",
            paragraphs: [
              "FreetoolsY's Meta Tag Generator builds title, description, Open Graph and Twitter tags from your input, and the SERP Preview tool shows exactly how Google will render them. Check your keyword density afterwards to keep the focus on one topic.",
            ],
          },
        ],
      },
      tr: {
        title: "Meta tag nedir? SEO için başlık ve açıklama yazmak",
        desc: "Temel meta etiketlerini — title ve meta description — öğrenin; her sayfa için optimize, tıklanmaya değer meta veri nasıl yazılır görün.",
        intro:
          "Meta tag'ler, bir sayfanın neyle ilgili olduğunu anlatan kısa HTML parçalarıdır. Arama motorları ve sosyal platformlar, sayfanızı sonuçlarda ve paylaşımlarda göstermek için bunları kullanır. En önemli ikisi title etiketi ve meta description'dır.",
        blocks: [
          {
            h2: "Title etiketi: arama sonucundaki başlığınız",
            paragraphs: [
              "Title etiketi, Google'daki tıklanabilir başlık olarak görünür ve genellikle 60 karakterde kesilir. En önemli ifadeyi başa koyun, markanızı sona ekleyin ve birçok anahtar kelimeyi doldurmak yerine tek net bir kelime kullanın.",
              "İyi bir kalıp: Birincil Anahtar Kelime – İkincil Anahtar Kelime | Marka. Doğal yazın; insanlar anlaşılır sonuçlara tıklar.",
            ],
          },
          {
            h2: "Meta description: sayfanızın reklamı",
            paragraphs: [
              "Meta description, arama sonuçlarındaki başlığın altında yer alan gri metindir. Google çoğu zaman kendi snippet'ini oluşturur ancak 150-160 karakterlik iyi yazılmış bir açıklama tıklanma oranını artırır. Sunduğunuz değeri anlatın ve eyleme yönlendiren bir ifade ekleyin.",
              "Başlığı tekrar etmekten, anahtar kelime doldurmaktan ve abartıdan kaçının. Doğru ve belirli açıklamalar güven oluşturur, hemen çıkma oranını düşürür.",
            ],
            bullets: [
              "Sayfa başına tek H1 ve ana anahtar kelime.",
              "Title 60, description yaklaşık 155 karakter olsun.",
              "Her sayfanın meta verisi benzersiz olmalı — ana sayfa başlığını asla kopyalamayın.",
            ],
          },
          {
            h2: "Meta tag'leri saniyeler içinde üretin",
            paragraphs: [
              "FreetoolsY Meta Tag Generator, girdiğiniz bilgilerden title, description, Open Graph ve Twitter etiketlerini üretir; SERP Önizleme aracı ise Google'ın bunları tam olarak nasıl göstereceğini canlandırır. Sonrasında anahtar kelime yoğunluğunu kontrol ederek odağı tek konuda tutun.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-json-ld",
    relatedTools: ["jsonld-generator", "meta-tag-generator", "serp-preview"],
    content: {
      en: {
        title: "JSON-LD explained: structured data that helps you rank",
        desc: "Learn what JSON-LD is, why Google uses it to build rich results, and how to generate clean, valid structured data in seconds.",
        intro:
          "JSON-LD (JavaScript Object Notation for Linked Data) is a type of structured data that tells search engines exactly what a page contains. Instead of guessing from the visible text, Google reads the JSON-LD block and uses it to show rich results — stars, FAQs, breadcrumbs, app info and more.",
        blocks: [
          {
            h2: "Why does structured data matter for SEO?",
            paragraphs: [
              "Rich results stand out. A page with a rating, an FAQ section or a software description gets more clicks than the plain blue link next to it, which improves click-through rate. Structured data also helps Google understand your intent, so the right page is shown for the right query.",
              "Almost every FreetoolsY page already ships with helpful JSON-LD: SoftwareApplication on the tools, FAQPage and BreadcrumbList on every page, and WebSite plus Organization on the homepage. If you run your own site, the same markup puts you one step ahead.",
            ],
          },
          {
            h2: "Which JSON-LD types should you use?",
            paragraphs: [
              "Start with the schemas that describe your business: Organization for company info, WebSite for the site itself, and BreadcrumbList for navigation paths.",
            ],
            bullets: [
              "Organization — logo, name and contact details.",
              "WebSite — site-wide metadata, often with a search action.",
              "SoftwareApplication — name, rating and description of a tool.",
              "FAQPage — questions and answers for a help or product page.",
              "BreadcrumbList — the hierarchy back to the homepage.",
            ],
          },
          {
            h2: "Generate valid JSON-LD in seconds",
            paragraphs: [
              "Writing markup by hand is easy to get wrong — one missing bracket and Google ignores the whole block. The JsonLD Generator creates Organization, Article and FAQ schemas from a short form, and outputs code you can paste straight into the head or body of your page. Test the result with the SERP Preview tool to see how it looks in search.",
            ],
          },
        ],
      },
      tr: {
        title: "JSON-LD nedir: sıralamaya yardımcı yapılandırılmış veri",
        desc: "JSON-LD'nin ne olduğunu, Google'ın zengin sonuçları nasıl oluşturduğunu ve saniyeler içinde temiz, geçerli yapılandırılmış veri nasıl üreteceğinizi öğrenin.",
        intro:
          "JSON-LD (Linked Data için JavaScript Object Notation), bir sayfanın ne içerdiğini arama motorlarına tam olarak anlatan bir yapılandırılmış veri türüdür. Google görünür metinden tahmin etmek yerine JSON-LD bloğunu okur ve bunu yıldız, SSS, sayfa yolu ve uygulama bilgisi gibi zengin sonuçlar göstermek için kullanır.",
        blocks: [
          {
            h2: "Yapılandırılmış veri SEO için neden önemli?",
            paragraphs: [
              "Zengin sonuçlar öne çıkar. Puanı, SSS bölümü veya yazılım açıklaması olan bir sayfa, yanındaki sade mavi bağlantıdan daha çok tıklanır; bu da tıklanma oranını artırır. Yapılandırılmış veri ayrıca Google'ın niyetinizi anlamasına yardımcı olur, böylece doğru sorgu için doğru sayfa gösterilir.",
              "FreetoolsY sayfalarının neredeyse tamamında yararlı JSON-LD bulunur: araçlarda SoftwareApplication, her sayfada FAQPage ve BreadcrumbList, ana sayfada ise WebSite ve Organization. Kendi sitenizi yönetiyorsanız aynı işaretleme sizi bir adım öne geçirir.",
            ],
          },
          {
            h2: "Hangi JSON-LD türlerini kullanmalısınız?",
            paragraphs: [
              "İşinizi anlatan şemalarla başlayın: şirket bilgisi için Organization, sitenin kendisi için WebSite ve gezinme yolları için BreadcrumbList.",
            ],
            bullets: [
              "Organization — logo, ad ve iletişim bilgileri.",
              "WebSite — çoğunlukla arama eylemiyle birlikte site geneli meta veri.",
              "SoftwareApplication — aracın adı, puanı ve açıklaması.",
              "FAQPage — yardım veya ürün sayfasındaki soru ve cevaplar.",
              "BreadcrumbList — ana sayfaya dönen hiyerarşi.",
            ],
          },
          {
            h2: "Saniyeler içinde geçerli JSON-LD üretin",
            paragraphs: [
              "Şemayı elle yazmak kolayca hatalı olabilir — tek bir eksik parantez Google'ın tüm bloğu yok saymasına yol açar. JSON-LD Generator, kısa bir formdan Organization, Article ve FAQ şemaları üretir; çıktıyı doğrudan sayfanızın head ya da body bölümüne yapıştırabilirsiniz. Sonucu SERP Önizleme aracıyla test edip aramada nasıl göründüğünü izleyin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-write-robots-txt",
    relatedTools: ["robots-txt-generator", "url-encoder", "serp-preview"],
    content: {
      en: {
        title: "What is robots.txt and how do you write one?",
        desc: "Understand the robots.txt protocol, which folders and files to block, and how to generate a correct file with a robots.txt generator.",
        intro:
          "robots.txt is a small text file on your server root that tells search engine crawlers which parts of your site they are allowed to crawl. Written correctly, it protects private pages and saves crawl budget; written wrongly, it can hide your whole site from Google.",
        blocks: [
          {
            h2: "How do robots.txt rules work?",
            paragraphs: [
              "The file uses simple rules. User-agent selects the crawler, Disallow blocks a path, Allow re-opens one, and Sitemap points at your sitemap. An empty Disallow (Disallow: with nothing after it) means everything is allowed.",
            ],
            bullets: [
              "User-agent: * — applies to all crawlers.",
              "Disallow: /admin/ — blocks the admin folder.",
              "Allow: /admin/open/ — lets one path back in.",
              "Sitemap: https://example.com/sitemap.xml — announces your sitemap.",
            ],
          },
          {
            h2: "Common mistakes that hurt rankings",
            paragraphs: [
              "Blocking CSS and JavaScript files is the most frequent error — Google then renders a broken page. robots.txt also cannot remove a page from the index; use a noindex tag for that. And remember: a broken Disallow line can accidentally block the entire site.",
            ],
          },
          {
            h2: "Generate a clean robots.txt with FreetoolsY",
            paragraphs: [
              "The Robots.txt Generator builds the file from your allowed and blocked paths, then lets you copy it in one click. Keep the file small, test it in Search Console afterwards, and combine it with a noindex tag and canonical URLs — together they give you full control over how Google crawls your site.",
            ],
          },
        ],
      },
      tr: {
        title: "robots.txt nedir ve nasıl yazılır?",
        desc: "robots.txt protokolünü, hangi klasör ve dosyaların engelleneceğini ve doğru bir dosyayı robots.txt oluşturucuyla nasıl üreteceğinizi öğrenin.",
        intro:
          "robots.txt, sunucunuzun kök dizininde duran ve arama motoru tarayıcılarına sitenizin hangi bölümlerini tarayabileceklerini söyleyen küçük bir metin dosyasıdır. Doğru yazıldığında özel sayfaları korur ve tarama bütçesini verimli kullanır; yanlış yazıldığında sitenizin tamamını Google'dan gizleyebilir.",
        blocks: [
          {
            h2: "robots.txt kuralları nasıl çalışır?",
            paragraphs: [
              "Dosya basit kurallar kullanır. User-agent tarayıcıyı seçer, Disallow bir yolu engeller, Allow bir yolu yeniden açar, Sitemap ise sitemap dosyanızı gösterir. Arkasında hiçbir şey olmayan boş bir Disallow satırı, her şeye izin verildiği anlamına gelir.",
            ],
            bullets: [
              "User-agent: * — tüm tarayıcılar için geçerlidir.",
              "Disallow: /admin/ — admin klasörünü engeller.",
              "Allow: /admin/open/ — bir yolu yeniden açar.",
              "Sitemap: https://ornek.com/sitemap.xml — sitemap'inizi duyurur.",
            ],
          },
          {
            h2: "Sıralamayı bozan yaygın hatalar",
            paragraphs: [
              "En sık yapılan hata CSS ve JavaScript dosyalarını engellemektir — Google böylece bozuk bir sayfa işler. robots.txt ayrıca bir sayfayı dizinden kaldıramaz; bunun için noindex etiketi kullanın. Unutmayın: bozuk bir Disallow satırı tüm siteyi yanlışlıkla engelleyebilir.",
            ],
          },
          {
            h2: "FreetoolsY ile temiz bir robots.txt üretin",
            paragraphs: [
              "Robots.txt Generator, izin verilen ve engellenen yollarınızdan dosyayı oluşturur ve tek tıkla kopyalamanızı sağlar. Dosyayı küçük tutun, sonrasında Search Console'da test edin ve noindex etiketi ile canonical adreslerle birlikte kullanın — üçü bir arada Google'ın sitenizi nasıl tarayacağı konusunda size tam kontrol verir.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-hreflang-multilingual-seo",
    relatedTools: ["hreflang-generator", "meta-tag-generator"],
    content: {
      en: {
        title: "Hreflang guide: the right page for every language",
        desc: "Learn what hreflang tags do, why multilingual sites need them, and how to generate correct hreflang links with a hreflang generator.",
        intro:
          "Hreflang is an HTML attribute that tells Google which URL to show for which language or region. Without it, a multilingual site can serve duplicate, confusing results — the English page showing up in Turkish search results and vice versa.",
        blocks: [
          {
            h2: "When do you need hreflang tags?",
            paragraphs: [
              "Hreflang matters the moment you serve the same content in more than one language or region.",
            ],
            bullets: [
              "You have the same content in two or more languages.",
              "You offer country-specific pages that share a language.",
              "You want a fallback page for users in regions you do not target.",
            ],
          },
          {
            h2: "How the attribute works",
            paragraphs: [
              "Every translated page lists all its language versions, including itself, using link rel=alternate with the hreflang attribute. The x-default value points to the fallback page for languages you do not serve. When the values disagree between versions, Google ignores all of them — so consistency matters.",
            ],
          },
          {
            h2: "Generate hreflang links without typos",
            paragraphs: [
              "Writing these links by hand across many pages produces copy-and-paste mistakes, and one wrong language code resets your whole set. The Hreflang Generator produces the complete link tags or a URL list for your sitemap from your existing page URLs, ready to paste. Verify the output and keep the same codes on every language version.",
            ],
          },
        ],
      },
      tr: {
        title: "Hreflang rehberi: her dil için doğru sayfa",
        desc: "Hreflang etiketlerinin ne yaptığını, çok dilli sitelerin neden bunlara ihtiyaç duyduğunu ve bir hreflang oluşturucuyla doğru bağlantıları nasıl üreteceğinizi öğrenin.",
        intro:
          "Hreflang, Google'a hangi URL'nin hangi dil veya bölge için gösterileceğini söyleyen bir HTML özniteliğidir. Bu olmadan çok dilli bir site kopya ve karışık sonuçlar gösterebilir — İngilizce sayfa Türkçe arama sonuçlarında, Türkçe sayfa İngilizce sonuçlarında belirir.",
        blocks: [
          {
            h2: "Hreflang etiketlerine ne zaman ihtiyacınız var?",
            paragraphs: [
              "Aynı içeriği birden fazla dilde veya bölgede sunduğunuz anda hreflang önemli hale gelir.",
            ],
            bullets: [
              "Aynı içeriği iki veya daha fazla dilde sunuyorsunuz.",
              "Dili aynı, ülkeye özel sayfalarınız var.",
              "Hedeflemediğiniz bölgelerdeki kullanıcılar için yedek sayfa istiyorsunuz.",
            ],
          },
          {
            h2: "Öznitelik nasıl çalışır?",
            paragraphs: [
              "Çevrilen her sayfa, kendisi de dahil tüm dil sürümlerini link rel=alternate ile hreflang özniteliği kullanarak listeler. x-default değeri, sunmadığınız diller için yedek sayfayı işaret eder. Sürümler birbiriyle çeliştiğinde Google hepsini yok sayar — bu yüzden tutarlılık önemlidir.",
            ],
          },
          {
            h2: "Yazım hatasız hreflang bağlantıları üretin",
            paragraphs: [
              "Bu bağlantıları birçok sayfada elle yazmak kopyala-yapıştır hataları doğurur ve tek bir yanlış dil kodu tüm seti bozar. Hreflang Generator, mevcut sayfa URL'lerinizden hazır link etiketleri veya sitemap için URL listesi üretir. Çıktıyı doğrulayın ve her dil sürümünde aynı kodları kullanın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "markdown-to-html-guide",
    relatedTools: [
      "markdown-html-converter",
      "html-formatter",
      "html-entity-converter",
    ],
    content: {
      en: {
        title: "Markdown to HTML: a practical guide for writers",
        desc: "Turn Markdown into clean HTML for blogs, emails and docs — learn the basics of conversion and how to convert Markdown to HTML instantly.",
        intro:
          "Markdown lets you write structure without tags: a hash for a heading, an asterisk for bold. Most publishing platforms need HTML under the hood, so a Markdown to HTML converter turns your lightweight text into clean markup in seconds.",
        blocks: [
          {
            h2: "Which Markdown elements are most common?",
            paragraphs: [
              "You can write a full article with a handful of symbols, and every one has a predictable HTML output.",
            ],
            bullets: [
              "Headings (#, ##, ###) become h1, h2 and h3 tags.",
              "Emphasis: *text* is italic, **text** is bold.",
              "Lists: - or * makes bullets, 1. makes numbered lists.",
              "Links: [text](url) becomes an anchor tag.",
              "Code: backticks become code, ``` fenced blocks become pre.",
            ],
          },
          {
            h2: "Why convert Markdown instead of pasting HTML?",
            paragraphs: [
              "Writing HTML by hand in a blog or email editor invites errors — unclosed tags and broken entities appear often. With Markdown you keep the source readable and convert only when the target system really needs HTML. The result is also far easier to review before publishing.",
            ],
          },
          {
            h2: "Convert, clean, and reuse",
            paragraphs: [
              "The Markdown to HTML Converter produces ready-to-paste markup you can check with the HTML Formatter, and when text contains reserved characters like < or >, the HTML Entity Converter keeps them safe. Use the three tools together and your content will survive any platform without breaking.",
            ],
          },
        ],
      },
      tr: {
        title: "Markdown'dan HTML'e: yazarlar için pratik rehber",
        desc: "Bloglar, e-postalar ve dokümanlar için Markdown'u temiz HTML'e dönüştürmeyi ve Markdown'dan HTML'e anında çevirinin temellerini öğrenin.",
        intro:
          "Markdown, etiket olmadan yapı yazmanızı sağlar: başlık için bir diyez, kalın için bir yıldız. Çoğu yayın platformu arka planda HTML ister; bu yüzden Markdown'dan HTML'e dönüştürücü hafif metninizi saniyeler içinde temiz işaretlemeye çevirir.",
        blocks: [
          {
            h2: "En yaygın Markdown öğeleri hangileri?",
            paragraphs: [
              "Bir avuç sembolle koca bir makale yazabilirsiniz ve her birinin tahmin edilebilir bir HTML çıktısı vardır.",
            ],
            bullets: [
              "Başlıklar (#, ##, ###) h1, h2 ve h3 etiketlerine dönüşür.",
              "Vurgu: *metin* italik, **metin** kalın yapar.",
              "Listeler: - veya * madde imli, 1. numaralı liste yapar.",
              "Bağlantı: [metin](url) bir çapa etiketi olur.",
              "Kod: ters tırnak code, ``` fenced bloklar pre olur.",
            ],
          },
          {
            h2: "HTML yapıştırmak yerine neden Markdown çevirelim?",
            paragraphs: [
              "Blog veya e-posta editöründe HTML'i elle yazmak hata davet eder — kapanmamış etiketler ve bozuk karakterler sık görülür. Markdown ile kaynağı okunabilir tutar, sadece hedef sistem gerçekten HTML istediğinde dönüştürürsünüz. Sonuç da yayınlamadan önce gözden geçirmek için çok daha kolaydır.",
            ],
          },
          {
            h2: "Dönüştürün, temizleyin, yeniden kullanın",
            paragraphs: [
              "Markdown'dan HTML'e Dönüştürücü, HTML Biçimlendirici ile kontrol edebileceğiniz hazır işaretleme üretir; metinde < veya > gibi ayrılmış karakterler varsa HTML Varlıkları Dönüştürücü onları güvende tutar. Üç aracı birlikte kullanın; içeriğiniz hiçbir platformda bozulmadan çalışır.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-convert-currency",
    relatedTools: ["currency-converter", "percentage-calculator", "unit-converter"],
    content: {
      en: {
        title: "Currency converter: how to calculate exchange rates",
        desc: "Understand exchange rates, how currencies are quoted, and how to convert money quickly with or without live rates.",
        intro:
          "Currency conversion means multiplying an amount by an exchange rate — the price of one currency in another. Rates move constantly on the market, so the answer you get depends on when you convert and which rate you use.",
        blocks: [
          {
            h2: "How are exchange rates read?",
            paragraphs: [
              "A quote like 1 USD = 40 TRY tells you how much one dollar costs in liras. The number is only an example — the live rate changes constantly. To convert in that direction you multiply, and the tool does it automatically whichever way you enter the pair. Knowing the direction prevents the most common mistake: multiplying when you should divide.",
            ],
          },
          {
            h2: "Live rates vs fixed rates",
            paragraphs: [
              "Live rates come from banks or APIs and change by the second; fixed rates suit budgets, quotes and offline planning. Mid-market rates sit between the buy and sell price of a bank and are the fairest comparison point.",
            ],
            bullets: [
              "Live rates — current, but they change as you watch.",
              "Fixed rates — predictable for plans and documents.",
              "Mid-market — the reference point between a bank's buy and sell prices.",
            ],
          },
          {
            h2: "Convert in your browser without guesswork",
            paragraphs: [
              "FreetoolsY Currency Converter multiplies your amount by the selected rate, switches the base and target currency freely, and lets you override the rate when you have a bank or invoice figure. Prices shown by banks include a margin, so compare the mid-market rate to understand what you really pay.",
            ],
          },
        ],
      },
      tr: {
        title: "Döviz çevirici: kur hesaplama nasıl yapılır?",
        desc: "Döviz kurlarının nasıl okunduğunu, para birimlerinin nasıl çevrildiğini ve canlı kur olsun ya da olmasın parayı hızlıca nasıl hesaplayacağınızı öğrenin.",
        intro:
          "Döviz çevirme, bir tutarı döviz kuruyla çarpmak demektir — yani bir para biriminin diğeri cinsinden fiyatı. Kurlar piyasada sürekli hareket eder; bu yüzden alacağınız sonuç, hangi anda çevirdiğinize ve hangi kuru kullandığınıza bağlıdır.",
        blocks: [
          {
            h2: "Döviz kurları nasıl okunur?",
            paragraphs: [
              "1 USD = 40 TRY gibi bir fiyat, bir doların kaç liraya karşılık geldiğini söyler. Bu sayı yalnızca örnektir; canlı kur sürekli değişir. O yönde çevirirken çarparsınız; araç, çifti hangi yönde girerseniz girin bunu otomatik yapar. Yönü bilmek en yaygın hatayı — bölmeniz gereken yerde çarpmayı — engeller.",
            ],
          },
          {
            h2: "Canlı kur mu, sabit kur mu?",
            paragraphs: [
              "Canlı kurlar bankalardan veya API'lerden gelir ve saniyeler içinde değişir; sabit kurlar bütçe, teklif ve çevrimdışı planlamaya uygundur. Piyasa ortası kur, bankanın alış ve satış fiyatının ortasında durur ve en adil karşılaştırma noktasıdır.",
            ],
            bullets: [
              "Canlı kur — günceldir ama izlerken değişir.",
              "Sabit kur — planlar ve belgeler için öngörülebilir.",
              "Piyasa ortası — bankanın alış ve satış fiyatı arasındaki referans.",
            ],
          },
          {
            h2: "Tahmin yapmadan tarayıcıda çevirin",
            paragraphs: [
              "FreetoolsY Döviz Çevirici, tutarı seçtiğiniz kurla çarpar, temel ve hedef para birimini serbestçe değiştirir ve elinizde banka veya fatura tutarı varsa kurun üzerine yazmanıza izin verir. Bankaların gösterdiği fiyata bir fark eklenir; bu yüzden gerçekte ne ödediğinizi anlamak için piyasa ortası kuru karşılaştırın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-compound-interest",
    relatedTools: [
      "compound-interest-calculator",
      "loan-emi-calculator",
      "salary-calculator",
    ],
    content: {
      en: {
        title: "Compound interest calculator: how compounding works",
        desc: "Understand compound interest, the formula behind it, and how a small monthly amount grows into a large sum over time.",
        intro:
          "Compound interest is interest on interest. Each period, the interest earned is added to the principal, and the next calculation runs on the bigger total. Over years that snowball effect turns small savings into surprisingly large balances.",
        blocks: [
          {
            h2: "The inputs that drive growth",
            paragraphs: [
              "Interest is typically compounded daily, monthly or yearly. The more often it compounds, the faster the balance grows for the same rate. Rate, frequency and time work together — and time is the most underused ingredient of all.",
            ],
            bullets: [
              "Principal — the money you save or owe at the start.",
              "Rate — the yearly interest percentage.",
              "Compounds per year — daily, monthly, quarterly or yearly.",
              "Years — the longer the period, the steeper the curve.",
            ],
          },
          {
            h2: "Compound interest on loans cuts the other way",
            paragraphs: [
              "The same mathematics steers loans and credit cards, where compounding increases what you owe. Term and rate decide how painful the curve gets; the Loan EMI Calculator shows the monthly payment so you can compare offers before signing.",
            ],
          },
          {
            h2: "Model any scenario with the calculator",
            paragraphs: [
              "The Compound Interest Calculator takes principal, rate, frequency and years, then shows the final balance and the growth curve. Run a couple of scenarios — a little more each month, a slightly higher rate — and let the snowball show you which lever matters most.",
            ],
          },
        ],
      },
      tr: {
        title: "Bileşik faiz hesaplama: birikim nasıl büyür?",
        desc: "Bileşik faiz kavramını, arkasındaki formülü ve küçük bir aylık tutarın zaman içinde nasıl büyük bir mevduata dönüştüğünü öğrenin.",
        intro:
          "Bileşik faiz, faizin faizidir. Her dönemde kazanılan faiz anaparaya eklenir ve sonraki hesaplama büyümüş toplam üzerinden yapılır. Yıllar içinde bu kartopu etkisi küçük birikimleri şaşırtıcı derecede büyük bakiyelere çevirir.",
        blocks: [
          {
            h2: "Büyümeyi yönlendiren girdiler",
            paragraphs: [
              "Faiz genellikle günlük, aylık veya yıllık birleştirilir. Aynı oranda ne kadar sık birleştirilirse bakiye o kadar hızlı büyür. Oran, sıklık ve süre birlikte çalışır — ve zaman en az kullanılan bileşendir.",
            ],
            bullets: [
              "Anapara — başlangıçta biriktirdiğiniz veya borçlu olduğunuz para.",
              "Oran — yıllık faiz yüzdesi.",
              "Yıllık birleştirme — günlük, aylık, üç aylık veya yıllık.",
              "Yıl — süre uzadıkça eğri dikleşir.",
            ],
          },
          {
            h2: "Kredilerde bileşik faiz ters yönde çalışır",
            paragraphs: [
              "Aynı matematik, bileşikleştirmenin borcunuzu artırdığı kredileri ve kredi kartlarını da yönetir. Vade ve oran eğrinin ne kadar zorlu olacağına karar verir; Kredi Taksit Hesaplama aylık ödemeyi gösterir, böylece imzalamadan önce teklifleri karşılaştırabilirsiniz.",
            ],
          },
          {
            h2: "Hesap makinesiyle her senaryoyu modelleyin",
            paragraphs: [
              "Bileşik Faiz Hesaplama; anapara, oran, sıklık ve yıl bilgilerini alır ve nihai bakiyeyi büyüme eğrisiyle birlikte gösterir. Birkaç senaryo deneyin — her ay biraz daha fazla, oranı biraz yükseltin — kartopu hangi faktörün daha önemli olduğunu göstersin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-format-sql-queries",
    relatedTools: ["sql-formatter", "json-formatter", "xml-formatter"],
    content: {
      en: {
        title: "SQL formatter: write readable queries in seconds",
        desc: "Learn why formatted SQL is easier to debug and review, how keyword casing and indentation help, and how to format queries instantly.",
        intro:
          "A SQL query can be a single long line or a readable, indented block. A SQL formatter breaks the query into lines, aligns clauses and capitalizes keywords so the structure is visible before you even read the logic.",
        blocks: [
          {
            h2: "Why formatting makes SQL easier to review",
            paragraphs: [
              "SELECT, JOIN and WHERE are easier to separate when each clause starts on its own line. Reviewers spot missing conditions faster, and you find the mistake before the database does. Teams that format every query write fewer bugs and spend less time on pull requests.",
            ],
          },
          {
            h2: "What a formatter changes",
            paragraphs: [
              "Formatting never changes what the query returns — it only changes how the query reads.",
            ],
            bullets: [
              "Keywords such as SELECT, FROM and WHERE are uppercased.",
              "Each clause starts on a new line and subqueries are indented.",
              "Lists of columns and conditions line up for scanning.",
            ],
          },
          {
            h2: "Format SQL alongside the rest of your stack",
            paragraphs: [
              "The SQL Formatter handles SELECT, INSERT, UPDATE and CREATE statements and returns a copy-ready result. Use it together with the JSON and XML formatters to keep every text format in your pipeline consistent — readable data is debugged faster and shipped with fewer surprises.",
            ],
          },
        ],
      },
      tr: {
        title: "SQL formatlayıcı: saniyeler içinde okunaklı sorgular",
        desc: "Biçimlendirilmiş SQL'in neden daha kolay hata ayıklanıp incelendiğini, anahtar kelime büyük harfinin ve girintinin nasıl yardımcı olduğunu ve sorguları anında nasıl biçimlendireceğinizi öğrenin.",
        intro:
          "Bir SQL sorgusu tek bir uzun satır ya da okunabilir, girintili bir blok olabilir. SQL formatter, sorguyu satırlara böler, maddeleri hizalar ve anahtar kelimeleri büyüğe çevirir — mantığı okumadan önce yapıyı görürsünüz.",
        blocks: [
          {
            h2: "Biçimlendirme SQL'i incelemeyi neden kolaylaştırır?",
            paragraphs: [
              "Her madde kendi satırında başladığında SELECT, JOIN ve WHERE'i ayırmak kolaylaşır. İnceleyen kişi eksik koşulları daha hızlı fark eder; siz de hatayı veritabanı bulmadan görürsünüz. Her sorguyu biçimlendiren ekipler daha az hata üretir ve pull request'lerde daha az zaman harcar.",
            ],
          },
          {
            h2: "Bir formatlayıcı neyi değiştirir?",
            paragraphs: [
              "Biçimlendirme, sorgunun döndürdüğü sonucu asla değiştirmez — sadece sorgunun nasıl okunduğunu değiştirir.",
            ],
            bullets: [
              "SELECT, FROM ve WHERE gibi anahtar kelimeler büyük harfle yazılır.",
              "Her madde yeni satırda başlar ve alt sorgular girintilenir.",
              "Sütun ve koşul listeleri taramak için hizalanır.",
            ],
          },
          {
            h2: "SQL'i diğer araçlarla birlikte biçimlendirin",
            paragraphs: [
              "SQL Formatter; SELECT, INSERT, UPDATE ve CREATE ifadelerini işler ve kopyalanmaya hazır bir sonuç döndürür. JSON ve XML formatlayıcılarla birlikte kullanın; böylece pipeline'ınızdaki her metin biçimi tutarlı kalır — okunabilir veri daha hızlı hata ayıklanır ve daha az sürprizle yayına girer.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "wheel-of-names-random-picker-guide",
    relatedTools: ["wheel-of-names", "random-number-generator", "list-shuffler"],
    content: {
      en: {
        title: "Wheel of names: run a fair random picker",
        desc: "Use a wheel of names, a random number generator and a shuffle tool to run fair giveaways, draw winners and assign teams.",
        intro:
          "A wheel of names is a spinning circle that picks one entry at random. Because the wheel can be seen and saved, audiences trust it far more than a silent random pick — and the tool makes the draw transparent for everyone.",
        blocks: [
          {
            h2: "When a random picker beats choosing by hand",
            paragraphs: [
              "Humans are surprisingly bad at random choices — we repeat, we favor, we hesitate. A visible wheel removes every doubt.",
            ],
            bullets: [
              "Giveaways on social media and live streams.",
              "Classroom questions and icebreakers.",
              "Assigning teams, turn orders and roommates fairly.",
              "Demos, testing and QA where variation is needed.",
            ],
          },
          {
            h2: "Random number generator and shuffle as alternatives",
            paragraphs: [
              "A random number generator gives a fair result without a visual — ideal for drawing numbered tickets or seat numbers. A list shuffler reorders all entries at once, perfect when you need a sequence (who goes first, second, third) instead of a single winner.",
            ],
          },
          {
            h2: "Run the draw so everyone trusts it",
            paragraphs: [
              "Paste the full list, spin the wheel once and record the result. If you need a series of winners, shuffle the list once beforehand so even the order of spins is fair. FreetoolsY keeps everything client-side, so no entries ever leave your browser — a detail your audience will appreciate.",
            ],
          },
        ],
      },
      tr: {
        title: "Çarkıfelek: adil rastgele seçim nasıl yapılır?",
        desc: "Adil çekilişler yapmak, kazanan belirlemek ve takım kurmak için çarkıfelek, rastgele sayı üretici ve liste karıştırıcıyı kullanın.",
        intro:
          "Çarkıfelek, bir girdiyi rastgele seçen dönen bir çemberdir. Çark görülebildiği ve kaydedilebildiği için izleyiciler ona sessiz bir rastgele seçimden çok daha fazla güvenir — araç çekilişi herkes için şeffaf kılar.",
        blocks: [
          {
            h2: "Elle seçmek yerine rastgele seçici ne zaman iyi?",
            paragraphs: [
              "İnsanlar rastgele seçimde şaşırtıcı derecede kötüdür — tekrar ederiz, kayırmaya meyilliyiz, tereddüt ederiz. Görünür bir çark her şüpheyi ortadan kaldırır.",
            ],
            bullets: [
              "Sosyal medya ve canlı yayınlardaki çekilişler.",
              "Sınıf soruları ve kaynaştırıcı oyunlar.",
              "Takım, sıra ve oda arkadaşı atamaları.",
              "Çeşitlilik gerektiren demo, test ve QA işleri.",
            ],
          },
          {
            h2: "Alternatif: rastgele sayı üretici ve karıştırıcı",
            paragraphs: [
              "Rastgele sayı üretici, görsel olmadan adil bir sonuç verir — numaralı bilet veya koltuk numarası çekmek için idealdir. Liste karıştırıcı ise tüm girdileri aynı anda yeniden sıralar; tek kazanan değil de bir sıra gerektiğinde (önce kim, ikinci kim) tam istediğiniz araçtır.",
            ],
          },
          {
            h2: "Herkesin güveneceği bir çekiliş yapın",
            paragraphs: [
              "Tüm listeyi yapıştırın, çarkı bir kez çevirin ve sonucu kaydedin. Bir dizi kazanan gerekiyorsa öncesinde listeyi bir kez karıştırın ki çevirme sırası bile adil olsun. FreetoolsY her şeyi tarayıcınızda tutar; hiçbir girdi tarayıcınızdan çıkmaz — izleyicilerinizin takdir edeceği bir detay.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-a-qr-code",
    relatedTools: ["qr-code-generator", "url-encoder"],
    content: {
      en: {
        title: "What is a QR code and how do you make one?",
        desc: "QR codes explained: how they work, where they are used, and how to generate a custom QR code in seconds with FreetoolsY.",
        intro:
          "A QR code (Quick Response code) is a two-dimensional barcode that can be scanned by any smartphone camera. It stores text, URLs, Wi-Fi details or contact information and turns them into an instant action for the person scanning it.",
        blocks: [
          {
            h2: "How does a QR code work?",
            paragraphs: [
              "A QR code stores data as black squares on a white background, arranged in a grid. Three large squares in the corners help the camera find and orient the code; everything else encodes the actual payload. Because scanning happens client-side, no data has to travel anywhere — the phone reads the pattern locally.",
            ],
            bullets: [
              "URLs: open a website or landing page.",
              "Wi-Fi: connect to a network with one tap.",
              "Payments: start a payment link or program.",
              "Products: show a menu, manual or campaign page.",
            ],
          },
          {
            h2: "How to generate a QR code with FreetoolsY",
            paragraphs: [
              "Open the QR Code Generator and type or paste the text, link or serial number you want to encode. Pick a size and the colors you like, then download the QR code as a PNG image and drop it into a poster, menu, business card or email signature.",
            ],
            bullets: [
              "Test the code with a real phone camera before printing.",
              "Use a solid, dark-on-light contrast for reliable scanning.",
              "Keep a buffer zone around the code — do not cover it with artwork.",
            ],
          },
          {
            h2: "Best practices for QR codes",
            paragraphs: [
              "Run a quick error check before you print: a few wrong modules can make the whole code unreadable. If your target is a URL, point the code to a short redirect you can change later, so you do not have to reprint when the link updates.",
            ],
          },
        ],
      },
      tr: {
        title: "QR kod nedir ve nasıl oluşturulur?",
        desc: "QR kodların nasıl çalıştığını, nerelerde kullanıldığını ve FreetoolsY ile saniyeler içinde özel QR kod nasıl üretileceğini öğrenin.",
        intro:
          "QR kod (Quick Response), herhangi bir akıllı telefon kamerasıyla taranabilen iki boyutlu bir barkoddur. Metin, URL, Wi-Fi bilgisi veya iletişim bilgisi saklar; tarayan kişi için bunları anında bir işleme dönüştürür.",
        blocks: [
          {
            h2: "QR kod nasıl çalışır?",
            paragraphs: [
              "QR kod, veriyi siyah karelerin beyaz zemin üzerine yerleştiği bir ızgara olarak saklar. Köşelerdeki üç büyük kare kameranın kodu bulmasına ve yönünü belirlemesine yardımcı olur; gerisi gerçek yükü kodlar. Tarama tamamen cihazda yapıldığı için hiçbir veri başka bir yere gitmez.",
            ],
            bullets: [
              "URL: bir web sitesini veya açılış sayfasını açar.",
              "Wi-Fi: tek dokunuşla ağa bağlanır.",
              "Ödeme: bir ödeme bağlantısını veya programını başlatır.",
              "Ürün: menü, kılavuz veya kampanya sayfası gösterir.",
            ],
          },
          {
            h2: "FreetoolsY ile QR kod nasıl oluşturulur?",
            paragraphs: [
              "QR Kod Oluşturucu'yu açın ve kodlamak istediğiniz metni, bağlantıyı veya seri numarasını yazın ya da yapıştırın. Boyutu ve istediğiniz renkleri seçin, ardından QR kodu PNG olarak indirip afişe, menüye, kartvizite veya e-posta imzasına ekleyin.",
            ],
            bullets: [
              "Baskıdan önce kodu gerçek bir telefon kamerasıyla test edin.",
              "Güvenilir tarama için koyu ve açık zemin arasında güçlü kontrast kullanın.",
              "Kodun çevresinde boşluk bırakın — üzerini tasarımla kapatmayın.",
            ],
          },
          {
            h2: "QR kod için en iyi uygulamalar",
            paragraphs: [
              "Baskı öncesi hata kontrolü yapın: birkaç yanlış modül, kodun tamamını okunmaz hale getirebilir. Hedef bir URL ise, kodu daha sonra değiştirebileceğiniz kısa bir yönlendirmeye bağlayın; böylece bağlantı güncellenince yeniden bastırmanız gerekmez.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-base64-encoding",
    relatedTools: ["base64", "image-to-base64", "url-encoder"],
    content: {
      en: {
        title: "What is Base64 encoding and when should you use it?",
        desc: "Learn how Base64 works, why email, JSON and HTML use it, and how to encode or decode text and images instantly in your browser.",
        intro:
          "Base64 is a way to represent binary data as plain ASCII text. It turns bytes into a safe 64-character alphabet (A-Z, a-z, 0-9, + and /) so data can travel through systems that only understand text.",
        blocks: [
          {
            h2: "Why is Base64 everywhere?",
            paragraphs: [
              "Emails, JSON APIs, CSS and HTML all predate modern binary-safe transport. Base64 lets them embed images, files and raw bytes without corruption. It grows data by about 33%, but the trade-off is universally compatible transport.",
            ],
            bullets: [
              "Inline images in HTML or CSS as data URIs.",
              "Attachments in email (MIME) and JWT payloads.",
              "Storing binary values inside JSON or configuration files.",
            ],
          },
          {
            h2: "How to encode and decode with FreetoolsY",
            paragraphs: [
              "Paste text or a file into the Base64 Encoder and copy the encoded output. The tool also decodes — handy when you receive a Base64 blob from an API and want the original value back. Use image-to-base64 when you specifically need an image as a data URI.",
            ],
          },
          {
            h2: "Base64 is not encryption",
            paragraphs: [
              "Anyone can decode Base64 in a second, so never use it to protect passwords or secrets. Treat it as a format, not security. For sensitive data use a real encryption tool with a key.",
            ],
          },
        ],
      },
      tr: {
        title: "Base64 kodlama nedir ve ne zaman kullanılır?",
        desc: "Base64'ün nasıl çalıştığını, e-posta, JSON ve HTML'nin onu neden kullandığını ve tarayıcınızda metin veya görselleri nasıl encode/decode edeceğinizi öğrenin.",
        intro:
          "Base64, ikili veriyi düz ASCII metin olarak temsil etmenin bir yoludur. Baytları güvenli 64 karakterlik bir alfabeye (A-Z, a-z, 0-9, + ve /) dönüştürür; böylece veri yalnızca metin anlayan sistemlerde güvenle taşınabilir.",
        blocks: [
          {
            h2: "Base64 neden her yerde?",
            paragraphs: [
              "E-postalar, JSON API'ler, CSS ve HTML ikili veriye güvenli taşımanın yaygınlaşmasından önce ortaya çıktı. Base64 bu sistemlerin görsel, dosya ve ham baytları bozulmadan gömmesini sağlar. Veriyi yaklaşık %33 büyütür, ancak bedeli evrensel uyumlu taşımadır.",
            ],
            bullets: [
              "HTML veya CSS'te data URI olarak satır içi görseller.",
              "E-posta ekleri (MIME) ve JWT payload'ları.",
              "JSON veya yapılandırma dosyalarında ikili değer saklama.",
            ],
          },
          {
            h2: "FreetoolsY ile nasıl encode/decode edilir?",
            paragraphs: [
              "Metni veya bir dosyayı Base64 Encoder'a yapıştırın ve çıktıyı kopyalayın. Araç aynı zamanda decode eder; bir API'den Base64 blob aldığınızda orijinal değere dönmek için idealdir. Görseli özellikle data URI olarak istiyorsanız image-to-base64 aracını kullanın.",
            ],
          },
          {
            h2: "Base64 şifreleme değildir",
            paragraphs: [
              "Base64 bir saniyede çözülebilir; şifreleri veya sırları korumak için asla kullanmayın. Onu bir format olarak görün, güvenlik olarak değil. Gizli veriler için anahtarlı gerçek bir şifreleme aracı kullanın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-calculate-bmi",
    relatedTools: ["bmi-calculator", "ideal-weight-calculator", "body-fat-calculator"],
    content: {
      en: {
        title: "What is BMI and how do you calculate it?",
        desc: "Body Mass Index explained: the formula, the categories, its limits, and how to check your BMI in one click with FreetoolsY.",
        intro:
          "BMI (Body Mass Index) is a quick number that relates your weight to your height. It is the most widely used screening tool for weight categories, calculated as weight in kilograms divided by height in meters squared.",
        blocks: [
          {
            h2: "The BMI formula",
            paragraphs: [
              "BMI = weight (kg) / height (m)^2. Enter those two values into the BMI Calculator and it returns your index and your category: underweight, normal, overweight or obese, using the standard WHO ranges.",
            ],
            bullets: [
              "Below 18.5: underweight.",
              "18.5-24.9: normal weight.",
              "25-29.9: overweight.",
              "30 and above: obese.",
            ],
          },
          {
            h2: "Where BMI is useful and where it is not",
            paragraphs: [
              "BMI is a cheap, reproducible population indicator. For individuals it can mislead: athletes with high muscle mass often land in the overweight range, while older adults can be normal-weight yet frail. Use BMI as a starting point, and pair it with body fat percentage or waist measurement for a fuller picture — FreetoolsY has a Body Fat Calculator for that.",
            ],
          },
          {
            h2: "How to use the tool",
            paragraphs: [
              "Enter height and weight, then read the result instantly. The calculator shows the exact BMI value and the category, so you can track changes over time from the same starting data.",
            ],
          },
        ],
      },
      tr: {
        title: "Vücut Kitle İndeksi (BMI) nedir ve nasıl hesaplanır?",
        desc: "Vücut Kitle İndeksi formülü, kategorileri, sınırları ve FreetoolsY ile BMI'ınızı tek tıkla nasıl ölçeceğiniz.",
        intro:
          "Vücut Kitle İndeksi (BMI), kilonuzu boyunuzla ilişkilendiren hızlı bir ölçüttür. Kilo kategorileri için en yaygın kullanılan tarama araçlarından biridir; kilonun (kg) boyun metre cinsinden karesine bölünmesiyle hesaplanır.",
        blocks: [
          {
            h2: "BMI formülü",
            paragraphs: [
              "BMI = kilo (kg) / boy (m)^2. Bu iki değeri BMI Hesaplayıcı'ya girin; sonuç olarak endeksinizi ve kategorinizi verir: zayıf, normal, kilolu veya obez — standart WHO aralıklarına göre.",
            ],
            bullets: [
              "18.5 altı: zayıf.",
              "18.5-24.9: normal kilo.",
              "25-29.9: kilolu.",
              "30 ve üzeri: obez.",
            ],
          },
          {
            h2: "BMI nerede işe yarar, nerede yanıltır?",
            paragraphs: [
              "BMI ucuz ve tekrarlanabilir bir toplum ölçütüdür. Bireyler için yanıltıcı olabilir: kas oranı yüksek sporcular genellikle kilolu aralığına düşerken, yaşlı yetişkinler normal kiloda olup kırılgan olabilir. BMI'ı başlangıç noktası olarak kullanın ve vücut yağ oranı veya bel ölçüsüyle tamamlayın — FreetoolsY bunun için bir Vücut Yağ Hesaplayıcı sunar.",
            ],
          },
          {
            h2: "Araç nasıl kullanılır?",
            paragraphs: [
              "Boy ve kilonuzu girin, sonucu anında okuyun. Hesaplayıcı tam BMI değerini ve kategoriyi gösterir; aynı başlangıç verisiyle zaman içindeki değişimi takip edebilirsiniz.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-create-strong-passwords",
    relatedTools: ["password-generator", "password-strength-checker", "random-string-generator"],
    content: {
      en: {
        title: "How to create strong passwords and test their strength",
        desc: "Password security made simple: what makes a password strong, how a generator creates secure passwords, and how to check strength in real time.",
        intro:
          "Most account takeovers come from weak, reused or predictable passwords. A strong password is long, random and unique per site. This guide shows how to generate one and how to verify its strength before you use it.",
        blocks: [
          {
            h2: "What actually makes a password strong?",
            paragraphs: [
              "Length beats complexity. A 16-character random password has trillions of times more combinations than an 8-character one, even if the short one has symbols. The best approach is a generator that picks from a large alphabet: upper and lower case, digits and symbols, with no word patterns an attacker could guess.",
            ],
          },
          {
            h2: "Generate and verify with FreetoolsY",
            paragraphs: [
              "Use the Password Generator to create a long, random password and copy it into your password manager. Before committing, paste it into the Password Strength Checker to see an instant score and get specific feedback on length and variety.",
            ],
            bullets: [
              "Use a unique password for every account.",
              "Store them in a password manager, not a note file.",
              "Enable two-factor authentication where possible.",
            ],
          },
          {
            h2: "What about passphrases?",
            paragraphs: [
              "A passphrase — several random words joined together — is easier to type and memorize while staying strong. The Random String Generator can build memorable combinations too, giving you the same protection with less friction.",
            ],
          },
        ],
      },
      tr: {
        title: "Güçlü şifre nasıl oluşturulur ve gücü nasıl test edilir?",
        desc: "Şifre güvenliği sade anlatımla: şifreyi güçlü yapan şey, üreticinin nasıl güvenli şifre oluşturduğu ve gücünün anlık nasıl kontrol edileceği.",
        intro:
          "Hesap ele geçirmelerinin çoğu zayıf, tekrar kullanılan veya tahmin edilebilir şifrelerden gelir. Güçlü bir şifre uzun, rastgele ve her site için benzersizdir. Bu rehber, güçlü şifrenin nasıl üretileceğini ve kullanmadan önce gücünün nasıl doğrulanacağını gösterir.",
        blocks: [
          {
            h2: "Şifreyi asıl güçlü yapan nedir?",
            paragraphs: [
              "Uzunluk, karmaşıklığı yener. 16 karakterlik rastgele bir şifre, sembollü olsa bile 8 karakterli olandan trilyonlarca kat fazla kombinasyona sahiptir. En iyi yaklaşım, büyük bir alfabeden seçim yapan üreticidir: büyük/küçük harf, rakam ve sembol; saldırganın tahmin edebileceği kelime örüntüleri olmadan.",
            ],
          },
          {
            h2: "FreetoolsY ile üretin ve doğrulayın",
            paragraphs: [
              "Şifre Oluşturucu ile uzun ve rastgele bir şifre üretin, ardından şifre yöneticinize kopyalayın. Kullanmadan önce Şifre Gücü Kontrol aracına yapıştırın; anlık puan ve uzunluk/çeşitlilik hakkında somut geri bildirim alın.",
            ],
            bullets: [
              "Her hesap için benzersiz bir şifre kullanın.",
              "Şifreleri not dosyasına değil, şifre yöneticisine kaydedin.",
              "Mümkünse iki faktörlü doğrulamayı açın.",
            ],
          },
          {
            h2: "Peki parola cümleleri?",
            paragraphs: [
              "Parola cümlesi — birkaç rastgele kelimenin birleşimi — hem güçlü kalır hem yazması ve hatırlaması kolaydır. Rastgele Metin Oluşturucu da akılda kalıcı kombinasyonlar üretebilir; aynı korumayı daha az sürtünmeyle sunar.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-convert-unix-timestamps",
    relatedTools: ["unix-timestamp-converter", "date-difference"],
    content: {
      en: {
        title: "Unix timestamp converter: how Unix time works",
        desc: "Understand Unix time, why developers store timestamps instead of dates, and how to convert seconds or milliseconds to a human-readable date.",
        intro:
          "A Unix timestamp is the number of seconds that have passed since 1 January 1970 00:00:00 UTC (the Unix epoch). Developers store this number instead of a date because it is unambiguous across time zones and easy to compare.",
        blocks: [
          {
            h2: "Why timestamps not dates?",
            paragraphs: [
              "A string like '25/09/2026' is ambiguous — is it September 25th or 25th of September? A timestamp has no time zone, no format and no locale, so it travels between servers and languages without misinterpretation. Databases, JWT tokens and API logs all use them.",
            ],
          },
          {
            h2: "Convert with FreetoolsY",
            paragraphs: [
              "Paste a Unix timestamp into the Unix Timestamp Converter. It reads seconds, milliseconds and microseconds, shows the UTC time and your local time, and includes a copy-friendly ISO string for logs and tests.",
            ],
            bullets: [
              "Convert back and forth: date to timestamp works too.",
              "Check whether the source used seconds (10 digits) or milliseconds (13 digits).",
              "Use the 'now' button to capture the current moment exactly.",
            ],
          },
          {
            h2: "Common mistakes",
            paragraphs: [
              "The most frequent bug is a missing zero: multiplying seconds by 1000 in JavaScript (or dividing by 1000 in other languages) turns a valid timestamp into a far-future or far-past date. The Date Difference tool helps verify the span between two such moments.",
            ],
          },
        ],
      },
      tr: {
        title: "Unix zaman damgası dönüştürücü: Unix saat nasıl çalışır?",
        desc: "Unix zamanını, geliştiricilerin tarih yerine neden zaman damgası sakladığını ve saniye veya milisaniyeyi okunabilir tarihe nasıl çevireceğinizi öğrenin.",
        intro:
          "Unix zaman damgası, 1 Ocak 1970 00:00:00 UTC'den (Unix epoch) bu yana geçen saniye sayısıdır. Geliştiriciler bunu tarih yerine saklar çünkü saat dilimleri arasında belirsizlik yaratmaz ve karşılaştırması kolaydır.",
        blocks: [
          {
            h2: "Neden tarih değil zaman damgası?",
            paragraphs: [
              "'25/09/2026' gibi bir metin belirsizdir — 25 Eylül mü, yoksa 25'inci Eylül mü? Zaman damgasının saat dilimi, formatı ve yereli yoktur; bu yüzden sunucular ve diller arasında yanlış anlaşılmadan dolaşır. Veritabanları, JWT token'ları ve API logları hep bunları kullanır.",
            ],
          },
          {
            h2: "FreetoolsY ile dönüştürün",
            paragraphs: [
              "Unix zaman damgasını Unix Zaman Damgası Dönüştürücü'ye yapıştırın. Saniye, milisaniye ve mikrosaniyeyi okur; UTC saatini ve yerel saatinizi gösterir; log ve testler için kopyalanabilir ISO metni sunar.",
            ],
            bullets: [
              "Ters yön de çalışır: tarihten zaman damgası üretebilirsiniz.",
              "Kaynağın saniye (10 hane) mi milisaniye (13 hane) mi kullandığını kontrol edin.",
              "'Şimdi' butonuyla anın tam değerini yakalayın.",
            ],
          },
          {
            h2: "Sık yapılan hatalar",
            paragraphs: [
              "En yaygın hata sıfır eklemektir: JavaScript'te saniye değerini 1000 ile çarpmak (veya başka dillerde 1000'e bölmek) geçerli bir zaman damgasını uzak geleceğe ya da uzak geçmişe taşır. Tarih Farkı aracı, iki an arasındaki süreyi doğrulamaya yardımcı olur.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "json-vs-csv-when-to-use",
    relatedTools: ["json-csv-converter", "json-formatter"],
    content: {
      en: {
        title: "JSON vs CSV: which format should you use?",
        desc: "Compare JSON and CSV for data exchange, import or export, and convert between both formats without losing structure.",
        intro:
          "JSON and CSV are the two most common formats for moving tabular data between applications. CSV is a simple grid of rows and columns; JSON is a nested, typed structure. Each is better for different jobs.",
        blocks: [
          {
            h2: "CSV: simple and universal",
            paragraphs: [
              "CSV is a plain-text table. Spreadsheets, database tools and practically every import feature read it, which makes it ideal for exporting reports or moving data between systems. The weakness: no nesting, no types, and no obvious way to represent a hierarchy or an empty cell vs a missing value.",
            ],
          },
          {
            h2: "JSON: structure and types",
            paragraphs: [
              "JSON supports objects, arrays, numbers, booleans and null, so it mirrors how applications actually think about data. It is the default for APIs and configuration. The weakness: it is verbose, and flattening a deep structure into a spreadsheet takes extra work.",
            ],
            bullets: [
              "Use CSV when a human will open it in Excel or Google Sheets.",
              "Use JSON when an API, config or frontend consumes the data.",
            ],
          },
          {
            h2: "Convert between them",
            paragraphs: [
              "The Json Csv Converter flattens a JSON array of objects into CSV columns, or rebuilds the nested structure back from CSV. Combine it with the Json Formatter to inspect the structure first — formatting before converting reveals exactly how the rows will map.",
            ],
          },
        ],
      },
      tr: {
        title: "JSON vs CSV: hangi formatı kullanmalısınız?",
        desc: "Veri değişimi, içe/dışa aktarma için JSON ve CSV'yi karşılaştırın ve yapıyı bozmadan iki format arasında dönüştürün.",
        intro:
          "JSON ve CSV, uygulamalar arasında tablo verisi taşımak için en yaygın iki formattır. CSV, satır ve sütunlardan oluşan basit bir ızgaradır; JSON ise iç içe, tipli bir yapıdır. Her biri farklı işler için daha iyidir.",
        blocks: [
          {
            h2: "CSV: basit ve evrensel",
            paragraphs: [
              "CSV, düz metin tablosudur. Elektronik tablolar, veritabanı araçları ve neredeyse tüm içe aktarma özellikleri onu okur; rapor dışa aktarmak veya veriyi sistemler arasında taşımak için idealdir. Zayıflığı: iç içelik, tipler yoktur; hiyerarşiyi veya boş hücreyle eksik değer arasındaki farkı temsil etmek zordur.",
            ],
          },
          {
            h2: "JSON: yapı ve tipler",
            paragraphs: [
              "JSON; nesneleri, dizileri, sayıları, boolean'ları ve null'u destekler; böylece uygulamaların veriyi gerçekte nasıl düşündüğünü yansıtır. API'ler ve yapılandırma için varsayılandır. Zayıflığı: hızlı büyür ve derin bir yapıyı elektronik tabloya düzleştirmek ekstra iş gerektirir.",
            ],
            bullets: [
              "Veriyi bir insan Excel veya Google Sheets'te açacaksa CSV kullanın.",
              "Veriyi bir API, yapılandırma veya frontend tüketecekse JSON kullanın.",
            ],
          },
          {
            h2: "İkisi arasında dönüştürme",
            paragraphs: [
              "JSON CSV Dönüştürücü, JSON nesne dizisini CSV sütunlarına düzleştirir veya iç içe yapıyı CSV'den geri kurar. Önce JSON Formatlayıcı ile yapıyı inceleyin — dönüştürmeden önce biçimlendirmek satırların nasıl eşleşeceğini gösterir.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-convert-color-formats",
    relatedTools: ["color-converter", "color-palette-generator", "image-color-picker"],
    content: {
      en: {
        title: "How to convert hex, RGB and HSL colors",
        desc: "Convert between hex, RGB and HSL, pick colors from images, and generate harmonious palettes with FreetoolsY.",
        intro:
          "Designers and developers switch between color formats constantly: hex in CSS, RGB in code, HSL when tweaking hue and lightness. Converting between them by hand is error-prone; a converter does it instantly with exact values.",
        blocks: [
          {
            h2: "The common formats",
            paragraphs: [
              "Hex (#2563EB) is compact and CSS-friendly. RGB (37, 99, 235) separates red, green and blue channels. HSL (222, 82%, 53%) describes the same color by hue, saturation and lightness, which makes adjustments like 'slightly darker' trivial.",
            ],
          },
          {
            h2: "Convert and sample with FreetoolsY",
            paragraphs: [
              "Paste any color format into the Color Converter to see it in all the others at once. Need a color that is inside an image? Open Image Color Picker, click any pixel and copy its code. To build a whole palette, start from one flat color and let the Palette Generator propose harmonious variations.",
            ],
          },
          {
            h2: "Keep your palette consistent",
            paragraphs: [
              "Save every brand color in one place — a hex dashboard — and reference it everywhere. Small shifts in lightness change perceived color more than small shifts in hue, so prefer HSL when you tune a shade.",
            ],
          },
        ],
      },
      tr: {
        title: "HEX, RGB ve HSL renkleri nasıl dönüştürülür?",
        desc: "HEX, RGB ve HSL arasında dönüştürme yapın, görsellerden renk seçin ve FreetoolsY ile uyumlu paletler üretin.",
        intro:
          "Tasarımcılar ve geliştiriciler renk formatları arasında sürekli geçiş yapar: CSS'te hex, kodda RGB, ton ve parlaklığı ayarlarken HSL. Elle dönüştürme hataya açıktır; bir çevirici tam değerlerle anında sonuç verir.",
        blocks: [
          {
            h2: "Yaygın formatlar",
            paragraphs: [
              "HEX (#2563EB) kompakt ve CSS uyumludur. RGB (37, 99, 235) kırmızı, yeşil ve mavi kanalları ayırır. HSL (222, 82%, 53%) aynı rengi ton, doygunluk ve parlaklıkla tanımlar; 'biraz daha koyu' gibi ayarlamaları kolaylaştırır.",
            ],
          },
          {
            h2: "FreetoolsY ile dönüştürün ve örnekleyin",
            paragraphs: [
              "Herhangi bir renk formatını Renk Dönüştürücü'ye yapıştırın; hepsini aynı anda görün. Görselin içindeki bir renk mi gerekiyor? Görselden Renk Seç'i açın, herhangi bir piksele tıklayın ve kodunu kopyalayın. Bütün bir palet için tek bir düz renkten başlayın; Palet Oluşturucu uyumlu varyasyonlar önersin.",
            ],
          },
          {
            h2: "Paletinizi tutarlı tutun",
            paragraphs: [
              "Her marka rengini tek yerde — bir hex panosunda — saklayın ve her yerde ona atıfta bulunun. Parlaklıktaki küçük kaymalar, ton farklarından daha fazla algısal değişim yaratır; bu yüzden ton ayarlarken HSL'yi tercih edin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-check-color-contrast-wcag",
    relatedTools: ["wcag-contrast-checker", "color-converter"],
    content: {
      en: {
        title: "How to check color contrast for WCAG accessibility",
        desc: "Test foreground/background contrast for WCAG AA and AAA, and make sure every visitor can read your interface.",
        intro:
          "Color contrast is the difference in brightness between text and its background. When it is too low, many users cannot read the content. WCAG defines concrete ratios — 4.5:1 for normal text, 3:1 for large text — and a checker tells you in seconds whether a pair passes.",
        blocks: [
          {
            h2: "The ratios that matter",
            paragraphs: [
              "WCAG AA requires 4.5:1 for normal-size text and 3:1 for large text (18px+ or 14px bold). AAA raises the bars to 7:1 and 4.5:1. Interfaces that pass these ratios are readable for people with low vision and in sunlight.",
            ],
            bullets: [
              "AA: minimum for public sites.",
              "AAA: the stricter standard for text-heavy content.",
              "Graphic elements and icons need 3:1 as well.",
            ],
          },
          {
            h2: "Check a pair with FreetoolsY",
            paragraphs: [
              "Enter your foreground and background colors into the WCAG Contrast Checker. It computes the exact ratio and instantly marks whether the pair passes AA or AAA. Adjust the values live until a pair you like is compliant — no guessing.",
            ],
          },
          {
            h2: "Design with contrast first",
            paragraphs: [
              "Pick text and background colors from the same palette, then verify before you ship the component. Combine the Contrast Checker with the Color Converter to test the exact hex values your CSS uses.",
            ],
          },
        ],
      },
      tr: {
        title: "WCAG erişilebilirliği için renk kontrastı nasıl kontrol edilir?",
        desc: "Metin ve zemin arasındaki kontrastı WCAG AA ve AAA için test edin; her ziyaretçinin arayüzünüzü okuyabildiğinden emin olun.",
        intro:
          "Renk kontrastı, metin ile zemini arasındaki parlaklık farkıdır. Çok düşük olduğunda birçok kullanıcı içeriği okuyamaz. WCAG somut oranlar tanımlar — normal metin için 4.5:1, büyük metin için 3:1 — ve bir denetleyici saniyeler içinde çiftin geçerli olup olmadığını söyler.",
        blocks: [
          {
            h2: "Önemli oranlar",
            paragraphs: [
              "WCAG AA, normal boyutlu metin için 4.5:1, büyük metin için (18px+ veya 14px koyu) 3:1 ister. AAA çıtayı 7:1 ve 4.5:1'e yükseltir. Bu oranları geçen arayüzler düşük görüşlü kişiler ve gün ışığında okunabilir.",
            ],
            bullets: [
              "AA: herkese açık siteler için minimum.",
              "AAA: metin ağırlıklı içerik için daha katı standart.",
              "Grafik öğeler ve ikonlar da 3:1 gerektirir.",
            ],
          },
          {
            h2: "FreetoolsY ile bir çifti test edin",
            paragraphs: [
              "WCAG Kontrast Denetleyici'ye metin ve zemin renginizi girin. Tam oranı hesaplar ve çiftin AA veya AAA'yı geçip geçmediğini anında gösterir. Sevdiğiniz çift uyumlu olana kadar değerleri canlı ayarlayın — tahmin yok.",
            ],
          },
          {
            h2: "Önce kontrastla tasarlayın",
            paragraphs: [
              "Metin ve zemin renklerini aynı paletten seçin, ardından bileşeni yayınlamadan önce doğrulayın. Kontrast Denetleyici'yi Renk Dönüştürücü ile birleştirip CSS'inizde kullandığınız tam hex değerlerini test edin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-remove-emoji-from-text",
    relatedTools: ["emoji-remover", "punctuation-remover", "text-escape-unescape"],
    content: {
      en: {
        title: "How to remove emojis from any text",
        desc: "Clean emojis and decorative symbols out of text for publishing, data export or plain copy. Instant, free and entirely in your browser.",
        intro:
          "Emojis add personality, but they get in the way when you publish in plain text, push data into old systems or want a clean copy of a message. Removing them by hand is tedious — a one-click remover scans the text, drops every emoji and symbol, and returns pure characters in milliseconds.",
        blocks: [
          {
            h2: "Why would you strip emojis from text?",
            paragraphs: [
              "Some content management workflows reject Unicode pictographs, certain databases mis-handle emoji ranges, and print or legacy text renderers replace them with empty boxes. Even simple jobs like submitting form text or formatting a newsletter can benefit from a symbol-free version.",
              "Beyond publishing, emoji removal helps when you analyze text with scripts that only expect letters, or when you repurpose a captioned photo post as a plain-text caption elsewhere.",
            ],
          },
          {
            h2: "Remove emojis with FreetoolsY",
            paragraphs: [
              "Open the Emoji Remover tool, paste your text and the tool strips emojis, flags, symbols and the invisible variation selectors attached to them. The cleaned output appears instantly and copies with one click.",
            ],
            bullets: [
              "Paste the mixed text (social caption, form field, chat export).",
              "The tool cleans emoji and decorative ranges automatically.",
              "Copy the cleaned text and use it anywhere.",
            ],
          },
          {
            h2: "What counts as an emoji?",
            paragraphs: [
              "Emojis live in several Unicode blocks: pictographs such as faces and animals, flags, common symbols and dingbats, plus invisible variation selectors that follow them. A good remover handles all of these, including multi-code-point emojis made with joining characters.",
              "The FreetoolsY tool treats the whole set as one cleaning pass, so a flag, a skin-tone sequence and a rainbow emoji all disappear and leave normal characters untouched.",
            ],
          },
        ],
      },
      tr: {
        title: "Metinden emojiler nasıl kaldırılır?",
        desc: "Yayın, veri aktarımı veya düz metin için metinden emojileri ve süsleyici sembolleri temizleyin. Anında, ücretsiz ve tamamen tarayıcınızda.",
        intro:
          "Emojiler karakter katar, ancak düz metin yayınlarken, veriyi eski sistemlere aktarırken veya bir mesajın temiz bir kopyasını almak istediğinizde engel olur. Elle temizlemek yorucudur — tek tıkla çalışan bir kaldırıcı metni tarar, her emojiyi ve sembolü atar ve milisaniyeler içinde sadece karakterleri bırakır.",
        blocks: [
          {
            h2: "Metinden emojileri neden kaldırırsınız?",
            paragraphs: [
              "Bazı içerik yönetimi akışları Unicode piktografları reddeder, kimi veritabanları emoji aralıklarını yanlış işler ve baskı veya eski metin oluşturucular onları boş kutularla değiştirir. Form metni göndermek veya bülten biçimlendirmek gibi basit işler bile sembolsüz bir sürümden faydalanır.",
              "Yayıncılığın ötesinde, yalnızca harf bekleyen betiklerle metin analiz ettiğinizde veya altyazılı bir fotoğraf gönderisini başka yerde düz metin başlık olarak yeniden kullandığınızda emoji temizliği yardımcı olur.",
            ],
          },
          {
            h2: "FreetoolsY ile emojileri kaldırın",
            paragraphs: [
              "Emoji Kaldırıcı aracını açın, metninizi yapıştırın; araç emojileri, bayrakları, sembolleri ve onlara bağlı görünmez varyasyon seçicilerini temizler. Temizlenmiş çıktı anında görünür ve tek tıkla kopyalanır.",
            ],
            bullets: [
              "Karışık metni yapıştırın (sosyal başlık, form alanı, sohbet dışa aktarımı).",
              "Araç emoji ve süsleyici aralıklarını otomatik temizler.",
              "Temizlenmiş metni kopyalayın ve istediğiniz yerde kullanın.",
            ],
          },
          {
            h2: "Neler emoji sayılır?",
            paragraphs: [
              "Emojiler birkaç Unicode bloğunda bulunur: yüzler ve hayvanlar gibi piktograflar, bayraklar, yaygın semboller ve dingbatlar ile onları izleyen görünmez varyasyon seçicileri. İyi bir kaldırıcı, birleştirme karakterleriyle yapılan çok kod noktalı emojiler dahil tüm bunları ele alır.",
              "FreetoolsY aracı tüm kümeyi tek bir temizleme geçişi olarak işler; bayrak, ten tonu dizisi ve gökkuşağı emojisi yok olur, normal karakterler olduğu gibi kalır.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "totp-two-factor-authentication-explained",
    relatedTools: ["totp-generator", "password-generator", "hmac-generator"],
    content: {
      en: {
        title: "TOTP and 2FA: how time-based codes work",
        desc: "Understand time-based one-time passwords (TOTP), why two-factor authentication protects accounts, and how the code is generated.",
        intro:
          "Two-factor authentication (2FA) asks for something beyond your password when you log in. TOTP — time-based one-time password — is the mechanism behind authenticator apps: a six-digit code that changes every thirty seconds and is valid only for that short window.",
        blocks: [
          {
            h2: "Why use two-factor authentication?",
            paragraphs: [
              "Passwords leak: phishing pages, reused credentials and data breaches expose them daily. A stolen password is useless when the attacker also needs the six-digit code that exists only on your phone at the moment of login. That single extra factor blocks most account takeovers.",
              "TOTP codes are generated offline on your device and never travel over the network until you enter them, which makes them harder to intercept than codes sent by SMS.",
            ],
            bullets: [
              "2FA turns a stolen password alone into a failed login.",
              "TOTP works offline and does not depend on a carrier.",
              "Codes rotate every 30 seconds and expire quickly.",
            ],
          },
          {
            h2: "How is the code computed?",
            paragraphs: [
              "Your phone and the server share a secret key, usually given as a Base32 string when you scan a QR code. The key is combined with the current 30-second time window and signed with the one-way HMAC-SHA1 algorithm. The signature is truncated into a six-digit number — the code you type.",
              "Because time is part of the input, both sides generate the same number only during the same few seconds. Any drift, like a wrong phone clock, breaks the match until it is corrected.",
            ],
          },
          {
            h2: "Generate codes for testing with FreetoolsY",
            paragraphs: [
              "The TOTP Generator lets you paste a Base32 secret and see the current six-digit code live. It is handy for testing keys you created yourself, recovering access during development, or simply understanding how the algorithm behaves.",
            ],
            bullets: [
              "Paste the Base32 secret key into the tool.",
              "Read the current six-digit code and the countdown to the next one.",
              "Only use secrets you trust — treat keys like passwords.",
            ],
          },
        ],
      },
      tr: {
        title: "TOTP ve 2FA: zamana dayalı kodlar nasıl çalışır?",
        desc: "Zamana dayalı tek kullanımlık şifreleri (TOTP), iki adımlı doğrulamanın hesapları neden koruduğunu ve kodun nasıl üretildiğini anlayın.",
        intro:
          "İki adımlı doğrulama (2FA), giriş yaparken parolanızın ötesinde bir şey daha ister. TOTP — zamana dayalı tek kullanımlık şifre — doğrulama uygulamalarının arkasındaki mekanizmadır: her otuz saniyede değişen ve yalnızca o kısa aralıkta geçerli olan altı haneli kod.",
        blocks: [
          {
            h2: "Neden iki adımlı doğrulama kullanmalı?",
            paragraphs: [
              "Parolalar sızar: kimlik avı sayfaları, yeniden kullanılan kimlik bilgileri ve veri ihlalleri onları her gün ele geçirir. Saldırgan, giriş anında yalnızca telefonunuzda bulunan altı haneli koda da ihtiyaç duyuyorsa çalınmış bir parola işe yaramaz. Bu tek ek faktör çoğu hesap ele geçirmeyi engeller.",
              "TOTP kodları cihazınızda çevrimdışı üretilir ve siz girene kadar ağ üzerinden dolaşmaz; bu onları SMS ile gönderilen kodlardan daha zor ele geçirilir kılar.",
            ],
            bullets: [
              "2FA, tek başına çalınmış bir parolayı başarısız girişe çevirir.",
              "TOTP çevrimdışı çalışır ve operatöre bağımlı değildir.",
              "Kodlar her 30 saniyede yenilenir ve hızla geçerliliğini yitirir.",
            ],
          },
          {
            h2: "Kod nasıl hesaplanır?",
            paragraphs: [
              "Telefonunuz ve sunucu, QR kodunu taradığınızda genellikle Base32 dizesi olarak verilen gizli bir anahtarı paylaşır. Anahtar, güncel 30 saniyelik zaman penceresiyle birleştirilir ve tek yönlü HMAC-SHA1 algoritmasıyla imzalanır. İmza, sizin yazdığınız altı haneli sayıya dönüştürülür.",
              "Zaman girişin bir parçası olduğundan iki taraf aynı sayıyı yalnızca aynı birkaç saniye içinde üretir. Yanlış telefon saati gibi bir kayma, düzeltilene kadar eşleşmeyi bozar.",
            ],
          },
          {
            h2: "FreetoolsY ile test için kod üretin",
            paragraphs: [
              "TOTP Kod Üretici, bir Base32 sırrı yapıştırmanıza ve güncel altı haneli kodu canlı görmenize olanak tanır. Kendi oluşturduğunuz anahtarları test etmek, geliştirme sırasında erişimi kurtarmak veya algoritmanın davranışını anlamak için kullanışlıdır.",
            ],
            bullets: [
              "Base32 gizli anahtarı araca yapıştırın.",
              "Güncel altı haneli kodu ve bir sonrakine kalan süreyi okuyun.",
              "Yalnızca güvendiğiniz sırları kullanın — anahtarları parola gibi saklayın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-a-mime-type",
    relatedTools: ["mime-type-finder", "image-to-base64"],
    content: {
      en: {
        title: "What is a MIME type and why does it matter?",
        desc: "Learn how MIME types label files for browsers and servers, where to find them and how to look one up from any extension.",
        intro:
          "A MIME type is a standard label like image/png or application/json that tells software what kind of content a file contains. It is the reason a browser opens a JPG instead of downloading it, the reason a PDF renders inline, and a frequent source of upload errors when it is wrong.",
        blocks: [
          {
            h2: "The anatomy of a MIME type",
            paragraphs: [
              "A MIME type has two parts: a main type that groups broad categories — text, image, audio, video, application — and a subtype that names the exact format. The pair is separated by a slash, so image/webp says 'an image in WebP format'.",
              "Sticking to the registered label matters: a browser checks it when deciding how to handle a file, and mislabeling an upload as application/octet-stream forces a download instead of an inline preview.",
            ],
          },
          {
            h2: "Common MIME types you will meet",
            paragraphs: [
              "The ones that show up most often are text/html and text/css for web pages, text/javascript for scripts, image/png and image/jpeg for graphics, application/pdf for documents and application/json for API data.",
            ],
            bullets: [
              "text/html — web pages.",
              "text/css, text/javascript — styling and scripts.",
              "image/jpeg, image/png, image/webp — common image formats.",
              "application/json — API payloads.",
            ],
          },
          {
            h2: "Look up any extension with FreetoolsY",
            paragraphs: [
              "The MIME Type Finder answers two questions. Enter an extension like svg and get its label instantly, or search the other direction — a type like audio — and see every matching extension. Useful when configuring a server, validating uploads or writing API contracts.",
            ],
          },
        ],
      },
      tr: {
        title: "MIME türü nedir ve neden önemlidir?",
        desc: "MIME türlerinin tarayıcılar ve sunucular için dosyaları nasıl etiketlediğini, nerede bulunduğunu ve herhangi bir uzantıdan nasıl bulunacağını öğrenin.",
        intro:
          "MIME türü, image/png veya application/json gibi, yazılıma bir dosyanın içerik türünü bildiren standart bir etikettir. Tarayıcının bir JPG'yi indirmek yerine açmasının, bir PDF'nin satır içi görüntülenmesinin ve yanlış olduğunda yükleme hatalarının sık görünen nedenidir.",
        blocks: [
          {
            h2: "Bir MIME türünün yapısı",
            paragraphs: [
              "MIME türü iki kısımdan oluşur: geniş kategorileri gruplayan ana tür — text, image, audio, video, application — ve tam biçimi adlandıran alt tür. Çift eğik çizgiyle ayrılır; image/webp 'WebP biçiminde bir görsel' der.",
              "Kayıtlı etikete bağlı kalmak önemlidir: tarayıcı bir dosyayı nasıl ele alacağına karar verirken onu kontrol eder ve bir yüklemeyi application/octet-stream olarak yanlış etiketlemek, satır içi önizleme yerine indirme zorunluluğu yaratır.",
            ],
          },
          {
            h2: "Karşılaşacağınız yaygın MIME türleri",
            paragraphs: [
              "En sık görecekleriniz şunlardır: web sayfaları için text/html ve text/css, betikler için text/javascript, grafikler için image/png ve image/jpeg, belgeler için application/pdf ve API verileri için application/json.",
            ],
            bullets: [
              "text/html — web sayfaları.",
              "text/css, text/javascript — stil ve betikler.",
              "image/jpeg, image/png, image/webp — yaygın görsel biçimleri.",
              "application/json — API yükleri.",
            ],
          },
          {
            h2: "FreetoolsY ile herhangi bir uzantıyı bulun",
            paragraphs: [
              "MIME Türü Bulucu iki soruyu yanıtlar. svg gibi bir uzantı girin ve etiketi anında görün; ya da ters yönde arayın — ses gibi bir tür — tüm eşleşen uzantıları görün. Sunucu yapılandırırken, yüklemeleri doğrularken veya API sözleşmeleri yazarken kullanışlıdır.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-calculate-electricity-cost",
    relatedTools: ["electricity-cost-calculator", "fuel-cost-calculator"],
    content: {
      en: {
        title: "How to calculate the electricity cost of an appliance",
        desc: "Turn wattage and usage hours into monthly and yearly cost. A simple formula, walked through with an energy cost calculator.",
        intro:
          "Every appliance carries a power rating in watts, and your bill charges per kilowatt-hour. The cost of a device is simply its kilowatts multiplied by how many hours it runs, multiplied by your price per kWh. That short formula tells you which devices eat your electricity bill.",
        blocks: [
          {
            h2: "The watt-to-cost formula",
            paragraphs: [
              "Convert watts to kilowatts by dividing by 1000. A 2000-watt heater is 2 kW. Multiply by the hours you run it in a day, then by the days in the period. That gives consumption in kWh. Multiply by your unit price — for example 2 kW times 3 hours is 6 kWh per day; at a price of 0.30 per kWh that device costs 1.80 per day.",
              "Small devices mislead because they look harmless: a 60-watt TV on 6 hours a day uses about 10.8 kWh per month, while an idle or old fridge may quietly pass it.",
            ],
            bullets: [
              "Energy (kWh) = watts ÷ 1000 × hours × days.",
              "Cost = energy × price per kWh.",
              "Check your bill for the exact rate you pay.",
            ],
          },
          {
            h2: "Estimate it automatically with FreetoolsY",
            paragraphs: [
              "The Electricity Cost Calculator takes the four inputs — wattage, hours per day, days per month and your kWh price — and returns monthly and yearly consumption plus the expected cost for each period. Adjust the hours and watch the annual cost move live.",
            ],
          },
          {
            h2: "Where to save first",
            paragraphs: [
              "Start with high-power, frequently used devices: heaters, irons, kettles and dryers. Cut the hours there before replacing anything, then compare replacement options with the same formula. Small changes in daily usage compound into large annual savings.",
            ],
          },
        ],
      },
      tr: {
        title: "Bir cihazın elektrik maliyeti nasıl hesaplanır?",
        desc: "Güç (watt) ve kullanım saatlerini aylık ve yıllık maliyete dönüştürün. Elektrik tüketimi hesaplayıcısıyla adım adım basit bir formül.",
        intro:
          "Her cihaz watt cinsinden bir güç değeri taşır ve faturanız kilovat-saat üzerinden kesilir. Bir cihazın maliyeti, kilovat değeri çarpı çalıştığı saat sayısı çarpı kWh fiyatınızın toplamıdır. Bu kısa formül, elektrik faturanızı hangi cihazların yediğini söyler.",
        blocks: [
          {
            h2: "Watt'tan maliyete formül",
            paragraphs: [
              "Watt'ı 1000'e bölerek kilovata çevirin. 2000 watt'lık bir ısıtıcı 2 kW'dır. Günde çalıştırdığınız saatle, ardından dönemdeki gün sayısıyla çarpın. Bu, kWh cinsinden tüketimi verir. Birim fiyatınızla çarpın — örneğin 2 kW çarpı 3 saat günde 6 kWh eder; kWh başına 0.30 fiyatla bu cihaz günde 1.80 tutar.",
              "Küçük cihazlar zararsız göründükleri için yanıltır: günde 6 saat açık 60 watt'lık bir TV ayda yaklaşık 10.8 kWh kullanırken, beklemede veya eski bir buzdolabı sessizce onu geçebilir.",
            ],
            bullets: [
              "Enerji (kWh) = watt ÷ 1000 × saat × gün.",
              "Maliyet = enerji × kWh fiyatı.",
              "Ödediğiniz tam tarife için faturanızı kontrol edin.",
            ],
          },
          {
            h2: "FreetoolsY ile otomatik tahmin",
            paragraphs: [
              "Elektrik Tüketimi Hesaplayıcı dört girişi — güç, günlük saat, aylık gün ve kWh fiyatınız — alır ve aylık ve yıllık tüketim ile her dönemin beklenen maliyetini döndürür. Saatleri değiştirin ve yıllık maliyetin canlı hareketini izleyin.",
            ],
          },
          {
            h2: "Önce nereden tasarruf edilir?",
            paragraphs: [
              "Yüksek güçlü ve sık kullanılan cihazlarla başlayın: ısıtıcılar, ütüler, su ısıtıcıları ve kurutucular. Bir şeyi değiştirmeden önce buradaki saatleri azaltın; ardından aynı formülle değiştirme seçeneklerini karşılaştırın. Günlük kullanımdaki küçük değişiklikler büyük yıllık tasarruflara dönüşür.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "url-structure-explained",
    relatedTools: ["url-parser", "url-encoder", "slug-generator"],
    content: {
      en: {
        title: "URL structure explained: every part of a web address",
        desc: "Break a URL into protocol, host, path, query and hash. Learn what each piece does and how the browser reads them.",
        intro:
          "Every link you click is a small instruction set. The scheme says how to talk to the server, the host names where it lives, and the path plus query tell it what to return. Understanding the parts turns confusing links into readable sentences.",
        blocks: [
          {
            h2: "Reading a URL from left to right",
            paragraphs: [
              "In https://example.com/blog/post-1?page=2#comments, the scheme https sets a secure connection. The host example.com names the server. /blog/post-1 is the path on that server, ?page=2 is the query, holding extra parameters, and #comments is the fragment, which the browser uses to scroll and never sends to the server.",
              "Each piece has a job, and URLs mix them freely: sites hide hashes for client-side navigation, APIs encode state in the query string, and redirects often rewrite only the path segment.",
            ],
            bullets: [
              "Scheme — https, http: the protocol.",
              "Host — the server name and optional port.",
              "Path — the resource location on the server.",
              "Query — parameters after the ?.",
              "Fragment — the # part, browser-only.",
            ],
          },
          {
            h2: "Why encoding matters",
            paragraphs: [
              "Several characters — spaces, #, ?, & — have special meaning inside a URL. To pass one of them as data, it must be percent-encoded, so a space becomes %20 and a # becomes %23. Broken encoding produces links that point elsewhere or fail entirely.",
              "Keep the slug readable for SEO while encoding inside paths and queries properly — the two goals do not conflict when you use the right tool for each step.",
            ],
          },
          {
            h2: "Inspect and build URLs with FreetoolsY",
            paragraphs: [
              "The URL Parser splits any address into its exact parts using the same parsing rules browsers use, which is great for debugging redirects or reading query parameters. Pair it with the URL Encoder to safely prepare values, and the Slug Generator to create clean paths for content.",
            ],
          },
        ],
      },
      tr: {
        title: "URL yapısı: bir web adresinin her parçası",
        desc: "Bir URL'yi protokol, host, yol, sorgu ve hash olarak ayırın. Her parçanın ne yaptığını ve tarayıcının onları nasıl okuduğunu öğrenin.",
        intro:
          "Tıkladığınız her bağlantı küçük bir talimat kümesidir. Düzen sunucuyla nasıl konuşulacağını, host onun nerede yaşadığını söyler; yol ve sorgu ise ne döndüreceğini belirtir. Parçaları anlamak, kafa karıştırıcı bağlantıları okunabilir cümlelere çevirir.",
        blocks: [
          {
            h2: "URL'yi soldan sağa okumak",
            paragraphs: [
              "https://example.com/blog/post-1?page=2#comments içinde https düzeni güvenli bir bağlantı kurar. example.com host'u sunucuyu adlandırır. /blog/post-1 o sunucudaki yoldur, ?page=2 sorgudur ve ekstra parametreleri taşır, #comments ise fragmandır — tarayıcı kaydırmak için kullanır ve sunucuya asla göndermez.",
              "Her parçanın bir görevi vardır ve URL'ler onları özgürce birleştirir: siteler istemci tarafı gezinme için karma içinde gizler, API'ler durumu sorgu dizesinde kodlar, yönlendirmeler çoğu zaman yalnızca yol bölümünü yeniden yazar.",
            ],
            bullets: [
              "Düzen — https, http: protokol.",
              "Host — sunucu adı ve isteğe bağlı port.",
              "Yol — sunucudaki kaynağın konumu.",
              "Sorgu — ? işaretinden sonraki parametreler.",
              "Fragman — yalnızca tarayıcının kullandığı # kısmı.",
            ],
          },
          {
            h2: "Kodlama neden önemlidir?",
            paragraphs: [
              "Boşluk, #, ?, & gibi birkaç karakter URL içinde özel anlam taşır. Bunlardan birini veri olarak iletmek için yüzde kodlaması gerekir; boşluk %20, # ise %23 olur. Bozuk kodlama, başka yeri gösteren veya tamamen başarısız bağlantılar üretir.",
              "SEO için slug'ı okunabilir tutun ve yol ile sorguları uygun şekilde kodlayın — her adımda doğru aracı kullandığınızda iki hedef çatışmaz.",
            ],
          },
          {
            h2: "FreetoolsY ile URL'leri inceleyin ve oluşturun",
            paragraphs: [
              "URL Ayrıştırıcı, tarayıcıların kullandığı kurallarla her adresi kesin parçalarına ayırır; yönlendirme hatalarını ayıklamak veya sorgu parametrelerini okumak için harikadır. Değerleri güvenle hazırlamak için URL Kodlayıcı ile, içerik için temiz yollar oluşturmak üzere Slug Üretici ile birlikte kullanın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-reading-time",
    relatedTools: ["reading-time-calculator", "word-counter", "character-counter"],
    content: {
      en: {
        title: "What is reading time and how is it estimated?",
        desc: "Why 'X min read' labels exist, how word count becomes a time estimate, and how to compute it for any text.",
        intro:
          "Reading time is the estimated minutes it takes a reader to finish a text, usually shown as 'x min read' next to an article. It is computed from two numbers: how many words the text has and how fast the average person reads them.",
        blocks: [
          {
            h2: "Where does the estimate come from?",
            paragraphs: [
              "The standard assumption is around 200 to 230 words per minute for comfortably readable prose. Divide the word count by the speed and you get minutes; rounding up to the next whole minute avoids promising a reader more than the article delivers.",
              "The same formula underlies most 'min read' badges on news and blog sites, and it is why short posts often show one minute while long guides show ten or more.",
            ],
            bullets: [
              "Reading time = word count ÷ reading speed.",
              "Typical speed: about 200 words per minute.",
              "Round up, so the label never overpromises.",
            ],
          },
          {
            h2: "Why sites show reading time",
            paragraphs: [
              "An estimated duration sets expectations — readers with little time glance at the label and decide whether to invest. It also makes content feel approachable: a fifteen-minute essay sounds manageable once the badge says the effort involved.",
            ],
          },
          {
            h2: "Estimate your own text with FreetoolsY",
            paragraphs: [
              "The Reading Time Calculator counts words in your pasted text and converts them using a speed you choose, defaulting to 200 words per minute. Use it for blog intros, drafts, scripts or meeting notes, and combine it with the Word Counter for a full breakdown of the text.",
            ],
          },
        ],
      },
      tr: {
        title: "Okuma süresi nedir ve nasıl tahmin edilir?",
        desc: "'x dk okuma' etiketleri neden var, kelime sayısı nasıl zaman tahminine dönüşür ve her metin için nasıl hesaplanır.",
        intro:
          "Okuma süresi, bir okuyucunun metni bitirmesinin beklenen dakika sayısıdır; genellikle makalenin yanında 'x dk okuma' olarak gösterilir. İki sayıdan hesaplanır: metnin kaç kelimesi olduğu ve ortalama bir insanın bunları ne kadar hızlı okuduğu.",
        blocks: [
          {
            h2: "Tahmin nereden gelir?",
            paragraphs: [
              "Rahat okunabilir düzyazı için standart varsayım dakikada yaklaşık 200 ila 230 kelimedir. Kelime sayısını hıza bölün ve dakikayı alın; sonraki tam dakikaya yuvarlamak, okuyucuya makalenin sunduğundan fazlasını vaat etmekten kaçınır.",
              "Aynı formül, haber ve blog sitelerindeki çoğu 'dk okuma' rozetinin de temelidir; kısa yazıların neden tek dakika, uzun rehberlerin ise on veya daha fazla gösterdiğini açıklar.",
            ],
            bullets: [
              "Okuma süresi = kelime sayısı ÷ okuma hızı.",
              "Tipik hız: dakikada yaklaşık 200 kelime.",
              "Üst değere yuvarlayın; etiket asla abartmasın.",
            ],
          },
          {
            h2: "Siteler neden okuma süresi gösterir?",
            paragraphs: [
              "Tahmini bir süre beklentiyi netleştirir — vakti az olan okuyucular etikete bakar ve yatırım yapıp yapmayacağına karar verir. Ayrıca içeriği ulaşılır hissettirir: rozet çabanın ne kadar olduğunu söylediğinde on beş dakikalık bir deneme yönetilebilir görünür.",
            ],
          },
          {
            h2: "FreetoolsY ile kendi metninizi tahmin edin",
            paragraphs: [
              "Okuma Süresi Hesaplayıcı, yapıştırdığınız metindeki kelimeleri sayar ve varsayılanı dakikada 200 kelime olan, sizin seçtiğiniz bir hızla süreye dönüştürür. Blog girişleri, taslaklar, senaryolar veya toplantı notları için kullanın; metnin tam dökümü için Kelime Sayacı ile birleştirin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-convert-png-to-jpg",
    relatedTools: ["image-converter", "image-compressor", "image-resizer"],
    content: {
      en: {
        title: "How to Convert PNG to JPG (and When to Keep PNG)",
        desc: "Learn the difference between PNG and JPG, how to convert PNG to JPG in your browser, and which format to keep for logos, screenshots and photos.",
        intro:
          "PNG and JPG solve different problems. PNG stores every pixel exactly, which makes screenshots and logos look sharp but produces large files. JPG throws away detail the eye cannot notice, which shrinks photos dramatically. Converting a PNG to JPG is only the right move for images that do not rely on transparency.",
        blocks: [
          {
            h2: "What actually changes when you convert PNG to JPG",
            paragraphs: [
              "PNG is a lossless format. It stores the exact colour of every pixel, so converting a screenshot to JPG and back again would not restore the original file — JPG throws away information on purpose. That loss is what makes the file small.",
              "JPG also cannot store transparency. Any transparent area in your PNG comes out as solid black or white in the result, unless the tool fills it with a background colour first. If your image has a transparent background, that alone is a reason to stay with PNG.",
              "A typical photo is roughly 3 to 5 times smaller as JPG than as PNG. A flat-colour logo, on the other hand, is usually smaller as PNG because JPG's compression adds artefacts around hard edges.",
            ],
            bullets: [
              "PNG keeps every pixel exact — best for screenshots, logos, charts, icons.",
              "JPG discards detail — best for photographs, illustrations with gradients.",
              "JPG has no transparency — a transparent PNG will lose its background.",
            ],
          },
          {
            h2: "How to convert a PNG to JPG in your browser",
            paragraphs: [
              "No installation is needed. Open the Image Converter, drop your PNG file in, choose JPG as the output format and set a quality level. Around 80 keeps the picture visually identical for most photographs while cutting the file size by more than half.",
              "Everything happens locally in your browser, so the image never leaves your device. That matters when the file is a screenshot of a private document or a photo you have not published anywhere yet.",
            ],
            bullets: [
              "Open the Image Converter and add your PNG file.",
              "Select JPG as the target format and pick a quality between 75 and 90.",
              "Download the result, or run it through the Image Compressor for an extra step down.",
            ],
          },
          {
            h2: "When you should keep the PNG instead",
            paragraphs: [
              "Keep PNG when the image contains text, line art, a screenshot of a user interface, or anything with a transparent background. JPG's compression smears thin dark lines on light backgrounds, which makes UI screenshots look blurry and text harder to read.",
              "If the file is going into an email signature, a CSS background, or anywhere the background must stay see-through, PNG is the only safe choice. If you need both a photo version and a transparent version, convert twice from the original rather than converting the JPG back to PNG — the second conversion cannot undo the detail that was already discarded.",
            ],
          },
        ],
      },
      tr: {
        title: "PNG'yi JPG'ye Nasıl Çevirirsiniz?",
        desc: "PNG ile JPG arasındaki farkı, tarayıcınızda PNG'yi JPG'ye çevirmeyi ve logo, ekran görüntüsü ve fotoğraflar için hangi formatı koruyacağını öğrenin.",
        intro:
          "PNG ve JPG farklı sorunları çözer. PNG her pikseli birebir saklar; bu yüzden ekran görüntüleri ve logolar keskin görünür ama dosya büyük olur. JPG ise gözün fark etmediği ayrıntıyı atarak fotoğrafları büyük ölçüde küçültür. PNG'yi JPG'ye çevirmek yalnızca saydamlığa ihtiyaç duymayan görseller için doğru karardır.",
        blocks: [
          {
            h2: "PNG'yi JPG'ye çevirdiğinizde tam olarak ne değişir",
            paragraphs: [
              "PNG kayıpsız (lossless) bir formattır. Her pikselin tam rengini saklar; yani bir ekran görüntüsünü JPG'ye çevirip geri dönüştürdüğünüzde orijinal dosya geri gelmez, çünkü JPG bilgiyi bilerek atar. Kaybedilen bu bilgi dosyayı küçülten şeydir.",
              "JPG ayrıca saydamlığı saklayamaz. PNG'deki şeffaf alan, araç arka plan rengini doldurmazsa sonuçta düz siyah ya da beyaz olur. Görselinizde şeffaf arka plan varsa, tek başına bu bile PNG'de kalmanız için yeterli bir neden.",
              "Tipik bir fotoğraf JPG olarak, PNG'ye göre yaklaşık 3 ila 5 kat daha küçüktür. Düz renkli bir logo ise genellikle PNG olarak daha küçüktür; çünkü JPG sıkıştırması sert kenarların çevresinde bozulmalar bırakır.",
            ],
            bullets: [
              "PNG her pikseli birebir saklar — ekran görüntüsü, logo, grafik, ikon için en iyisi.",
              "JPG detayı atar — fotoğraf ve gradyanlı çizimler için en iyisi.",
              "JPG saydamlığı desteklemez — şeffaf PNG arka planını kaybeder.",
            ],
          },
          {
            h2: "Tarayıcınızda PNG'yi JPG'ye nasıl çevirirsiniz",
            paragraphs: [
              "Kurulum gerekmez. Görsel Dönüştürücü'yü açın, PNG dosyanızı bırakın, çıktı formatı olarak JPG'yi seçin ve kalite seviyesini belirleyin. 80 değeri çoğu fotoğrafta görseli aynı tutarken dosyayı yarıdan fazla küçültür.",
              "Her şey tarayıcınızda yerel olarak çalışır, yani görsel cihazınızdan hiç çıkmaz. Bu, dosya gizli bir belgenin ekran görüntüsü ya da henüz hiçbir yerde yayımlamadığınız bir fotoğraf olduğunda önemlidir.",
            ],
            bullets: [
              "Görsel Dönüştürücü'yü açın ve PNG dosyanızı ekleyin.",
              "Hedef format olarak JPG'yi seçin, kaliteyi 75 ile 90 arasında bırakın.",
              "Sonucu indirin veya dosyayı bir ad daha küçültmek için Görsel Sıkıştırıcı'dan geçirin.",
            ],
          },
          {
            h2: "PNG'yi ne zaman korumalısınız",
            paragraphs: [
              "Görsel metin, çizgi sanat, bir arayüz ekran görüntüsü veya saydam arka plan içeriyorsa PNG'yi koruyun. JPG sıkıştırması açık zemin üzerindeki ince koyu çizgileri bulamutlaştırır; bu da arayüz ekran görüntülerini bulanıklaştırır ve metni okunması zor hale getirir.",
              "Dosya bir e-posta imzasına, CSS arka planına ya da arka planın saydam kalması gereken herhangi bir yere girecekse PNG tek güvenli seçimdir. Hem fotoğraf sürümüne hem şeffaf sürüme ihtiyacınız varsa, JPG'yi geri PNG'ye çevirmek yerine orijinal dosyadan iki kez ayrı ayrı dönüştürme yapın; ikinci dönüşüm, zaten atılmış detayı geri getiremez.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-sha-256",
    relatedTools: ["sha-hash-generator", "md5-hash", "password-generator"],
    content: {
      en: {
        title: "What is SHA-256 and why does it matter?",
        desc: "Understand what a SHA-256 hash does, where developers use it for file integrity and security, and how to verify a download yourself.",
        intro:
          "SHA-256 takes any input — a word, a photo, a 4 GB disk image — and produces a fixed 64-character fingerprint. Change one pixel in the image or one letter in the word and the fingerprint changes completely. That property is why it is called a cryptographic hash and why it is used far beyond simple checksums.",
        blocks: [
          {
            h2: "What a SHA-256 hash actually does",
            paragraphs: [
              "The output is always 256 bits, written as 64 hexadecimal characters, no matter how big the input is. Hash a short word or an entire operating system image and you still get exactly 64 characters. Because the space of possible outputs is fixed, a hash can only be reversed by trying every possible input.",
              "The second property is that the function is deterministic and avalanche-fast: a tiny change to the input flips roughly half the output bits. Remove one space from a file and the hash is completely unrelated to the original. This makes it impossible to gradually modify data while keeping a valid-looking hash.",
              "SHA-256 belongs to the SHA-2 family and has been a standard since 2001. It is not encryption. There is no key and no way to decrypt the result back into the original file — hashing is a one-way summary, not a secret code.",
            ],
            bullets: [
              "Fixed 64-character output regardless of input size.",
              "A single changed character or pixel changes the entire hash.",
              "One-way: the original data cannot be recovered from the hash.",
            ],
          },
          {
            h2: "Where SHA-256 is used in practice",
            paragraphs: [
              "The most common everyday use is download verification. Linux distributions, browser extensions and large software releases publish a SHA-256 checksum next to the download. You compute the hash of the file you received and compare the two strings. Identical means the file arrived intact and was not modified in transit.",
              "Developers also use it inside digital signatures and certificates. The hash summarises a document or executable, that summary is what gets signed, and the signature proves the summary is genuine. The same idea secures Git commits: a commit stores the hash of its content and of its parent, forming a chain that cannot be rewritten without changing every hash after it.",
              "Password storage is the third major use, but with an important twist. Storing a raw SHA-256 of a password is weak, because password lists can be hashed faster than they can be tried. Real systems run the password through a deliberately slow function such as bcrypt, scrypt or Argon2. SHA-256 is still the building block, not the whole house.",
            ],
            bullets: [
              "Verifying that a downloaded file matches the publisher's checksum.",
              "Digital signatures, TLS certificates and Git commit integrity.",
              "As a component inside slow password hashing functions — never alone.",
            ],
          },
          {
            h2: "How to verify a file with SHA-256 yourself",
            paragraphs: [
              "You do not need a command line. Open the SHA Hash Generator, choose SHA-256, and either paste the text you want to fingerprint or load the file. The tool produces the hash in your browser, so private files never leave your device.",
              "Then compare it with the value published on the official site. Copy it carefully — a single mistyped character produces a completely different hash and a false alarm. If the two match, the file is bit-for-bit identical to the one that was published.",
              "The same workflow applies to a short text. FreetoolsY can hash any text you paste, which is useful for generating commit signatures or short identifiers where you need a stable, repeatable value.",
            ],
            bullets: [
              "Open the SHA Hash Generator and select SHA-256.",
              "Paste the text or load the file to fingerprint.",
              "Compare the result with the checksum from the official source.",
            ],
          },
        ],
      },
      tr: {
        title: "SHA-256 nedir ve neden önemlidir?",
        desc: "SHA-256 özet algoritmasının ne yaptığını, dosya bütünlüğü ve güvenlik için nerelerde kullanıldığını ve bir indirmeyi nasıl kendiniz doğrulayacağınızı öğrenin.",
        intro:
          "SHA-256 her girdiye — bir kelimeye, bir fotoğrafa, 4 GB'lık bir disk imajına — sabit 64 karakterlik bir parmak izi üretir. Görselde tek bir pikseli veya kelimede tek bir harfi değiştirin, parmak izi tamamen değişir. Bu özellik yüzden kriptografik özet denir ve basit sağlama toplamlarının çok ötesinde kullanılır.",
        blocks: [
          {
            h2: "SHA-256 özeti aslında ne yapar",
            paragraphs: [
              "Çıktı, girdi ne kadar büyük olursa olsun her zaman 256 bittir ve 64 onaltılık karakter olarak yazılır. Kısa bir kelimeyi de tüm bir işletim sistemi imajını da özetlerseniz yine tam olarak 64 karakter alırsınız. Mümkün çıktıların uzayı sabit olduğu için bir özeti geri çözmek ancak olası tüm girdileri denemekle mümkündür.",
              "İkinci özellik, fonksiyonun belirleyici olması ve değişime çok hızlı yayılmasıdır: girdideki minik bir değişiklik çıktı bitlerinin yaklaşık yarısını tersine çevirir. Bir dosyadan tek bir boşluk çıkarın, özet özgün olanla hiç ilgisi olmayan bir değere dönüşür. Bu yüzden geçerli görünen bir özeti koruyarak veriyi kademeli olarak değiştirmek imkânsızdır.",
              "SHA-256, SHA-2 ailesinin bir üyesidir ve 2001'den beri standarttır. Bu şifreleme değildir. Anahtar yoktur ve sonucu çözerek özgün dosyaya geri dönmenin bir yolu yoktur; özetleme tek yönlü bir özettir, gizli bir kod değil.",
            ],
            bullets: [
              "Girdi boyutundan bağımsız olarak sabit 64 karakterlik çıktı.",
              "Tek bir karakter veya piksel değişimi tüm özeti değiştirir.",
              "Tek yönlüdür: özgün veri özetten geri elde edilemez.",
            ],
          },
          {
            h2: "SHA-256 pratikte nerelerde kullanılır",
            paragraphs: [
              "En sık görülen günlük kullanım indirme doğrulamadır. Linux dağıtımları, tarayıcı eklentileri ve büyük yazılım sürümleri indirmenin yanında bir SHA-256 sağlama toplamı yayımlar. İndirdiğiniz dosyanın özetini hesaplayıp iki diziyi karşılaştırırsınız. Aynıysa dosya eksiksiz gelmiş ve yolda değiştirilmemiştir.",
              "Geliştiriciler bunu dijital imzaların ve sertifikaların içinde de kullanır. Özet bir belgeyi veya çalıştırılabilir dosyayı özetler, özetin kendisi imzalanır ve imza bu özetin gerçek olduğunu kanıtlar. Aynı fikir Git commit'lerinin bütünlüğünü de korur: bir commit içeriğinin ve ebeveyninin özetini saklar; bu, sonrasındaki her özet değiştirilmeden yeniden yazılamayan bir zincir oluşturur.",
              "Üçüncü büyük kullanım parola saklamadır ama önemli bir farkı vardır. Parolanın çızgisel SHA-256 özetini saklamak zayıftır, çünkü parola listeleri denenmeden çok daha hızlı özetlenebilir. Gerçek sistemler parolayı bcrypt, scrypt veya Argon2 gibi bilerek yavaş bir fonksiyondan geçirir. SHA-256 bu yapının bir bileşenidir, tüm yapı değil.",
            ],
            bullets: [
              "İndirilen dosyanın yayımcının sağlama toplamıyla eşleştiğini doğrulamak.",
              "Dijital imzalar, TLS sertifikaları ve Git commit bütünlüğü.",
              "Yavaş parola karma fonksiyonlarının içinde bileşen olarak — asla tek başına değil.",
            ],
          },
          {
            h2: "Bir dosyayı SHA-256 ile nasıl doğrularsınız",
            paragraphs: [
              "Komut satırına ihtiyacınız yok. SHA Hash Generator'ı açın, SHA-256'yı seçin ve özetlemek istediğiniz metni yapıştırın ya da dosyayı yükleyin. Araç özeti tarayıcınızda üretir, yani gizli dosyalar cihazınızdan hiç çıkmaz.",
              "Sonra değeri resmî sitede yayımlanan değerle karşılaştırın. Dikkatlice kopyalayın: yanlış yazılmış tek bir karakter tamamen farklı bir özet üretir ve yanlış alarm verir. İkisi eşleşiyorsa dosya, yayımlanan dosyayla bit bit aynıdır.",
              "Aynı işlem kısa metinler için de geçerlidir. Yapıştırdığınız her metni özetleyebilirsiniz; bu, commit imzası üretirken veya sabit, tekrarlanabilir bir değere ihtiyacınız olduğunda işe yarar.",
            ],
            bullets: [
              "SHA Hash Generator'ı açın ve SHA-256'yı seçin.",
              "Metni yapıştırın veya dosyayı yükleyin.",
              "Sonucu resmî kaynaktaki sağlama toplamıyla karşılaştırın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "webp-vs-png-vs-jpg",
    relatedTools: ["image-converter", "image-compressor", "data-size-converter"],
    content: {
      en: {
        title: "WebP vs PNG vs JPG: which image format should you use?",
        desc: "Compare WebP, PNG and JPG by size, quality, transparency and browser support, and get a clear rule for picking the right format for any image.",
        intro:
          "The same photo can be 900 KB as PNG, 180 KB as JPG and 120 KB as WebP, and all three can look identical on screen. Format choice is the single highest-leverage thing you can do for page speed, yet most sites pick one format for everything and apply it to every upload.",
        blocks: [
          {
            h2: "How the three formats actually differ",
            paragraphs: [
              "JPG is a lossy format designed for photographs. It analyses an 8x8 block of pixels at a time and keeps the information the eye is most sensitive to, discarding the rest. That is why a photograph looks fine as a 150 KB JPG but a screenshot of a spreadsheet turns to mush.",
              "PNG is lossless, so it reproduces every pixel exactly and supports full alpha transparency. Screenshots, logos, icons and anything with sharp text or flat colour belong here. The cost is size: photographic content stored as PNG is often three to five times larger than the same image as JPG.",
              "WebP is Google's format and can do both — lossy and lossless — plus transparency and animation. At a comparable quality setting it typically saves 25 to 35 percent over JPG, and every current browser supports it. Its one weakness is that older design tools and some image pipelines do not read it.",
            ],
            bullets: [
              "JPG: smallest for photos, no transparency, lossy.",
              "PNG: pixel-perfect and transparent, largest file size.",
              "WebP: lossy or lossless, transparent, animation, 25–35% smaller than JPG.",
            ],
          },
          {
            h2: "Which format for which image",
            paragraphs: [
              "The decision is not a matter of taste. Look at what the image contains. If it is a photograph of the real world, use JPG or WebP. If it contains text, a chart, a logo or a user interface, use PNG, or WebP in lossless mode.",
              "For a website that must work everywhere, the safest high-performance setup is to serve WebP with JPG as a fallback, and keep PNG only for images that genuinely need transparency. Browsers that do not understand WebP are old enough that the fallback costs you almost nothing.",
              "Beware of progressive enhancement in the wrong direction. A CSS background cannot use a <picture> element, so if transparency matters there, ship PNG rather than relying on a format the browser will not be told how to fall back from.",
            ],
            bullets: [
              "Photo of a real scene → WebP, with JPG fallback.",
              "Screenshot, chart, logo, text → PNG or lossless WebP.",
              "Needs transparency → PNG, or WebP if you can verify browser support.",
            ],
          },
          {
            h2: "Getting the size down without visible quality loss",
            paragraphs: [
              "Most of the size win comes from choosing the right format, not from aggressive compression. Converting a large PNG screenshot to JPG can make it smaller but will make it look worse. Converting that same screenshot to WebP in lossless mode is usually both smaller and pixel-identical.",
              "For photographs, quality settings between 75 and 85 are the sweet spot for WebP and JPG: files typically drop by half or more against a camera original, and the difference is invisible at normal viewing size. Below 70 you will start to see blocking around faces and in flat areas like the sky.",
              "Dimensions matter as much as the format. Serving a 4000-pixel image to a phone that displays 800 pixels wastes megabytes no codec can recover. Resize to roughly twice the largest display size, in CSS pixels, and convert afterwards — the Image Resizer and Image Compressor handle both steps.",
            ],
            bullets: [
              "Right format beats aggressive compression every time.",
              "Quality 75–85 for photos; higher for text and flat colour.",
              "Resize to about 2x the display size before converting.",
            ],
          },
        ],
      },
      tr: {
        title: "WebP, PNG, JPG: hangi görsel formatını kullanmalısınız?",
        desc: "WebP, PNG ve JPG'yi boyut, kalite, saydamlık ve tarayıcı desteği açısından karşılaştırın; her görsel için doğru formatı seçmenin net bir kuralını öğrenin.",
        intro:
          "Aynı fotoğraf PNG olarak 900 KB, JPG olarak 180 KB, WebP olarak 120 KB olabilir ve üçü de ekranda birebir aynı görünebilir. Format seçimi sayfa hızı için yapabileceğiniz en yüksek etkili iş, ancak çoğu site tek bir formatı seçip her yüklemeye uygular.",
        blocks: [
          {
            h2: "Üç format aslında nasıl farklılaşıyor",
            paragraphs: [
              "JPG, fotoğraflar için tasarlanmış kayıplı bir formattır. 8x8 piksellik blokları teker teker analiz eder, gözün en duyarlı olduğu bilgiyi korur ve kalanını atar. Bu yüzden bir fotoğraf 150 KB'lık JPG olarak gayet iyi görünürken bir hesap tablosu ekran görüntüsü lahana gibi olur.",
              "PNG kayıpsızdır; her pikseli birebir yeniden üretir ve tam alfa saydamlığı destekler. Ekran görüntüleri, logolar, ikonlar ve keskin metin ya da düz renk içeren her şey buraya aittir. Bedeli dosya boyutudur: fotoğraf içerikli bir görsel PNG olarak çoğu zaman JPG'nin üç ila beş katı büyüktür.",
              "WebP, Google'ın formatıdır; hem kayıplı hem kayıpsız çalışabilir, ayrıca saydamlık ve animasyon destekler. Karşılaştırılabilir kalite ayarında JPG'ye göre tipik olarak yüzde 25 ile 35 arasında tasarruf sağlar ve güncel tüm tarayıcılar destekler. Tek zayıf yanı, eski tasarım araçlarının ve bazı görsel işleme hatlarının okuyamamasıdır.",
            ],
            bullets: [
              "JPG: fotoğrafta en küçük, saydamlık yok, kayıplı.",
              "PNG: piksel birebir ve saydam, dosya boyutu en büyük.",
              "WebP: kayıplı veya kayıpsız, saydam, animasyonlu, JPG'den yüzde 25–35 daha küçük.",
            ],
          },
          {
            h2: "Hangi görsel için hangi format",
            paragraphs: [
              "Karar zevk meselesi değil. Görselin içinde ne olduğuna bakın. Gerçek dünyadan bir fotoğrafsa JPG ya da WebP kullanın. Metin, grafik, logo veya arayüz içeriyorsa PNG ya da kayıpsız modda WebP kullanın.",
              "Her yerde çalışması gereken bir site için en güvenli yüksek performanslı kurulum, WebP'i JPG yedeğiyle servis etmek ve yalnızca gerçekten saydamlık gerektiren görsellerde PNG tutmaktır. WebP'i anlamayan tarayıcılar yeterince eski olduğundan yedek size neredeyse hiç maliyet getirmez.",
              "Yanlış yönde ilerlemeye dikkat edin. CSS arka planı <picture> öğesi kullanamaz; dolayısıyla orada saydamlık önemliyse tarayıcıya bir yedek bildiremeyeceğiniz bir formata güvenmek yerine PNG servis edin.",
            ],
            bullets: [
              "Gerçek sahne fotoğrafı → WebP, JPG yedeğiyle.",
              "Ekran görüntüsü, grafik, logo, metin → PNG veya kayıpsız WebP.",
              "Saydamlık gerekiyor → PNG ya da tarayıcı desteğini doğruladıysanız WebP.",
            ],
          },
          {
            h2: "Görünür kalite kaybı olmadan boyutu düşürmek",
            paragraphs: [
              "Boyuttaki kazancın büyük kısmı agresif sıkıştırmadan değil, doğru formatı seçmekten gelir. Büyük bir PNG ekran görüntüsünü JPG'ye çevirmek dosyayı küçültebilir ama daha kötü gösterir. Aynı ekran görüntüsünü kayıpsız modda WebP'ye çevirmek genellikle hem daha küçük hem piksel birebir aynıdır.",
              "Fotoğraflarda WebP ve JPG için 75 ile 85 arasındaki kalite ayarları ideal noktadır: dosyalar bir kamera orijinaline göre tipellikle yarıya veya daha fazla düşer ve normal görüntüleme boyutunda fark görünmez. 70'in altına indiğinizde yüzlerde ve gökyüzü gibi düz alanlarda bloklaşma görmeye başlarsınız.",
              "Format kadar ölçüler de önemlidir. 4000 piksellik bir görseli 800 piksel gösteren bir telefona servis etmek, hiçbir kodek’in geri kazandıramayacağı megabaytlık israftır. En büyük gösterim boyutunun kabaca iki katına, CSS pikseli cinsinden küçültün ve sonra dönüştürün — Görsel Yeniden Boyutlandırıcı ve Görsel Sıkıştırıcı her iki adımı da halleder.",
            ],
            bullets: [
              "Doğru format, agresif sıkıştırmadan her zaman üstündür.",
              "Fotoğrafta kalite 75–85; metin ve düz renkte daha yüksek.",
              "Dönüştürmeden önce gösterim boyutunun yaklaşık 2 katına küçültün.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-compress-images",
    relatedTools: ["image-compressor", "image-resizer", "image-converter"],
    content: {
      en: {
        title: "How to compress images without losing quality",
        desc: "Learn how image compression works, when to use JPG, PNG or WebP, and how to shrink image file sizes in your browser for free.",
        intro:
          "Large images are the number one reason web pages feel slow. Compressing them cuts file size — and load time — without a visible drop in quality if you pick the right format and settings.",
        blocks: [
          {
            h2: "Lossy vs lossless compression",
            paragraphs: [
              "Lossy compression (JPG, WebP) permanently discards some detail to shrink a file dramatically. At quality settings between 75 and 85 the difference is invisible on screen but the savings are 50–80%. Lossless compression (PNG, lossless WebP) preserves every pixel and gives a smaller, safer win.",
              "The right choice depends on the content. Photographs and gradients tolerate lossy compression well. Screenshots, logos, text and flat colours look blurry or banded when compressed too hard, so keep them lossless or use a high quality setting.",
            ],
          },
          {
            h2: "How to compress an image with FreetoolsY",
            paragraphs: [
              "Open the Image Compressor, drop in your JPG, PNG or WebP file and choose a quality level. Everything runs locally in your browser using the Canvas API, so your file never leaves your device.",
            ],
            bullets: [
              "Drag and drop one or more images into the tool.",
              "Pick a quality setting — around 80% is a good starting point.",
              "Download the compressed file and compare the size before and after.",
            ],
          },
          {
            h2: "Resize before you compress",
            paragraphs: [
              "Compression only removes so much. If you are serving a 4000px image to a phone, resizing it to roughly twice the display size first saves more than any quality slider. Use the Image Resizer to scale down, then the Image Compressor to optimise the result.",
              "Finally, choose a modern format. Converting to WebP with the Image Converter typically gives 25–35% smaller files than JPG at the same visual quality, and every current browser supports it.",
            ],
          },
        ],
      },
      tr: {
        title: "Kalite kaybı olmadan görsel nasıl sıkıştırılır?",
        desc: "Görsel sıkıştırmanın nasıl çalıştığını, JPG, PNG ve WebP'nin ne zaman kullanılacağını ve dosya boyutunun tarayıcıda ücretsiz nasıl küçültüleceğini öğrenin.",
        intro:
          "Büyük görseller, web sayfalarının yavaş hissettirmesinin bir numaralı nedenidir. Doğru format ve ayarları seçtiğinizde sıkıştırma, görünür bir kalite kaybı olmadan dosya boyutunu — ve yükleme süresini — kısaltır.",
        blocks: [
          {
            h2: "Kayıplı ve kayıpsız sıkıştırma",
            paragraphs: [
              "Kayıplı sıkıştırma (JPG, WebP) dosyayı büyük ölçüde küçültmek için kalıcı olarak bir miktar detayı atar. Kaliteyi 75 ile 85 arasında tuttuğunuzda ekranda fark görünmez, ama kazanç %50-80'e ulaşır. Kayıpsız sıkıştırma (PNG, kayıpsız WebP) her pikseli korur ve daha küçük, daha güvenli bir kazanç sağlar.",
              "Doğru seçim içeriğe bağlıdır. Fotoğraflar ve gradyanlar kayıplı sıkıştırmayı iyi kaldırır. Ekran görüntüleri, logolar, metin ve düz renkler aşırı sıkıştırıldığında bulanık veya bantlı görünür; bu yüzden onları kayıpsız tutun ya da kaliteyi yüksek seçin.",
            ],
          },
          {
            h2: "FreetoolsY ile görsel nasıl sıkıştırılır?",
            paragraphs: [
              "Görsel Sıkıştırıcı'yı açın, JPG, PNG veya WebP dosyanızı bırakın ve kalite düzeyini seçin. Her şey Canvas API ile tarayıcınızda yerel çalışır; dosyanız cihazınızdan hiç çıkmaz.",
            ],
            bullets: [
              "Bir veya birden fazla görseli araca sürükleyip bırakın.",
              "Kalite ayarını seçin — %80 civarı iyi bir başlangıçtır.",
              "Sıkıştırılmış dosyayı indirin ve önceki/sonraki boyutu karşılaştırın.",
            ],
          },
          {
            h2: "Sıkıştırmadan önce yeniden boyutlandırın",
            paragraphs: [
              "Sıkıştırma ancak bir yere kadar küçültür. Bir telefona 4000 piksellik görsel servis ediyorsanız, önce gösterim boyutunun yaklaşık iki katına küçültmek herhangi bir kalite kaydırıcısından daha çok kazandırır. Küçültmek için Görsel Yeniden Boyutlandırıcı'yı, sonucu optimize etmek için Görsel Sıkıştırıcı'yı kullanın.",
              "Son olarak modern bir format seçin. Görsel Dönüştürücü ile WebP'ye çevirmek, aynı görsel kalitede JPG'den tipik olarak %25-35 daha küçük dosyalar verir ve güncel tüm tarayıcılar bunu destekler.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-decode-a-jwt",
    relatedTools: ["jwt-decoder", "base64", "json-formatter"],
    content: {
      en: {
        title: "How to decode a JWT (JSON Web Token)",
        desc: "Understand what a JWT is, what its three parts mean, and how to decode the header and payload safely in your browser without sending the token anywhere.",
        intro:
          "A JWT — JSON Web Token — is a compact, URL-safe way to pass signed information between two parties. Decoding one simply means reading its contents, which are not encrypted.",
        blocks: [
          {
            h2: "The three parts of a JWT",
            paragraphs: [
              "Every JWT has three Base64URL-encoded parts separated by dots: the header, the payload and the signature. The header names the signing algorithm, the payload holds the claims (who the token is for, when it expires), and the signature lets the receiver verify nothing was tampered with.",
              "The header and payload are only encoded, not encrypted. Anyone holding the token can read them, which is why you should never put passwords or secrets inside a JWT payload.",
            ],
          },
          {
            h2: "How to decode a JWT with FreetoolsY",
            paragraphs: [
              "Paste the token into the JWT Decoder. It splits the three parts, Base64URL-decodes the header and payload and prints them as readable JSON. The decoding runs entirely in your browser — the token is never uploaded to a server.",
            ],
            bullets: [
              "Paste the full token (all three dot-separated parts).",
              "Read the alg value in the header and the claims (iss, sub, exp) in the payload.",
              "Check the exp claim to see exactly when the token expires.",
            ],
          },
          {
            h2: "Decoding is not verifying",
            paragraphs: [
              "Decoding shows you what a token claims; it does not prove the token is genuine. Always verify the signature on the server with the correct secret or public key before trusting a JWT. A decoded payload can be forged just as easily as any other JSON.",
              "If you need to inspect the Base64 parts by hand, the Base64 Encoder/Decoder is handy, and the Json Formatter will pretty-print the decoded payload for easier reading.",
            ],
          },
        ],
      },
      tr: {
        title: "JWT (JSON Web Token) nasıl çözülür?",
        desc: "JWT'nin ne olduğunu, üç bölümünün ne anlama geldiğini ve header ile payload'ı token'ı hiçbir yere göndermeden tarayıcıda nasıl güvenle çözeceğinizi öğrenin.",
        intro:
          "JWT — JSON Web Token — iki taraf arasında imzalı bilgi taşımanın kompakt, URL-güvenli bir yoludur. Bir token'ı çözmek, içeriğini okumak demektir; içerik şifreli değildir.",
        blocks: [
          {
            h2: "Bir JWT'nin üç bölümü",
            paragraphs: [
              "Her JWT noktalarla ayrılmış üç Base64URL kodlu bölümden oluşur: header, payload ve imza. Header imzalama algoritmasını belirtir, payload talepleri (claim) taşır (token kimin için, ne zaman sona erer), imza ise alıcının verinin değiştirilmediğini doğrulamasını sağlar.",
              "Header ve payload yalnızca kodlanmıştır, şifrelenmemiştir. Token'ı elinde tutan herkes okuyabilir; bu yüzden JWT payload'ına asla parola veya sır koymamalısınız.",
            ],
          },
          {
            h2: "FreetoolsY ile JWT nasıl çözülür?",
            paragraphs: [
              "Token'ı JWT Çözücü'ye yapıştırın. Araç üç bölümü ayırır, header ve payload'ı Base64URL çözer ve okunabilir JSON olarak gösterir. Çözme tamamen tarayıcınızda çalışır — token hiçbir sunucuya yüklenmez.",
            ],
            bullets: [
              "Tam token'ı (noktayla ayrılmış üç bölümü) yapıştırın.",
              "Header'daki alg değerini ve payload'daki claim'leri (iss, sub, exp) okuyun.",
              "Token'ın tam olarak ne zaman sona erdiğini görmek için exp claim'ine bakın.",
            ],
          },
          {
            h2: "Çözmek doğrulamak değildir",
            paragraphs: [
              "Çözme, token'ın ne iddia ettiğini gösterir; token'ın gerçek olduğunu kanıtlamaz. Bir JWT'ye güvenmeden önce imzayı sunucuda doğru secret veya açık anahtarla doğrulayın. Çözülmüş bir payload, herhangi bir JSON kadar kolayca sahte olabilir.",
              "Base64 bölümlerini elle incelemek isterseniz Base64 Kodlayıcı/Çözücü işinize yarar, Json Biçimlendirici ise çözülen payload'ı daha kolay okumak için güzel biçimde yazdırır.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-generate-a-uuid",
    relatedTools: ["uuid-generator", "random-string-generator"],
    content: {
      en: {
        title: "What is a UUID and how do you generate one?",
        desc: "Learn what a UUID is, what the versions mean, and how to generate random UUID v4 identifiers instantly in your browser for free.",
        intro:
          "A UUID (Universally Unique Identifier) is a 128-bit value used to identify records, files, sessions and API requests without any central coordination. The most common version is UUID v4, generated from random numbers.",
        blocks: [
          {
            h2: "Why UUIDs instead of auto-increment IDs?",
            paragraphs: [
              "Sequential IDs leak information — anyone can guess how many users you have or fetch a neighbouring record. UUIDs are unpredictable and can be generated by any client or server independently, which is essential in distributed systems and offline-first apps.",
              "The trade-off is size: a UUID is 36 characters as a string, larger than a 64-bit integer. For most applications the convenience and collision resistance are worth it.",
            ],
          },
          {
            h2: "How to generate a UUID with FreetoolsY",
            paragraphs: [
              "Open the UUID Generator and click generate. The tool creates RFC 4122 version-4 UUIDs using the browser's crypto.randomUUID or crypto.getRandomValues, so the values are cryptographically random and never leave your device.",
            ],
            bullets: [
              "Generate one UUID or a batch of them at once.",
              "Choose the format (lowercase, uppercase or without hyphens).",
              "Copy with a single click and paste it into your database or code.",
            ],
          },
          {
            h2: "UUID v4 vs other versions",
            paragraphs: [
              "Version 4 UUIDs are random and are the right default for identifiers. Version 3 and 5 are deterministic — they are hashed from a name and namespace, useful when you need the same UUID for the same input. Version 1 and 7 embed a timestamp and are better when sortable, time-ordered IDs matter.",
              "When a random string rather than a structured ID is what you need, the Random String Generator creates tokens of any length and charset.",
            ],
          },
        ],
      },
      tr: {
        title: "UUID nedir ve nasıl oluşturulur?",
        desc: "UUID'nin ne olduğunu, sürümlerin ne anlama geldiğini ve tarayıcıda ücretsiz, anında rastgele UUID v4 nasıl üretileceğini öğrenin.",
        intro:
          "UUID (Universally Unique Identifier), kayıtları, dosyaları, oturumları ve API isteklerini merkezi bir koordinasyon olmadan tanımlamak için kullanılan 128 bitlik bir değerdir. En yaygın sürüm, rastgele sayılardan üretilen UUID v4'tür.",
        blocks: [
          {
            h2: "Neden artan ID yerine UUID?",
            paragraphs: [
              "Sıralı ID'ler bilgi sızdırır — herkes kaç kullanıcınız olduğunu tahmin edebilir veya komşu bir kaydı çekebilir. UUID'ler tahmin edilemez ve her istemci ya da sunucu tarafından bağımsız üretilebilir; bu dağıtık sistemler ve çevrimdışı çalışan uygulamalar için kritiktir.",
              "Karşılığında boyut vardır: bir UUID dize olarak 36 karakterdir ve 64 bitlik bir tam sayıdan büyüktür. Çoğu uygulama için kolaylık ve çakışma direnci buna değer.",
            ],
          },
          {
            h2: "FreetoolsY ile UUID nasıl üretilir?",
            paragraphs: [
              "UUID Üretici'yi açın ve oluştur'a tıklayın. Araç, tarayıcının crypto.randomUUID veya crypto.getRandomValues özelliğini kullanarak RFC 4122 sürüm-4 UUID'ler üretir; değerler kriptografik olarak rastgeledir ve cihazınızdan hiç çıkmaz.",
            ],
            bullets: [
              "Tek bir UUID veya bir seferde bir grup üretin.",
              "Biçimi seçin (küçük harf, büyük harf veya tire olmadan).",
              "Tek tıkla kopyalayıp veritabanınıza ya da kodunuza yapıştırın.",
            ],
          },
          {
            h2: "UUID v4 diğer sürümlerden farkı",
            paragraphs: [
              "Sürüm 4 UUID'ler rastgeledir ve tanımlayıcılar için doğru varsayılandır. Sürüm 3 ve 5 belirleyicidir — bir ad ve namespace'ten hashlenir; aynı girdi için aynı UUID gerektiğinde kullanışlıdır. Sürüm 1 ve 7 zaman damgası içerir; sıralanabilir, zamana göre sıralı ID'ler gerektiğinde daha iyidir.",
              "Yapılandırılmış ID yerine rastgele bir dize gerektiğinde, Rastgele Dize Üretici her uzunluk ve karakter kümesinde token üretir.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-calculate-a-tip",
    relatedTools: ["tip-calculator", "percentage-calculator", "discount-calculator"],
    content: {
      en: {
        title: "How to calculate a tip and split the bill",
        desc: "Learn how to work out a tip percentage, split a bill between any number of people, and use a tip calculator for fast, accurate results.",
        intro:
          "Working out a tip is simple mental arithmetic once you know the percentage, but splitting an uneven bill between a group is where mistakes happen. A tip calculator removes the guesswork.",
        blocks: [
          {
            h2: "How to calculate a tip by hand",
            paragraphs: [
              "The quickest method is to move the decimal point. A 10% tip is the bill divided by ten; a 20% tip is that number doubled. For 15%, take 10% and add half of it again.",
              "On a $48.00 bill, 10% is $4.80, so 20% is $9.60 and 15% is $7.20. Always round up if you are paying cash and want to leave a clean amount.",
            ],
          },
          {
            h2: "How to split a bill fairly",
            paragraphs: [
              "To split evenly, add the tip to the total and divide by the number of people. Splitting unevenly — one person had the steak, another only a salad — is easier with a calculator that shows each person's share.",
            ],
            bullets: [
              "Enter the bill amount and tip percentage.",
              "Set the number of people splitting the bill.",
              "Read the total, the tip and the per-person amount instantly.",
            ],
          },
          {
            h2: "Related everyday maths",
            paragraphs: [
              "The same percentage skills come up constantly: sale discounts, sales tax, and price increases. The Discount Calculator finds the final price after a percentage reduction, and the Percentage Calculator handles increases, decreases and 'what is X% of Y' questions.",
              "When you are eating out abroad, remember that tipping customs differ — 15–20% is standard in the US, while in many European countries a service charge is already included and 5–10% is a polite extra.",
              "If you're working with numbers in a historical context, like years on plaques or outlines, the Roman Numeral Converter helps you switch between Arabic numbers and Roman numerals quickly.",
            ],
          },
        ],
      },
      tr: {
        title: "Bahşiş nasıl hesaplanır ve hesap nasıl bölüşülür?",
        desc: "Bahşiş yüzdesini hesaplamayı, hesabı istenen kişi sayısına bölmeyi ve hızlı, doğru sonuç için bahşiş hesaplayıcıyı kullanmayı öğrenin.",
        intro:
          "Yüzdeyi bildiğinizde bahşiş hesaplamak basit bir zihinsel aritmetiktir; asıl hatalar bir grupta eşit olmayan hesabı bölerken olur. Bahşiş hesaplayıcı bu tahmini ortadan kaldırır.",
        blocks: [
          {
            h2: "Bahşiş elle nasıl hesaplanır?",
            paragraphs: [
              "En hızlı yöntem ondalık noktayı kaydırmaktır. %10 bahşiş, hesabın ona bölünmesidir; %20 bunun iki katıdır. %15 için %10'u alıp yarısını ekleyin.",
              "48.00 TL'lik bir hesapta %10 = 4.80 TL, yani %20 = 9.60 TL ve %15 = 7.20 TL. Nakit ödüyorsanız ve temiz bir tutar bırakmak istiyorsanız her zaman yukarı yuvarlayın.",
            ],
          },
          {
            h2: "Hesap adil nasıl bölüşülür?",
            paragraphs: [
              "Eşit bölmek için bahşişi toplama ekleyip kişi sayısına bölün. Eşit olmayan bölme — biri biftek, diğeri sadece salata yedi — her kişinin payını gösteren bir hesaplayıcıyla kolaylaşır.",
            ],
            bullets: [
              "Hesap tutarını ve bahşiş yüzdesini girin.",
              "Hesabı bölecek kişi sayısını ayarlayın.",
              "Toplam, bahşiş ve kişi başı tutarı anında okuyun.",
            ],
          },
          {
            h2: "İlgili günlük matematik",
            paragraphs: [
              "Aynı yüzde becerileri sürekli karşımıza çıkar: indirimler, satış vergisi ve zamlar. İndirim Hesaplayıcı, yüzde indirimden sonraki son fiyatı bulur; Yüzde Hesaplayıcı ise artış, azalış ve 'Y'nin %X'i kaçtır' sorularını yanıtlar.",
              "Yurt dışında yemek yerken bahşiş adetlerinin farklı olduğunu unutmayın — ABD'de %15-20 standarttır; birçok Avrupa ülkesinde servis ücreti zaten dahildir ve %5-10 nazik bir ekstradır.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "what-is-typing-speed-wpm",
    relatedTools: ["typing-speed-test", "word-counter"],
    content: {
      en: {
        title: "What is WPM? Understanding your typing speed",
        desc: "Learn what words per minute (WPM) means, what counts as a good typing speed, and how to measure and improve your own WPM for free.",
        intro:
          "WPM — words per minute — is the standard measure of typing speed. It tells you how fast you can type accurately, and it is the number employers, schools and typing tutors use to grade skill.",
        blocks: [
          {
            h2: "How WPM is measured",
            paragraphs: [
              "The standard definition counts five characters (including spaces) as one 'word'. So gross WPM is your total characters typed divided by five, then divided by the minutes elapsed. Net WPM subtracts your errors, so it reflects usable output rather than raw speed.",
              "These two numbers matter. Someone typing 90 WPM with twenty mistakes per minute is far less productive than someone typing 70 WPM almost perfectly.",
            ],
          },
          {
            h2: "What is a good typing speed?",
            paragraphs: [
              "The average person types around 40 WPM. A competent office worker sits between 50 and 70. Professional typists, programmers and transcriptionists often reach 80–100 WPM, and competitive typists exceed 120.",
            ],
            bullets: [
              "0–30 WPM: beginner, still searching for keys.",
              "40–60 WPM: average, comfortable for everyday work.",
              "70–100 WPM: fast, typical of professionals.",
              "120+ WPM: competitive typing.",
            ],
          },
          {
            h2: "How to measure and improve your speed",
            paragraphs: [
              "Open the Typing Speed Test and type the sample text. The tool reports your WPM, accuracy, correct keys and error count, so you can see precisely where you lose speed. Retest regularly to track progress.",
              "To improve, focus on accuracy first — speed follows — and learn to touch type without looking at the keyboard. Track how much text you produce over time with the Word Counter; writing volume and typing speed improve together with regular practice.",
            ],
          },
        ],
      },
      tr: {
        title: "WPM nedir? Yazma hızınızı anlamak",
        desc: "Kelime/dakika (WPM) ne demek, iyi bir yazma hızı nedir ve kendi WPM'inizi ücretsiz nasıl ölçüp geliştireceğinizi öğrenin.",
        intro:
          "WPM — dakikadaki kelime sayısı — yazma hızının standart ölçüsüdür. Doğru şekilde ne kadar hızlı yazabildiğinizi gösterir ve işverenlerin, okulların ve yazma eğitmenlerinin beceri ölçmek için kullandığı sayıdır.",
        blocks: [
          {
            h2: "WPM nasıl ölçülür?",
            paragraphs: [
              "Standart tanım beş karakteri (boşluklar dahil) bir 'kelime' sayar. Yani brüt WPM, yazdığınız toplam karakterin beşe, sonra geçen dakikaya bölünmesiyle bulunur. Net WPM hatalarınızı çıkarır; bu yüzden ham hız yerine kullanılabilir çıktıyı yansıtır.",
              "Bu iki sayı önemlidir. Dakikada yirmi hata yaparak 90 WPM yazan biri, neredeyse hatasız 70 WPM yazan birinden çok daha az üretkendir.",
            ],
          },
          {
            h2: "İyi bir yazma hızı nedir?",
            paragraphs: [
              "Ortalama bir insan dakikada yaklaşık 40 kelime yazar. Yetkin bir ofis çalışanı 50-70 arasındadır. Profesyonel yazıcılar, programcılar ve transkripsiyoncular sıklıkla 80-100 WPM'e ulaşır; yarışmacı yazıcılar 120'yi geçer.",
            ],
            bullets: [
              "0–30 WPM: yeni başlayan, hâlâ tuşları arıyor.",
              "40–60 WPM: ortalama, günlük işler için rahat.",
              "70–100 WPM: hızlı, profesyonellerin tipik hızı.",
              "120+ WPM: yarışmacı düzeyi.",
            ],
          },
          {
            h2: "Hızınızı nasıl ölçersiniz ve geliştirirsiniz?",
            paragraphs: [
              "Yazma Hızı Testi'ni açın ve örnek metni yazın. Araç WPM'inizi, doğruluğunuzu, doğru tuş ve hata sayınızı gösterir; böylece hızı tam olarak nerede kaybettiğinizi görürsünüz. İlerlemeyi takip etmek için düzenli olarak yeniden test edin.",
              "Gelişmek için önce doğruluğa odaklanın — hız onu izler — ve klavyeye bakmadan yazmayı öğrenin. Zaman içinde ne kadar metin ürettiğinizi Kelime Sayacı ile takip edin; düzenli pratikle yazma hacmi ve hızı birlikte artar.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-remove-image-background",
    relatedTools: ["remove-bg", "image-crop", "image-converter"],
    content: {
      en: {
        title: "How to remove an image background for free",
        desc: "Learn how background removal works, when to use it, and how to erase an image background online in your browser without uploading your photo anywhere.",
        intro:
          "Removing the background from a product photo, logo or portrait is one of the most common image-editing tasks. Modern browser-based tools do it in seconds — and keep your files on your own device.",
        blocks: [
          {
            h2: "What background removal actually does",
            paragraphs: [
              "Background removal separates the foreground subject from everything behind it, leaving transparency. The result is usually a PNG or WebP file, because JPG cannot store a transparent background.",
              "There are two broad approaches: manual masking, where you trace the edges yourself, and automatic segmentation, where an algorithm detects the subject. Manual gives the most control on tricky edges like hair; automatic is faster for clean, high-contrast subjects.",
            ],
          },
          {
            h2: "How to remove a background with FreetoolsY",
            paragraphs: [
              "Open the Background Remover and drop in your image. The tool processes it in your browser and returns a cut-out with a transparent background that you can download instantly.",
            ],
            bullets: [
              "Choose a photo where the subject is clearly separated from the background.",
              "Let the tool detect and erase the background automatically.",
              "Download the transparent PNG and place it on any colour or design.",
            ],
          },
          {
            h2: "Tips for clean cut-outs",
            paragraphs: [
              "Good lighting and a contrasting background give the best results. If the automatic result misses a detail, crop tightly with the Image Crop tool first so the algorithm has less to analyse.",
              "If the final file needs to be smaller or a different format for the web, run it through the Image Converter. For product photos, a transparent PNG plus a clean white background is the safest combination for online stores.",
            ],
          },
        ],
      },
      tr: {
        title: "Görsel arka planı ücretsiz nasıl kaldırılır?",
        desc: "Arka plan kaldırmanın nasıl çalıştığını, ne zaman kullanılacağını ve fotoğrafı hiçbir yere yüklemeden tarayıcıda bir görselin arka planının nasıl silineceğini öğrenin.",
        intro:
          "Bir ürün fotoğrafı, logo veya portrenin arka planını kaldırmak en yaygın görsel düzenleme işlerinden biridir. Modern tarayıcı tabanlı araçlar bunu saniyeler içinde yapar — ve dosyalarınızı kendi cihazınızda tutar.",
        blocks: [
          {
            h2: "Arka plan kaldırma gerçekte ne yapar?",
            paragraphs: [
              "Arka plan kaldırma, ön plandaki özneyi arkasındaki her şeyden ayırır ve saydamlık bırakır. Sonuç genellikle PNG veya WebP dosyasıdır; çünkü JPG saydam arka plan saklayamaz.",
              "İki temel yaklaşım vardır: kenarları elle çizdiğiniz manuel maskeleme ve algoritmanın özneyi algıladığı otomatik segmentasyon. Manuel, saç gibi zor kenarlarda en fazla kontrolü verir; otomatik, temiz ve yüksek kontrastlı öznelerde daha hızlıdır.",
            ],
          },
          {
            h2: "FreetoolsY ile arka plan nasıl kaldırılır?",
            paragraphs: [
              "Arka Plan Kaldırıcı'yı açın ve görselinizi bırakın. Araç görseli tarayıcınızda işler ve anında indirebileceğiniz saydam arka planlı bir kesik döndürür.",
            ],
            bullets: [
              "Öznenin arka plandan net ayrıldığı bir fotoğraf seçin.",
              "Araç arka planı otomatik algılayıp silsin.",
              "Saydam PNG'yi indirin ve herhangi bir renk ya da tasarım üzerine yerleştirin.",
            ],
          },
          {
            h2: "Temiz kesikler için ipuçları",
            paragraphs: [
              "İyi aydınlatma ve kontrast oluşturan bir arka plan en iyi sonucu verir. Otomatik sonuç bir detayı kaçırırsa, önce Görsel Kırpma ile dar kırpın; böylece algoritmanın çözümleyeceği alan azalır.",
              "Nihai dosyanın web için daha küçük ya da farklı bir formatta olması gerekiyorsa Görsel Dönüştürücü'den geçirin. Ürün fotoğraflarında saydam PNG ile temiz beyaz arka plan, çevrimiçi mağazalar için en güvenli kombinasyondur.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-check-password-strength",
    relatedTools: ["password-strength-checker", "password-generator", "sha-hash-generator"],
    content: {
      en: {
        title: "How to check the strength of a password",
        desc: "Understand what makes a password strong, why length beats complexity, and how to test your password strength for free without sending it over the internet.",
        intro:
          "A strong password is the single most effective protection for an online account. But strong is not about adding a random symbol — it is mainly about length and unpredictability.",
        blocks: [
          {
            h2: "What makes a password strong?",
            paragraphs: [
              "Strength comes from entropy — the number of guesses an attacker needs. Every extra character multiplies that number, which is why a long passphrase beats a short, complex password. The phrase 'correct-horse-battery-staple' is far stronger than 'P@ssw0rd!'.",
              "Reused passwords are the biggest risk. If one site is breached, attackers try the same credentials everywhere. A unique password per account and a password manager are far more valuable than an exotic symbol.",
            ],
          },
          {
            h2: "How to test a password with FreetoolsY",
            paragraphs: [
              "Open the Password Strength Checker and type or paste the password you want to evaluate. The analysis runs locally in your browser, so the password is never transmitted.",
            ],
            bullets: [
              "Enter a candidate password and read the strength score.",
              "Follow the suggestions to add length or remove predictable patterns.",
              "Generate a fresh, unique password with the Password Generator and store it safely.",
            ],
          },
          {
            h2: "Storing and generating passwords",
            paragraphs: [
              "Use a password manager to generate and remember a different long password for every account. Then you only need to memorise one strong master passphrase.",
              "If you need to fingerprint a file or string, the SHA Hash Generator produces a SHA-256 digest. Note that for storing passwords you should use a slow, salted algorithm such as bcrypt or Argon2 rather than a plain SHA hash.",
            ],
          },
        ],
      },
      tr: {
        title: "Bir şifrenin gücü nasıl ölçülür?",
        desc: "Bir şifreyi güçlü yapan şeyi, uzunluğun neden karmaşıklıktan üstün olduğunu ve şifrenizi internete göndermeden ücretsiz nasıl test edeceğinizi öğrenin.",
        intro:
          "Güçlü bir şifre, çevrimiçi bir hesabı korumanın en etkili yoludur. Ancak güç, rastgele bir sembol eklemekle ilgili değildir — esas olarak uzunluk ve tahmin edilemezlikle ilgilidir.",
        blocks: [
          {
            h2: "Bir şifreyi güçlü yapan nedir?",
            paragraphs: [
              "Güç entropiden — saldırganın ihtiyaç duyduğu tahmin sayısından — gelir. Her ek karakter bu sayıyı çarpar; bu yüzden uzun bir parola, kısa ve karmaşık bir şifreyi yener. 'correct-horse-battery-staple' ifadesi 'P@ssw0rd!' ifadesinden çok daha güçlüdür.",
              "Tekrar kullanılan şifreler en büyük risktir. Bir site ihlal edilirse saldırganlar aynı kimlik bilgilerini her yerde dener. Her hesap için benzersiz bir şifre ve bir şifre yöneticisi, süslü bir sembolden çok daha değerlidir.",
            ],
          },
          {
            h2: "FreetoolsY ile şifre nasıl test edilir?",
            paragraphs: [
              "Şifre Gücü Testi'ni açın ve değerlendirmek istediğiniz şifreyi yazın veya yapıştırın. Analiz tarayıcınızda yerel çalışır; şifre hiçbir zaman iletilmez.",
            ],
            bullets: [
              "Bir şifre girin ve güç puanını okuyun.",
              "Uzunluk eklemek veya tahmin edilebilir kalıpları kaldırmak için önerileri izleyin.",
              "Şifre Üretici ile yeni ve benzersiz bir şifre üretip güvenle saklayın.",
            ],
          },
          {
            h2: "Şifreleri saklamak ve üretmek",
            paragraphs: [
              "Her hesap için farklı ve uzun bir şifre üretip hatırlamak üzere bir şifre yöneticisi kullanın. Böylece yalnızca tek bir güçlü ana parolayı ezberlemeniz yeter.",
              "Bir dosyanın veya metnin parmak izini çıkarmanız gerekiyorsa SHA Hash Üretici bir SHA-256 özeti üretir. Şifre saklamak için ise düz bir SHA yerine bcrypt veya Argon2 gibi yavaş ve tuzlanmış bir algoritma kullanmanız gerektiğini unutmayın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "url-encoding-explained",
    relatedTools: ["url-encoder", "url-parser", "base64"],
    content: {
      en: {
        title: "URL encoding explained: what %20 and %2F mean",
        desc: "Learn what percent-encoding (URL encoding) is, which characters must be escaped, and how to encode and decode URLs online for free.",
        intro:
          "URLs can only contain a limited set of characters. Any other character — a space, a slash inside a query value, or a non-English letter — has to be converted into a percent-escape like %20 before it can travel safely across the web.",
        blocks: [
          {
            h2: "Why URLs need encoding",
            paragraphs: [
              "The URL standard reserves characters such as ?, &, =, / and # with special meaning. If one of them appears inside a parameter value instead, the server would misread the address. Percent-encoding replaces the character with a % followed by its two-digit hexadecimal byte.",
              "A space becomes %20 (or + in form submissions), a slash becomes %2F, and the Turkish letter 'ş' becomes %C5%9F because it is encoded as its UTF-8 bytes.",
            ],
          },
          {
            h2: "How to encode and decode URLs with FreetoolsY",
            paragraphs: [
              "Paste a URL or text into the URL Encoder/Decoder and choose encode or decode. The tool escapes only the characters that need it and leaves the URL structure intact.",
            ],
            bullets: [
              "Encode a full URL to build a safe query string or redirect parameter.",
              "Decode a messy URL to read what it actually contains.",
              "Use the URL Parser to break an address into scheme, host, path and query parts.",
            ],
          },
          {
            h2: "Encoding vs Base64",
            paragraphs: [
              "URL encoding keeps a string readable and is meant for transport inside a URL. Base64 is a different scheme that can represent any binary data using 64 printable characters; it is more compact for data but not human-readable. They solve different problems.",
              "A common mistake is double-encoding a URL. If a link already contains %20, encoding it again turns the % into %25 and breaks the value. Encode once, at the point where the value is inserted.",
            ],
          },
        ],
      },
      tr: {
        title: "URL kodlaması nedir? %20 ve %2F ne anlama gelir?",
        desc: "Yüzde kodlamasının (URL kodlaması) ne olduğunu, hangi karakterlerin kaçış gerektirdiğini ve URL'leri çevrimiçi ücretsiz nasıl kodlayıp çözeceğinizi öğrenin.",
        intro:
          "URL'ler yalnızca sınırlı bir karakter kümesi içerebilir. Diğer her karakter — bir boşluk, sorgu değeri içindeki bir eğik çizgi ya da Türkçe bir harf — web üzerinde güvenle taşınabilmesi için %20 gibi bir yüzde kaçışına dönüştürülmelidir.",
        blocks: [
          {
            h2: "URL'ler neden kodlama gerektirir?",
            paragraphs: [
              "URL standardı ?, &, =, / ve # gibi karakterleri özel anlamlarla ayırır. Bunlardan biri bir parametre değerinin içinde geçerse sunucu adresi yanlış okur. Yüzde kodlaması, karakteri % ve ardından iki haneli onaltılık bayt ile değiştirir.",
              "Boşluk %20 (form gönderimlerinde +), eğik çizgi %2F olur ve 'ş' harfi UTF-8 baytları olarak kodlandığı için %C5%9F hâline gelir.",
            ],
          },
          {
            h2: "FreetoolsY ile URL nasıl kodlanır ve çözülür?",
            paragraphs: [
              "Bir URL veya metni URL Kodlayıcı/Çözücü'ye yapıştırın ve kodla ya da çöz seçin. Araç yalnızca gereken karakterleri kaçırır ve URL yapısını bozmadan bırakır.",
            ],
            bullets: [
              "Güvenli bir sorgu dizesi veya yönlendirme parametresi oluşturmak için tam bir URL kodlayın.",
              "Okunaksız bir URL'yi çözüp gerçekte ne içerdiğini görün.",
              "Adresi şema, host, yol ve sorgu parçalarına ayırmak için URL Ayrıştırıcı'yı kullanın.",
            ],
          },
          {
            h2: "Kodlama ve Base64 farkı",
            paragraphs: [
              "URL kodlaması dizeyi okunabilir tutar ve bir URL içinde taşımak için tasarlanmıştır. Base64, herhangi bir ikili veriyi 64 yazdırılabilir karakterle gösterebilen farklı bir şemadır; veri için daha kompakttır ama insan tarafından okunamaz. Farklı sorunları çözerler.",
              "Yaygın bir hata bir URL'yi iki kez kodlamaktır. Bir bağlantı zaten %20 içeriyorsa tekrar kodlamak yüzde işaretini %25 yapar ve değeri bozar. Değerin eklendiği noktada yalnızca bir kez kodlayın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-calculate-loan-emi",
    relatedTools: ["loan-emi-calculator", "compound-interest-calculator", "percentage-calculator"],
    content: {
      en: {
        title: "How to calculate a loan EMI (monthly payment)",
        desc: "Learn the EMI formula, how interest rate and loan term affect your monthly payment, and how to estimate a loan payment quickly with a free calculator.",
        intro:
          "EMI stands for Equated Monthly Instalment — the fixed amount you pay every month to repay a loan plus its interest. Knowing the formula helps you compare offers and understand where your money goes.",
        blocks: [
          {
            h2: "The EMI formula",
            paragraphs: [
              "EMI = P x r x (1+r)^n / ((1+r)^n - 1), where P is the principal, r is the monthly interest rate (annual rate divided by 12, then by 100) and n is the number of monthly payments. You do not need to compute it by hand — but understanding each term tells you why a longer term lowers the payment yet raises the total interest.",
              "At the start of the loan most of each payment is interest; over time the balance shifts toward principal. That is why paying extra early saves more than paying extra late.",
            ],
          },
          {
            h2: "How to estimate a payment with FreetoolsY",
            paragraphs: [
              "Open the Loan EMI Calculator, enter the amount, the annual interest rate and the term in years or months, and read the monthly payment plus the total interest.",
            ],
            bullets: [
              "Enter the loan amount, annual interest rate and term.",
              "See the fixed monthly instalment and the total interest over the life of the loan.",
              "Compare two scenarios by changing the term to see the trade-off.",
            ],
          },
          {
            h2: "EMI versus other ways to borrow",
            paragraphs: [
              "A fixed EMI is predictable, which makes budgeting easy. The alternative — paying only interest and repaying the principal at the end — has lower monthly cost but far higher total cost and more risk.",
              "To see how savings grow by the same compounding maths, the Compound Interest Calculator applies the same formula in reverse, and the Percentage Calculator is handy for quick rate comparisons between offers.",
            ],
          },
        ],
      },
      tr: {
        title: "Kredi taksiti (EMI) nasıl hesaplanır?",
        desc: "EMI formülünü, faiz oranı ve vadenin aylık ödemeyi nasıl etkilediğini ve ücretsiz bir hesaplayıcıyla kredi taksitinin hızlı nasıl tahmin edileceğini öğrenin.",
        intro:
          "EMI, Eşit Aylık Taksit anlamına gelir — bir krediyi faiziyle birlikte geri ödemek için her ay ödediğiniz sabit tutar. Formülü bilmek teklifleri karşılaştırmanıza ve paranızın nereye gittiğini anlamanıza yardımcı olur.",
        blocks: [
          {
            h2: "EMI formülü",
            paragraphs: [
              "EMI = P x r x (1+r)^n / ((1+r)^n - 1) formülünde P anapara, r aylık faiz oranı (yıllık oranın 12'ye bölünüp 100'e bölünmesi) ve n aylık ödeme sayısıdır. Elle hesaplamanız gerekmez — ama her terimi anlamak, uzun vadenin ödemeyi neden düşürürken toplam faizi neden artırdığını gösterir.",
              "Kredinin başında her ödemenin çoğu faizdir; zamanla bakiye anaparaya kayar. Bu yüzden erken ek ödeme yapmak, geç yapmaktan daha çok tasarruf sağlar.",
            ],
          },
          {
            h2: "FreetoolsY ile taksit nasıl tahmin edilir?",
            paragraphs: [
              "Kredi Taksit Hesaplayıcı'yı açın; tutarı, yıllık faiz oranını ve vadeyi yıl ya da ay olarak girin; aylık ödemeyi ve toplam faizi okuyun.",
            ],
            bullets: [
              "Kredi tutarını, yıllık faiz oranını ve vadeyi girin.",
              "Sabit aylık taksiti ve kredi boyunca ödenecek toplam faizi görün.",
              "Vadeyi değiştirerek iki senaryoyu karşılaştırın ve dengeyi görün.",
            ],
          },
          {
            h2: "EMI ve diğer borçlanma biçimleri",
            paragraphs: [
              "Sabit bir EMI öngörülebilirdir; bütçelemeyi kolaylaştırır. Alternatif — yalnızca faiz ödeyip anaparayı sonda geri ödemek — aylık maliyeti düşürür ama toplam maliyeti ve riski çok artırır.",
              "Tasarrufun aynı bileşik faiz matematiğiyle nasıl büyüdüğünü görmek için Bileşik Faiz Hesaplayıcı aynı formülü tersine uygular; Yüzde Hesaplayıcı ise teklifler arasındaki oran karşılaştırmalarında işe yarar.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-create-a-favicon",
    relatedTools: ["favicon-generator", "image-converter", "color-converter"],
    content: {
      en: {
        title: "How to create a favicon for your website",
        desc: "Learn what a favicon is, which sizes and formats you need, and how to generate a favicon from text or an image and add it to your site for free.",
        intro:
          "A favicon is the small icon shown in a browser tab, bookmark list and search results. It is a tiny detail that makes a site look finished and helps users recognise it among many open tabs.",
        blocks: [
          {
            h2: "What files a favicon needs",
            paragraphs: [
              "Modern sites usually need a 32x32 PNG, a 180x180 Apple touch icon, and an SVG or ICO for older browsers. Browsers pick the best match automatically when the files are declared in the HTML head.",
              "SVG is ideal because it stays sharp at any size, but a simple PNG set covers every current device. Keeping the artwork minimal — a bold letter or simple shape — reads better at tab size than a detailed logo.",
            ],
          },
          {
            h2: "How to make a favicon with FreetoolsY",
            paragraphs: [
              "Open the Favicon Generator, choose a letter or short text, pick foreground and background colours, and download the result as PNG or ICO.",
            ],
            bullets: [
              "Type one or two characters and choose a background colour.",
              "Download the PNG and ICO files.",
              "Upload them to your site and link them in your HTML head.",
            ],
          },
          {
            h2: "Using favicons correctly",
            paragraphs: [
              "Reference the icon in every page's head with a link tag, and keep the file at the site root so crawlers and browsers can find a default favicon.ico. Missing favicons cause 404 requests that clutter your server logs.",
              "If you are starting from an existing logo image instead of text, resize it to a square with the Image Resizer and convert it to PNG with the Image Converter. Pick colours that match your brand using the Color Converter.",
            ],
          },
        ],
      },
      tr: {
        title: "Web siteniz için favicon nasıl oluşturulur?",
        desc: "Favicon'un ne olduğunu, hangi boyut ve formatlara ihtiyacınız olduğunu ve metin ya da görselden ücretsiz favicon üretip sitenize nasıl ekleyeceğinizi öğrenin.",
        intro:
          "Favicon, tarayıcı sekmesinde, yer imleri listesinde ve arama sonuçlarında gösterilen küçük simgedir. Sitenin tamamlanmış görünmesini sağlayan ve kullanıcıların sayısız açık sekme arasında sitenizi tanımasına yardımcı olan küçük bir ayrıntıdır.",
        blocks: [
          {
            h2: "Favicon'un gerektirdiği dosyalar",
            paragraphs: [
              "Modern siteler genellikle 32x32 PNG, 180x180 Apple touch icon ve eski tarayıcılar için bir SVG ya da ICO gerektirir. Dosyalar HTML head'de tanımlandığında tarayıcılar en uygun eşleşmeyi otomatik seçer.",
              "SVG idealdir çünkü her boyutta keskin kalır, ancak basit bir PNG seti güncel tüm cihazları kapsar. Görseli sade tutmak — kalın bir harf veya basit bir şekil — sekme boyutunda detaylı bir logodan daha iyi okunur.",
            ],
          },
          {
            h2: "FreetoolsY ile favicon nasıl yapılır?",
            paragraphs: [
              "Favicon Üretici'yi açın, bir harf veya kısa metin seçin, ön plan ve arka plan renklerini belirleyin ve sonucu PNG ya da ICO olarak indirin.",
            ],
            bullets: [
              "Bir veya iki karakter yazın ve arka plan rengini seçin.",
              "PNG ve ICO dosyalarını indirin.",
              "Sitenize yükleyin ve HTML head'de bağlayın.",
            ],
          },
          {
            h2: "Favicon'ları doğru kullanmak",
            paragraphs: [
              "Simgeyi her sayfanın head'inde bir link etiketiyle referanslayın ve dosyayı sitenin kök dizininde tutun ki tarayıcılar ve tarayıcı botları varsayılan bir favicon.ico bulabilsin. Eksik favicon'lar sunucu günlüklerini dolduran 404 isteklere yol açar.",
              "Metin yerine mevcut bir logo görselinden başlıyorsanız, Görsel Yeniden Boyutlandırıcı ile kare hâle getirip Görsel Dönüştürücü ile PNG'ye çevirin. Markanızla uyumlu renkleri Renk Dönüştürücü ile seçin.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-make-an-acronym-from-a-name",
    relatedTools: ["acronym-generator", "anagram-solver", "word-scrambler"],
    content: {
      en: {
        title: "How to make an acronym from a name or phrase",
        desc: "Learn how to build acronyms from names, words and phrases: the rules, three common methods and a step-by-step approach you can apply in seconds.",
        intro:
          "An acronym is a word formed from the first letters of a phrase, like NASA from National Aeronautics and Space Administration. People make acronyms for companies, teams, pets and project codenames — and the good ones are always a balance of meaning and pronounceability.",
        blocks: [
          {
            h2: "What makes a good acronym?",
            paragraphs: [
              "A strong acronym is short, pronounceable and easy to spell. NASA works because it sounds like a word; a string like CXCR4 only works as an identifier. If people have to read your acronym letter by letter, it has failed as an acronym.",
              "Acronyms also get read out loud far more often than their creators expect. Say it aloud, use it in a sentence, and ask someone else to spell it back. Combinations that look harmless on paper often turn awkward the moment they are spoken.",
            ],
          },
          {
            h2: "Three common ways to build one",
            paragraphs: [
              "An initialism takes only the first letters of each word, such as FBI. An acrostic keeps those letters in order but shapes them into a readable word, which is how most memorable project names are built. A backronym runs the other way: you already like a word and invent words to fit each of its letters.",
              "When certain letters are fixed — the initials of a name, or letters you must spell out such as B.A.R.K. — lock them first. Then fill the free positions with words that carry the meaning you want.",
            ],
            bullets: [
              "Decide the length: three to five letters reads best.",
              "Lock the letters that must appear from the name or phrase.",
              "Fill each free slot with a word that matches your theme.",
              "Read the result aloud before you commit to it.",
            ],
          },
          {
            h2: "Making one in seconds with FreetoolsY",
            paragraphs: [
              "Open the Acronym Generator, type the name or phrase, and the tool proposes matching words for every position of the acronym. Try a few combinations, switch to the dotted style if you need a format like B.A.R.K., and copy the one that sounds right.",
              "If you are starting from a jumbled set of letters rather than a phrase — for example working out which words you can make from a given sequence — the Anagram Solver lists every arrangement of those letters, and the Word Scrambler shuffles them into a new order instantly.",
            ],
            bullets: [
              "Enter the name, phrase or the letters you must keep.",
              "Choose the style: plain, upper case or dotted.",
              "Copy the best combination and use it anywhere.",
            ],
          },
        ],
      },
      tr: {
        title: "İsimden veya cümleden acronym (kısaltma) nasıl yapılır",
        desc: "İsimlerden, kelimelerden ve cümlelerden kısaltma üretmeyi öğrenin: kurallar, üç yaygın yöntem ve saniyeler içinde uygulayabileceğiniz adım adım yaklaşım.",
        intro:
          "Acronym, bir cümlenin baş harflerinden oluşan kelimedir; örneğin NASA, National Aeronautics and Space Administration'dan gelir. İnsanlar şirketler, takımlar, evcil hayvanlar ve proje kod adları için kısaltma üretir — iyileri her zaman anlam ile okunabilirlik arasındaki dengeyi korur.",
        blocks: [
          {
            h2: "İyi bir acronym'i ne yapar?",
            paragraphs: [
              "Güçlü bir acronym kısa, sesli okunabilir ve yazması kolaydır. NASA iyi çalışır çünkü bir kelime gibi duyulur; CXCR4 gibi bir dize yalnızca bir tanımlayıcı olarak işe yarar. İnsanlar kısaltmanızı harf harf okumak zorunda kalıyorsa görevini yapmamıştır.",
              "Kısaltmalar ayrıca yaratıcılarının beklediğinden çok daha sık sesli okunur. Sesli okuyun, bir cümlede kullanın ve bir başkasına yazdırın. Kağıtta zararsız görünen kombinasyonlar konuşulduğu anda tuhaflaşabilir.",
            ],
          },
          {
            h2: "Birini oluşturmanın üç yaygın yolu",
            paragraphs: [
              "Initialism yalnızca her kelimenin ilk harflerini alır (FBI gibi). Acrostic bu harfleri sırayı koruyarak okunabilir bir kelime hâline getirir; akılda kalıcı proje adlarının çoğu böyle yapılır. Tersine çalışan bir yaklaşım ise backronym'dur: kelimeyi önceden seversiniz ve harflerine uyan kelimeleri siz üretirsiniz.",
              "Bazı harfler sabitse — bir ismin baş harfleri ya da yazmak zorunda olduğunuz B.A.R.K. gibi harfler — önce onları kilitleyin. Ardından boş kalan pozisyonları istediğiniz anlamı taşıyan kelimelerle doldurun.",
            ],
            bullets: [
              "Uzunluğu belirleyin: üç ile beş harf en iyi okunur.",
              "İsimden veya cümleden görünmesi gereken harfleri sabitleyin.",
              "Her boş yere temanıza uyan bir kelime yerleştirin.",
              "Sonucu kesinleştirmeden önce sesli okuyun.",
            ],
          },
          {
            h2: "FreetoolsY ile saniyeler içinde üretme",
            paragraphs: [
              "Acronym Üretici'yi açın, adı veya cümleyi yazın; araç kısaltmanın her pozisyonu için eşleşen kelimeler önerir. Birkaç kombinasyon deneyin, B.A.R.K. gibi noktalı biçim gerekiyorsa stili değiştirin ve duyduğunuz gibi duranı kopyalayın.",
              "Cümle yerine karışık bir harf kümesinden başlıyorsanız — örneğin verilen bir diziden hangi kelimelerin çıkarılacağını bulmak istiyorsanız — Anagram Çözücü o harflerin tüm dizilişlerini listeler, Kelime Karıştırıcı ise onları anında yeni bir sıraya koyar.",
            ],
            bullets: [
              "Adı, cümleyi veya korunması gereken harfleri girin.",
              "Biçimi seçin: düz, büyük harf veya noktalı.",
              "En iyi kombinasyonu kopyalayın ve her yerde kullanın.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "how-to-write-cron-expressions",
    relatedTools: ["cron-tester"],
    content: {
      en: {
        title: "How to write cron expressions: fields, examples and testing",
        desc: "Learn what a cron expression is, what each of the five fields means, common schedule patterns, and how to test a cron job before you trust it.",
        intro:
          "A cron expression is a five-field string that tells a Unix-like system when to run a job: every night at 3am, every 15 minutes, or on the first day of each month. Servers use it to schedule backups, reports, clean-ups and data syncs.",
        blocks: [
          {
            h2: "The five fields of a cron expression",
            paragraphs: [
              "From left to right the fields are: minute (0–59), hour (0–23), day of month (1–31), month (1–12) and day of week (0–7, where both 0 and 7 mean Sunday). Each field accepts a number, a list such as 1,3,5, a range such as 1–5, a step such as */15, or a combination of them. A bare asterisk means any value.",
              "So 0 3 * * * means minute 0 of hour 3, any day, any month, any weekday — in other words, every day at 3:00. The fields combine with AND logic: a value must match every non-wildcard field to trigger.",
            ],
            bullets: [
              "`0 3 * * *` — every day at 3:00 am.",
              "`*/15 * * * *` — every 15 minutes.",
              "`0 9 * * 1–5` — 9:00 am on weekdays only.",
              "`30 2 1 * *` — 2:30 am on the 1st of every month.",
            ],
          },
          {
            h2: "Common cron patterns",
            paragraphs: [
              "Most schedules people need are covered by a handful of patterns. Run hourly on the hour: 0 * * * *. Every Sunday at midnight: 0 0 * * 0. Every six hours: 0 */6 * * *. At 8:15 am every Monday: 15 8 * * 1.",
              "Two details catch almost everyone. Some implementations treat day-of-week as 0–6 with Sunday as 7 instead of 0, and many systems run a job only when both day-of-month and day-of-week match rather than either one — so combining both fields rarely does what you expect.",
            ],
          },
          {
            h2: "Test before you schedule it",
            paragraphs: [
              "A cron expression is easy to type and easy to get subtly wrong: one character changes a nightly job into an hourly one, and nothing warns you until the load spike. Put the expression into the Cron Expression Tester before you deploy it.",
              "The tester validates each field separately, explains in plain language what the schedule actually means, and prints the next five run times. Those five timestamps are the real test — read them out and confirm they are exactly the moments you intended, then save the expression with confidence.",
            ],
            bullets: [
              "Validate the expression field by field.",
              "Read the plain-language description of the schedule.",
              "Check the next five run times against your intention.",
              "Watch the timezone: cron uses server time, not your browser time.",
            ],
          },
        ],
      },
      tr: {
        title: "Cron ifadesi nasıl yazılır: alanlar, örnekler ve test",
        desc: "Cron ifadesinin ne olduğunu, beş alanın ne anlama geldiğini, yaygın zamanlama kalıplarını ve cron görevine güvenmeden önce nasıl test edeceğinizi öğrenin.",
        intro:
          "Cron ifadesi, benzeri Unix sistemlerine bir işin ne zaman çalışacağını söyleyen beş alanlı bir dizedir: her gece 3'te, her 15 dakikada bir ya da her ayın ilk gününde. Sunucular yedekleri, raporları, temizlikleri ve veri eşitlemelerini böyle planlar.",
        blocks: [
          {
            h2: "Cron ifadesinin beş alanı",
            paragraphs: [
              "Soldan sağa alanlar: dakika (0–59), saat (0–23), ayın günü (1–31), ay (1–12) ve haftanın günü (0–7; burada hem 0 hem 7 Pazar'dır). Her alan bir sayı, 1,3,5 gibi bir liste, 1–5 gibi bir aralık, */15 gibi bir adım veya bunların karışımını kabul eder. Yalnızca yıldız işareti herhangi bir değer demektir.",
              "Yani 0 3 * * * ifadesi; her gün, her ay, her haftanın gününde saat 3'ün 0. dakikası — başka bir deyişle her gün 03:00 demektir. Alanlar VE mantığıyla birleşir: bir değer tetiklenmesi için tüm yıldız olmayan alanlarla eşleşmelidir.",
            ],
            bullets: [
              "`0 3 * * *` — her gün 03:00'da.",
              "`*/15 * * * *` — her 15 dakikada bir.",
              "`0 9 * * 1–5` — yalnızca hafta içi 09:00'da.",
              "`30 2 1 * *` — her ayın 1'inde 02:30'da.",
            ],
          },
          {
            h2: "Yaygın cron kalıpları",
            paragraphs: [
              "Çoğu zamanlama birkaç kalıpla karşılanır. Saat başı her saat: 0 * * * *. Her Pazar gece yarısı: 0 0 * * 0. Altı saatte bir: 0 */6 * * *. Her Pazartesi 08:15'te: 15 8 * * 1.",
              "Neredeyse herkesi yakalayan iki detay vardır. Bazı uygulamalar haftanın gününü Pazar 7 olacak şekilde 0–6 olarak ele alır ve birçok sistem hem ayın günü hem haftanın günü eşleştiğinde çalışır; yani iki alanı birlikte kullanmak çoğu zaman beklentiyi karşılamaz.",
            ],
          },
          {
            h2: "Zamanlamadan önce test edin",
            paragraphs: [
              "Cron ifadesi yazması kolay, yanlış yazması kolaydır: tek bir karakter gecelik görevi saatlik yapar ve uyarı gelene kadar yük artışını görürsünüz. İfadeyi yayına almadan önce Cron İfade Testi'ne koyun.",
              "Araç her alanı ayrı ayrı doğrulular, zamanlamanın gerçekte ne anlama geldiğini sade dille açıklar ve sonraki beş çalışma zamanını basar. Beş zaman damgası gerçek testtir — okuyun ve tam da kastettiğiniz anlar olduğunu onaylayın, sonra ifadeyi güvenle kaydedin.",
            ],
            bullets: [
              "İfadeyi alan alan doğrulayın.",
              "Zamanlamanın sade dildeki açıklamasını okuyun.",
              "Sonraki beş çalışma zamanını niyetinizle karşılaştırın.",
              "Saat dilimine dikkat edin: cron tarayıcı saatinizle değil sunucu saatiyle çalışır.",
            ],
          },
        ],
      },
    },
  },
];

export const guides: Guide[] = GUIDE_ORDER.map((slug) => {
  const guide = GUIDE_LIST.find((item) => item.slug === slug);
  if (!guide) throw new Error(`GUIDE_ORDER refers to a missing guide: ${slug}`);
  return guide;
});

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
