(function () {
  var books = [
    {
      id: "yu",
      title: "驭人经",
      seal: "驭",
      meta: "指定整理本 | 八卷",
      tagline: "驭吏、驭才、驭士、驭心等用人之术",
      notice: "本页按你指定的《驭人经》八卷整理本收入正文。题名、作者和底本来源仍建议后续继续核验；手机版只标为“指定整理本”。",
      chapters: [
        { title: "驭吏", full: "驭吏卷一", text: "吏不治，上无德也。吏不驭，上无术也。吏骄则斥之。吏狂则抑之。吏怠则警之。吏罪则罚之。明规当守，暗规勿废焉。君子无为，小人或成焉。" },
        { title: "驭才", full: "驭才卷二", text: "上驭才焉。下驭庸焉。才不侍昏主。庸不从贤者。驭才自明。驭庸自谦。举之勿遗。用之勿苛也。待之勿薄。罚之勿轻也。" },
        { title: "驭士", full: "驭士卷三", text: "驭人必驭士也。驭士必驭情也。敬士则和。礼士则友。蔑士则乱。辱士则敌。以文驭士，其术莫掩。以武驭士，其武莫扬。士贵己贵。士贱己贱矣。" },
        { title: "驭忠", full: "驭忠卷四", text: "忠者直也，不驭则窘焉。忠者烈也，不驭则困焉。乱不责之。安不弃之。孤则援之。谤则宠之。私不驭忠。公堪改志也。赏不驭忠。旌堪励众也。" },
        { title: "驭奸", full: "驭奸卷五", text: "奸不绝，惟驭少害也。奸不止，惟驭可制也。以利使奸。以智防奸。以力除奸。以忍容奸。君子不计恶。小人不虑果。罪隐不发。罪昭必惩矣。" },
        { title: "驭智", full: "驭智卷六", text: "智不服愚也。智不拒诚也。智者驭智，不以智取。尊者驭智，不以势迫。强者驭智，不以力较。智不及则纳谏。事不兴则恃智。不忌其失。惟记其功。智不负德者焉。" },
        { title: "驭愚", full: "驭愚卷七", text: "愚者不悟，诈之。愚者不智，谋之。愚者不慎，误之。君子驭愚，施以惠也。小人驭愚，施以诺也。驭者勿愚也。大任不予。小诺勿许。蹇则近之。达则远之矣。" },
        { title: "驭心", full: "驭心卷八", text: "不知其心，不驭其人也。不知其变，不驭其时也。君子拒恶。小人拒善。明主识人。庸主进私。不惜名。勿吝财。莫嫌仇。人皆堪驭焉。" }
      ]
    },
    {
      id: "hy",
      title: "寒窑赋",
      seal: "寒",
      meta: "又名《破窑赋》 | 旧题吕蒙正",
      tagline: "时、运、命与人生起伏",
      notice: "《寒窑赋》又常题《破窑赋》。民间流传很广，但作者、成文时代和版本系统均有争议，研究时宜写“旧题吕蒙正”或“传为吕蒙正”。",
      chapters: [
        { title: "全文", full: "通行本正文", text: "天有不测风云，人有旦夕祸福。蜈蚣百足，行不及蛇；雄鸡两翼，飞不过鸦；马有千里之程，无骑不能自往；人有冲天之志，非运不能自通。\n\n盖闻：人生在世，富贵不能淫，贫贱不能移。文章盖世，孔子厄于陈邦；武略超群，太公钓于渭水。颜渊命短，殊非凶恶之徒；盗跖年长，岂是善良之辈。尧帝明圣，却生不肖之儿；瞽叟愚顽，反生大孝之子。\n\n张良原是布衣，萧何称谓县吏。晏子身无五尺，封为齐国宰相；孔明居卧草庐，能作蜀汉军师。楚王虽雄，难免乌江自刎；汉王虽弱，竟有万里江山。李广有射虎之威，到老无封；冯唐有乘龙之才，一生不遇。韩信未遇之时，无一日三餐，及至运行，腰悬三尺玉印，一旦时衰，死于阴人之手。\n\n有先贫而后富，有老壮而少衰。满腹文章，白发竟然不中；才疏学浅，少年及第登科。深院宫娥，运退反为妓妾；风流妓女，时来配作夫人。青春美女，却招愚蠢之夫；俊秀郎君，反配粗丑之妇。\n\n蛟龙未遇，潜水于鱼鳖之间；君子失时，拱手于小人之下。衣服虽破，常存仪礼之容；面带忧愁，每抱怀安之量。时遭不遇，只宜安贫守分；心若不欺，必然扬眉吐气。初贫君子，天然骨骼生成；乍富小人，不脱贫寒肌体。\n\n天不得时，日月无光；地不得时，草木不生；水不得时，风浪不平；人不得时，利运不通。注福注禄，命里已安排定，富贵谁不欲？人若不依根基八字，岂能为卿为相？\n\n吾昔寓居洛阳，朝求僧餐，暮宿破窑，思衣不可遮其体，思食不可济其饥，上人憎，下人厌，人道我贱，非我不弃也。今居朝堂，官至极品，位置三公，身虽鞠躬于一人之下，而列职于千万人之上，有挞百僚之杖，有斩鄙吝之剑，思衣而有罗锦千箱，思食而有珍馐百味，出则壮士执鞭，入则佳人捧觞，上人宠，下人拥。人道我贵，非我之能也，此乃时也！运也！命也！\n\n嗟呼！人生在世，富贵不可尽用，贫贱不可自欺，听由天地循环，周而复始焉。" }
      ]
    },
    {
      id: "qian",
      title: "钱本草",
      seal: "钱",
      meta: "唐 · 张说 | 《全唐文》卷二二六",
      tagline: "金钱的利害与取予之道",
      notice: "据《全唐文》卷二二六《钱本草》整理。正文很短，重点在“积散合道”和仁、义、礼、信、智等德目。",
      chapters: [
        { title: "全文", full: "原文全文", text: "钱味甘，大热有毒，偏能驻颜，彩泽流润，善疗饥寒困厄之患，立验。能利邦国，污贤达，畏清廉。\n\n贪婪者服之，以均平为良，如不均平，则冷热相激，令人霍乱。其药采无时，采至非理则伤神。此既流行，能役神灵，通鬼气。\n\n如积而不散，则有水火盗贼之灾生；如散而不积，则有饥寒困厄之患至。一积一散谓之道，不以为珍谓之德，取与合宜谓之义，使无非分谓之礼，博施济众谓之仁，出不失期谓之信，入不妨己谓之智，以此七术精炼方可。\n\n久而服之，令人长寿；若服之非理，则弱志伤神，切须忌之。" }
      ]
    },
    {
      id: "jie",
      title: "诫子书",
      seal: "诫",
      meta: "三国 · 诸葛亮 | 传世辑本文本",
      tagline: "修身、治学、立志、惜时",
      notice: "正文采用“澹泊、慆慢、冶性、志与岁去”的口径，并保留常见异文提示。正式引用时应说明所据版本。",
      chapters: [
        { title: "全文", full: "原文全文", text: "夫君子之行，静以修身，俭以养德。\n\n非澹泊无以明志，非宁静无以致远。\n\n夫学须静也，才须学也，非学无以广才，非志无以成学。\n\n慆慢则不能励精，险躁则不能冶性。\n\n年与时驰，志与岁去，遂成枯落，多不接世，悲守穷庐，将复何及！" }
      ]
    }
  ];

  var state = {
    screen: "reader",
    bookId: "yu",
    chapter: 7,
    panelOpen: false,
    fontStep: Number(localStorage.getItem("mobile-font-step") || "0")
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function currentBook() {
    return books.find(function (book) { return book.id === state.bookId; }) || books[0];
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char];
    });
  }

  function paragraphs(text) {
    return text.split(/\n+/).filter(Boolean).map(function (part) {
      return "<p>" + escapeHtml(part) + "</p>";
    }).join("");
  }

  function setScreen(screen) {
    state.screen = screen;
    ["library", "reader", "search", "notes"].forEach(function (name) {
      byId("screen-" + name).classList.toggle("active", name === screen);
    });
    document.querySelectorAll(".tab").forEach(function (tab) {
      tab.classList.toggle("active", tab.dataset.screen === screen);
    });
    if (screen === "notes") renderNotes();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setBook(id, chapter) {
    state.bookId = id;
    var book = currentBook();
    state.chapter = typeof chapter === "number" ? chapter : Math.min(state.chapter, book.chapters.length - 1);
    state.panelOpen = false;
    renderAll();
    setScreen("reader");
  }

  function renderBookStrip() {
    byId("book-strip").innerHTML = books.map(function (book) {
      return '<button class="book-chip ' + (book.id === state.bookId ? "active" : "") + '" data-book="' + book.id + '">' + escapeHtml(book.title) + "</button>";
    }).join("");
  }

  function renderReader() {
    var book = currentBook();
    var chapter = book.chapters[state.chapter] || book.chapters[0];
    var chapterButtons = book.chapters.map(function (item, index) {
      return '<button class="chapter-chip ' + (index === state.chapter ? "active" : "") + '" data-chapter="' + index + '">' + escapeHtml(item.title) + "</button>";
    }).join("");
    byId("screen-reader").innerHTML =
      '<section class="reader-hero">' +
        '<div class="reader-title-row">' +
          '<div><h2 class="reader-title">' + escapeHtml(book.title) + '</h2><p class="reader-meta">' + escapeHtml(book.meta) + '</p></div>' +
          '<div class="seal">' + escapeHtml(book.seal) + '</div>' +
        '</div>' +
        '<div class="notice">' + escapeHtml(book.notice) + '</div>' +
      '</section>' +
      '<div class="chapter-strip" aria-label="章节">' + chapterButtons + '</div>' +
      '<article class="reader-card">' +
        '<div class="reader-card-head">' +
          '<h2>' + escapeHtml(chapter.full) + '</h2>' +
          '<div class="reader-actions">' +
            '<button class="mini-btn" data-action="font-minus" aria-label="缩小字号">A-</button>' +
            '<button class="mini-btn" data-action="font-plus" aria-label="放大字号">A+</button>' +
            '<button class="mini-btn" data-action="toggle-panel" aria-label="版本提示">核</button>' +
          '</div>' +
        '</div>' +
        '<div class="reader-body"><div class="classic-text">' + paragraphs(chapter.text) + '</div></div>' +
        '<div class="mode-panel ' + (state.panelOpen ? "active" : "") + '">' +
          '<strong>版本提示：</strong>' + escapeHtml(book.notice) +
        '</div>' +
      '</article>';
    document.documentElement.style.setProperty("--reader-size", (19 + state.fontStep) + "px");
  }

  function renderLibrary() {
    byId("screen-library").innerHTML =
      '<div class="library-list">' +
      books.map(function (book) {
        return '<button class="library-card ' + (book.id === state.bookId ? "active" : "") + '" data-book="' + book.id + '">' +
          '<span class="tagline">' + escapeHtml(book.meta) + '</span>' +
          '<h2>' + escapeHtml(book.title) + '</h2>' +
          '<p>' + escapeHtml(book.tagline) + '</p>' +
        '</button>';
      }).join("") +
      '</div>';
  }

  function searchRows(query) {
    var rows = [];
    books.forEach(function (book) {
      book.chapters.forEach(function (chapter, index) {
        var haystack = book.title + " " + book.meta + " " + book.tagline + " " + chapter.full + " " + chapter.text;
        if (!query || haystack.indexOf(query) >= 0) {
          rows.push({ book: book, chapter: chapter, index: index });
        }
      });
    });
    return rows.slice(0, 20);
  }

  function renderSearch(query) {
    var rows = query ? searchRows(query) : [];
    byId("screen-search").innerHTML =
      '<div class="search-box">' +
        '<input id="mobile-search-input" type="search" placeholder="搜原文、篇名、主题" value="' + escapeHtml(query || "") + '">' +
      '</div>' +
      '<div class="search-results">' +
        (query ? rows.map(function (row) {
          var text = row.chapter.text.replace(/\s+/g, " ");
          var start = Math.max(0, text.indexOf(query) - 18);
          var excerpt = text.slice(start, start + 72);
          return '<button class="result-card" data-book="' + row.book.id + '" data-chapter="' + row.index + '">' +
            '<strong>' + escapeHtml(row.book.title + " · " + row.chapter.full) + '</strong>' +
            '<span>' + escapeHtml(excerpt || row.book.tagline) + '</span>' +
          '</button>';
        }).join("") || '<div class="empty">没有找到匹配内容</div>' : '<div class="empty">输入关键词即可搜索四篇文本</div>') +
      '</div>';
  }

  function renderNotes() {
    var book = currentBook();
    var key = "mobile-note-" + book.id;
    var value = localStorage.getItem(key) || "";
    byId("screen-notes").innerHTML =
      '<div class="notes-layout">' +
        '<section class="note-card">' +
          '<h2>' + escapeHtml(book.title) + '笔记</h2>' +
          '<textarea id="note-text" placeholder="记录你的版本核查、句读、疑问和心得。">' + escapeHtml(value) + '</textarea>' +
          '<button class="primary-btn" id="save-note">保存笔记</button>' +
        '</section>' +
      '</div>';
  }

  function renderAll() {
    renderBookStrip();
    renderReader();
    renderLibrary();
    renderSearch("");
    if (state.screen === "notes") renderNotes();
  }

  function showToast(text) {
    var toast = byId("toast");
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1600);
  }

  function handleClick(event) {
    var tab = event.target.closest(".tab");
    if (tab) {
      setScreen(tab.dataset.screen);
      return;
    }
    var searchButton = event.target.closest("#open-search");
    if (searchButton) {
      setScreen("search");
      setTimeout(function () {
        var input = byId("mobile-search-input");
        if (input) input.focus();
      }, 80);
      return;
    }
    var bookButton = event.target.closest("[data-book]");
    if (bookButton) {
      setBook(bookButton.dataset.book, Number(bookButton.dataset.chapter || 0));
      return;
    }
    var chapterButton = event.target.closest("[data-chapter]");
    if (chapterButton) {
      state.chapter = Number(chapterButton.dataset.chapter);
      state.panelOpen = false;
      renderReader();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    var action = event.target.closest("[data-action]");
    if (action) {
      if (action.dataset.action === "font-plus") state.fontStep = Math.min(5, state.fontStep + 1);
      if (action.dataset.action === "font-minus") state.fontStep = Math.max(-3, state.fontStep - 1);
      if (action.dataset.action === "toggle-panel") state.panelOpen = !state.panelOpen;
      localStorage.setItem("mobile-font-step", String(state.fontStep));
      renderReader();
      return;
    }
    if (event.target.id === "save-note") {
      localStorage.setItem("mobile-note-" + state.bookId, byId("note-text").value);
      showToast("已保存笔记");
    }
  }

  function handleInput(event) {
    if (event.target.id === "mobile-search-input") {
      renderSearch(event.target.value.trim());
      var input = byId("mobile-search-input");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    var isWeb = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!isWeb) return;
    navigator.serviceWorker.register("./service-worker.js").catch(function () {});
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("input", handleInput);
  renderAll();
  registerServiceWorker();
})();
