(function () {
  'use strict';

  // Light / dark theme. The starting theme is set in <head> to avoid a flash.
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');

  function labelThemeButton() {
    themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  }

  labelThemeButton();
  themeBtn.hidden = false;
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('ml-portfolio-theme', root.dataset.theme); } catch (e) { /* storage blocked */ }
    labelThemeButton();
  });

  // Project filters
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.card');

  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      var selected = button.dataset.filter;
      filters.forEach(function (item) { item.setAttribute('aria-pressed', String(item === button)); });
      cards.forEach(function (card) {
        card.hidden = !(selected === 'all' || card.dataset.type === selected || card.dataset.status === selected);
      });
    });
  });

  // Distill screenshot tabs: click, or use the arrow keys
  var tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab) {
    tabs.forEach(function (item) {
      var active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (event) {
      var step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      var next = tabs[(index + step + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });
}());
