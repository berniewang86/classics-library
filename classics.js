(function () {
  var readingButton = null;

  var searchIndex = [
    { b: "hy-sec", n: "寒窑赋", t: "天有不测风云，人有旦夕祸福", k: "命运 破窑赋 存疑" },
    { b: "hy-sec", n: "寒窑赋", t: "人有冲天之志，非运不能自通", k: "时运 志向" },
    { b: "hy-sec", n: "寒窑赋", t: "时遭不遇，只宜安贫守分", k: "处世 通行本" },
    { b: "qian-sec", n: "钱本草", t: "钱味甘，大热有毒", k: "财富 全唐文" },
    { b: "qian-sec", n: "钱本草", t: "一积一散谓之道", k: "财富 道" },
    { b: "qian-sec", n: "钱本草", t: "取与合宜谓之义", k: "财富 德行" },
    { b: "yu-sec", n: "驭人经", t: "吏不治，上无德也。吏不驭，上无术也。", k: "驭吏 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "上驭才焉。下驭庸焉。才不侍昏主。", k: "驭才 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "驭人必驭士也。驭士必驭情也。", k: "驭士 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "忠者直也，不驭则窘焉。忠者烈也，不驭则困焉。", k: "驭忠 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "奸不绝，惟驭少害也。奸不止，惟驭可制也。", k: "驭奸 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "智不服愚也。智不拒诚也。", k: "驭智 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "愚者不悟，诈之。愚者不智，谋之。", k: "驭愚 指定整理本" },
    { b: "yu-sec", n: "驭人经", t: "不知其心，不驭其人也。不知其变，不驭其时也。", k: "驭心 指定整理本" },
    { b: "jie-sec", n: "诫子书", t: "静以修身，俭以养德", k: "修身" },
    { b: "jie-sec", n: "诫子书", t: "非澹泊无以明志，非宁静无以致远", k: "志向 修身 异文" },
    { b: "jie-sec", n: "诫子书", t: "年与时驰，志与岁去，将复何及", k: "惜时 异文" }
  ];

  function showSec(id) {
    var sections = document.querySelectorAll(".sec");
    for (var i = 0; i < sections.length; i++) sections[i].classList.remove("active");
    var section = document.getElementById(id);
    if (section) {
      section.classList.add("active");
      window.scrollTo(0, 0);
    }
  }

  function toggleCard(id) {
    var card = document.getElementById(id);
    if (!card) return;
    var body = card.querySelector(".card-body");
    var toggle = card.querySelector(".ct");
    if (!body) return;
    var isOpen = body.classList.contains("open");
    body.classList.toggle("open", !isOpen);
    if (toggle) toggle.textContent = isOpen ? "▼" : "▲";
  }

  function openCard(id) {
    var card = document.getElementById(id);
    if (!card) return;
    var body = card.querySelector(".card-body");
    var toggle = card.querySelector(".ct");
    if (body && !body.classList.contains("open")) {
      body.classList.add("open");
      if (toggle) toggle.textContent = "▲";
    }
    setTimeout(function () {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function toggleNav(id) {
    var element = document.getElementById(id);
    if (!element) return;
    if (window.matchMedia && window.matchMedia("(max-width: 760px)").matches) {
      var section = element.closest(".nav-section");
      if (section) section.classList.toggle("mobile-expanded");
      return;
    }
    element.classList.toggle("open");
  }

  function setCh(index) {
    var buttons = document.querySelectorAll(".ch-btn");
    for (var i = 0; i < buttons.length; i++) buttons[i].classList.toggle("active", i === index);
    var chapters = document.querySelectorAll(".yu-ch");
    for (var j = 0; j < chapters.length; j++) chapters[j].classList.toggle("active", j === index);
  }

  function doTTS(elementId, button) {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
    var element = typeof elementId === "string" ? document.getElementById(elementId) : elementId;
    if (!element) return;
    var text = element.textContent.replace(/\s+/g, " ").trim();
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (readingButton) {
        readingButton.textContent = "▶ 朗读";
        readingButton.classList.remove("active");
      }
      if (readingButton === button) {
        readingButton = null;
        return;
      }
    }
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = 0.85;
    readingButton = button;
    button.textContent = "⏹ 停止朗读";
    button.classList.add("active");
    utterance.onend = function () {
      button.textContent = "▶ 朗读";
      button.classList.remove("active");
      readingButton = null;
    };
    window.speechSynthesis.speak(utterance);
  }

  function saveNote(key) {
    var textarea = document.getElementById("notes-" + key);
    if (!textarea) return;
    try {
      localStorage.setItem("cn-" + key, textarea.value);
    } catch (error) {}
    var hint = document.getElementById("hint-" + key);
    if (hint) {
      hint.classList.add("show");
      setTimeout(function () {
        hint.classList.remove("show");
      }, 2000);
    }
  }

  function loadNotes() {
    var keys = ["hy", "qian", "yu", "jie"];
    for (var i = 0; i < keys.length; i++) {
      var textarea = document.getElementById("notes-" + keys[i]);
      if (textarea) {
        try {
          textarea.value = localStorage.getItem("cn-" + keys[i]) || "";
        } catch (error) {}
      }
    }
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    var isWeb = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!isWeb) return;
    navigator.serviceWorker.register("./service-worker.js").catch(function () {});
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[char];
    });
  }

  function doSearch(query) {
    var container = document.getElementById("search-results");
    if (!container) return;
    if (!query) {
      container.innerHTML = "";
      return;
    }
    var results = [];
    for (var i = 0; i < searchIndex.length; i++) {
      var item = searchIndex[i];
      if (item.t.indexOf(query) >= 0 || item.n.indexOf(query) >= 0 || item.k.indexOf(query) >= 0) {
        results.push(item);
      }
      if (results.length >= 7) break;
    }
    if (!results.length) {
      container.innerHTML = '<div class="sr-item">无匹配结果</div>';
      return;
    }
    var escapedQuery = escapeHtml(query);
    var html = "";
    for (var j = 0; j < results.length; j++) {
      var result = results[j];
      var parts = result.t.split(query).map(escapeHtml);
      var highlighted = parts.join("<mark>" + escapedQuery + "</mark>");
      html += '<div class="sr-item" data-action="showSec" data-section="' + escapeHtml(result.b) + '">';
      html += '<span style="color:var(--gold);font-size:10px">' + escapeHtml(result.n) + "</span><br>" + highlighted + "</div>";
    }
    container.innerHTML = html;
  }

  function themeSearch(query) {
    var input = document.getElementById("search-input");
    if (input) {
      input.value = query;
      doSearch(query);
    }
    var tags = document.querySelectorAll(".ttag");
    for (var i = 0; i < tags.length; i++) {
      tags[i].classList.toggle("active", tags[i].textContent.trim().indexOf(query) >= 0);
    }
  }

  function parseStringArg(args) {
    var match = args.match(/'([^']*)'|"([^"]*)"/);
    return match ? match[1] || match[2] : "";
  }

  function runInlineAction(action, element) {
    var matched = false;
    var callPattern = /(showSec|openCard|toggleNav|toggleCard|themeSearch|saveNote|setCh|doTTS)\(([^)]*)\)/g;
    var call;
    while ((call = callPattern.exec(action))) {
      matched = true;
      var name = call[1];
      var args = call[2];
      if (name === "showSec") showSec(parseStringArg(args));
      if (name === "openCard") openCard(parseStringArg(args));
      if (name === "toggleNav") toggleNav(parseStringArg(args));
      if (name === "toggleCard") toggleCard(parseStringArg(args));
      if (name === "themeSearch") themeSearch(parseStringArg(args));
      if (name === "saveNote") saveNote(parseStringArg(args));
      if (name === "setCh") setCh(parseInt(args, 10));
      if (name === "doTTS") doTTS(parseStringArg(args), element);
    }
    return matched;
  }

  function handleClick(event) {
    var actionTarget = event.target.closest("[data-action], [onclick]");
    if (!actionTarget) return;

    if (actionTarget.dataset.action === "showSec") {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      showSec(actionTarget.dataset.section);
      return;
    }

    var inlineAction = actionTarget.getAttribute("onclick");
    if (inlineAction && runInlineAction(inlineAction, actionTarget)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
  }

  function handleInput(event) {
    if (event.target && event.target.id === "search-input") {
      event.stopPropagation();
      event.stopImmediatePropagation();
      doSearch(event.target.value);
    }
  }

  function init() {
    document.addEventListener("click", handleClick, true);
    document.addEventListener("input", handleInput, true);
    loadNotes();
    registerServiceWorker();
  }

  window.showSec = showSec;
  window.toggleCard = toggleCard;
  window.openCard = openCard;
  window.toggleNav = toggleNav;
  window.setCh = setCh;
  window.doTTS = doTTS;
  window.saveNote = saveNote;
  window.loadNotes = loadNotes;
  window.doSearch = doSearch;
  window.themeSearch = themeSearch;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
