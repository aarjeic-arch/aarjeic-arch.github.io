/* ملاحظات نوما — Nuoma Notes demo.
   Hand-written, zero dependencies, zero network requests.
   Notes persist to localStorage (a demo fixture — production .abj apps
   use OPFS + SQLite via @nuoma/core). */
(function () {
  "use strict";

  var KEY = "nuoma-notes";
  var LANG_KEY = "nuoma-notes-lang";

  var i18n = {
    ar: {
      placeholder: "اكتب ملاحظة جديدة…",
      add: "إضافة",
      empty: "لا ملاحظات بعد — أول ملاحظة تُحفظ محلياً على جهازك.",
      remove: "حذف",
      count: function (n) { return n + " ملاحظة"; },
      sealed: "مخزَّنة محلياً · localStorage (نسخة تجريبية)"
    },
    en: {
      placeholder: "Write a new note…",
      add: "Add",
      empty: "No notes yet — your first note is stored locally on this device.",
      remove: "Delete",
      count: function (n) { return n + (n === 1 ? " note" : " notes"); },
      sealed: "Stored locally · localStorage (demo build)"
    }
  };

  var lang = "ar";
  try { lang = localStorage.getItem(LANG_KEY) || "ar"; } catch (e) {}

  var notes = [];
  try { notes = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) {}

  var listEl = document.getElementById("notes");
  var emptyEl = document.getElementById("empty");
  var countEl = document.getElementById("count");
  var inputEl = document.getElementById("note-input");
  var addBtn = document.getElementById("add-btn");
  var toggleBtn = document.getElementById("lang-toggle");
  var sealedEl = document.querySelector(".sealed");

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch (e) {}
  }

  function t() { return i18n[lang]; }

  function applyLang() {
    var s = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    inputEl.placeholder = s.placeholder;
    addBtn.textContent = s.add;
    sealedEl.textContent = s.sealed;
    toggleBtn.textContent = lang === "ar" ? "EN" : "ع";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    render();
  }

  function render() {
    var s = t();
    listEl.innerHTML = "";
    emptyEl.style.display = notes.length ? "none" : "block";
    if (!notes.length) emptyEl.textContent = s.empty;
    countEl.textContent = notes.length ? s.count(notes.length) : "";

    notes.forEach(function (note, i) {
      var li = document.createElement("li");
      li.className = "note";

      var text = document.createElement("span");
      text.className = "note-text";
      text.textContent = note.text;

      var time = document.createElement("time");
      time.className = "note-time";
      time.textContent = new Date(note.ts).toLocaleString(
        lang === "ar" ? "ar" : "en-GB",
        { dateStyle: "short", timeStyle: "short" }
      );

      var del = document.createElement("button");
      del.type = "button";
      del.className = "note-del";
      del.textContent = s.remove;
      del.addEventListener("click", function () {
        notes.splice(i, 1);
        save();
        render();
      });

      li.appendChild(text);
      li.appendChild(time);
      li.appendChild(del);
      listEl.appendChild(li);
    });
  }

  document.getElementById("note-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var value = inputEl.value.trim();
    if (!value) return;
    notes.unshift({ text: value, ts: Date.now() });
    inputEl.value = "";
    save();
    render();
  });

  toggleBtn.addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    applyLang();
  });

  applyLang();
})();
