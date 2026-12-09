(function () {
  'use strict';

  var mobileQuery = window.matchMedia('(max-width: 767px)');

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileNav.hidden = !open;
  }
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Cas d'usage (onglets) ---------- */
  var sectors = [
    { name: 'SaaS', title: 'Éditeurs SaaS et startups',
      text: "La signature devient une fonctionnalité de votre produit : vos clients signent sans quitter l'application, à vos couleurs, avec une architecture multi-clients.",
      textMobile: "La signature devient une fonctionnalité de votre produit, à vos couleurs, avec une architecture multi-clients.",
      examples: ['Signature native dans votre produit', 'Marque blanche et multi-clients', 'API, webhooks et suivi des statuts'] },
    { name: 'Immobilier', title: 'Agences et gestionnaires immobiliers',
      text: "Mandats, baux et avenants signés à distance par propriétaires et locataires, directement depuis votre logiciel de gestion.",
      textMobile: "Mandats, baux et avenants signés à distance, depuis votre logiciel de gestion.",
      examples: ['Mandats et baux', 'Plusieurs signataires dans un ordre défini', 'Relances automatiques'] },
    { name: 'RH', title: 'Ressources humaines',
      text: "Contrats de travail, avenants et documents d'onboarding envoyés depuis votre SIRH, avec le niveau de signature adapté.",
      textMobile: "Contrats, avenants et onboarding envoyés depuis votre SIRH.",
      examples: ['Contrats et avenants', 'Onboarding des nouveaux arrivants', 'Archivage des preuves'] },
    { name: 'Assurance', title: 'Assurance et courtage',
      text: "Devis, mandats et souscriptions signés en ligne, avec un parcours fluide et une conformité maîtrisée.",
      textMobile: "Devis, mandats et souscriptions signés en ligne, sans rupture de parcours.",
      examples: ['Souscription en ligne', 'Mandats de courtage', 'Parcours client sans rupture'] },
    { name: 'Legaltech', title: 'Legaltech',
      text: "Actes et conventions signés au bon niveau eIDAS, intégrés dans vos parcours juridiques automatisés.",
      textMobile: "Actes et conventions signés au bon niveau eIDAS, dans vos parcours automatisés.",
      examples: ['Signature avancée ou qualifiée', 'Génération de documents', 'Preuves horodatées'] },
    { name: 'Agences', title: 'Agences et prestataires',
      text: "Devis, bons de commande et contrats clients signés depuis votre CRM, sans ressaisie.",
      textMobile: "Devis, bons de commande et contrats signés depuis votre CRM.",
      examples: ['Devis signés depuis le CRM', 'Automatisation no-code', 'Suivi des signatures en temps réel'] }
  ];

  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#6BD3A2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  var tabList = document.querySelector('.sector-tabs');
  var titleEl = document.getElementById('sector-title');
  var textEl = document.getElementById('sector-text');
  var examplesEl = document.getElementById('sector-examples');
  var current = 0;
  var tabs = [];

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderSector(i) {
    current = i;
    var s = sectors[i];
    tabs.forEach(function (t, j) {
      t.setAttribute('aria-selected', j === i ? 'true' : 'false');
      t.tabIndex = j === i ? 0 : -1;
    });
    titleEl.textContent = s.title;
    textEl.textContent = mobileQuery.matches ? s.textMobile : s.text;
    examplesEl.innerHTML = s.examples.map(function (ex) {
      return '<li>' + CHECK + escapeHtml(ex) + '</li>';
    }).join('');
  }

  if (tabList) {
    sectors.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sector-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'sector-panel');
      b.textContent = s.name;
      b.addEventListener('click', function () { renderSector(i); });
      tabList.appendChild(b);
      tabs.push(b);
    });
    tabList.addEventListener('keydown', function (e) {
      var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var next = (current + dir + sectors.length) % sectors.length;
      renderSector(next);
      tabs[next].focus();
    });
    renderSector(0);
    var onChange = function () { renderSector(current); };
    if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', onChange);
    else if (mobileQuery.addListener) mobileQuery.addListener(onChange);
  }

  /* ---------- Formulaire de devis (Formspree) ---------- */
  var form = document.getElementById('devis');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.action.indexOf('VOTRE_ID_FORMSPREE') !== -1) {
        status.className = 'form-status is-error';
        status.textContent = "Formulaire non configuré : remplacez VOTRE_ID_FORMSPREE dans index.html.";
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Envoi en cours…';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          form.reset();
          status.className = 'form-status is-ok';
          status.textContent = 'Merci ! Votre demande a bien été envoyée. Nous vous recontactons rapidement.';
        })
        .catch(function () {
          status.className = 'form-status is-error';
          status.textContent = "L'envoi a échoué. Écrivez-nous directement par email.";
        })
        .then(function () { btn.disabled = false; });
    });
  }

  /* ---------- Année du copyright ---------- */
  var year = document.querySelector('.js-year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
