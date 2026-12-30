/**
 * LOGIKA INTERAKTIF PORTAL EKSKUL ROBOTIKA SMP NEGERI 1 MANONJAYA
 * -------------------------------------------------------------------
 * JavaScript murni tanpa framework & tanpa backend.
 * Semua progres, rotasi peran, nama anggota, tema, dan status banner
 * disimpan otomatis di localStorage browser.
 */

(function () {
  'use strict';

  var DATA = window.PORTAL_DATA;
  if (!DATA) {
    console.error('data.js tidak termuat. Pastikan file data.js tersedia di folder yang sama.');
    return;
  }

  var STORAGE_KEYS = {
    theme: 'robotika_manonjaya_theme',
    announcementDismissed: 'robotika_manonjaya_banner_closed_' + DATA.pengumuman.id,
    progress: 'robotika_manonjaya_progress_v1',
    roleShift: 'robotika_manonjaya_role_shift_v1',
    customGroups: 'robotika_manonjaya_groups_v1',
  };

  var state = {
    filter: 'semua',
    search: '',
    roleShift: loadNumber(STORAGE_KEYS.roleShift, 0),
    progress: loadJSON(STORAGE_KEYS.progress, {}),
    groups: loadGroups(),
    activePodcast: null,
    editingGroupId: null,
  };

  var toastTimer = null;

  /* ------------------------------------------------------------------
   * HELPER UMUM & KEAMANAN DOM
   * ------------------------------------------------------------------ */
  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      showToast('Penyimpanan browser penuh atau tidak tersedia.');
    }
  }

  function loadNumber(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      var n = parseInt(raw, 10);
      return isNaN(n) || n < 0 ? fallback : n;
    } catch (e) {
      return fallback;
    }
  }

  function loadGroups() {
    var saved = loadJSON(STORAGE_KEYS.customGroups, null);
    if (Array.isArray(saved) && saved.length === DATA.kelompok.length) {
      return DATA.kelompok.map(function (base, idx) {
        var custom = saved[idx];
        if (custom && Array.isArray(custom.anggota) && custom.anggota.length === 5) {
          return {
            id: base.id,
            nama: base.nama,
            julukan: base.julukan,
            kit: base.kit,
            anggota: custom.anggota.map(function (n, i) {
              var trimmed = String(n || '').trim();
              return trimmed || base.anggota[i];
            }),
          };
        }
        return cloneGroup(base);
      });
    }
    return DATA.kelompok.map(cloneGroup);
  }

  function cloneGroup(g) {
    return {
      id: g.id,
      nama: g.nama,
      julukan: g.julukan,
      kit: g.kit,
      anggota: g.anggota.slice(),
    };
  }

  function getGroupById(id) {
    for (var i = 0; i < state.groups.length; i++) {
      if (state.groups[i].id === id) return state.groups[i];
    }
    return null;
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2800);
  }

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = true;
    var anyOpen = document.querySelector('.modal-backdrop:not([hidden])');
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  function closeAllModals() {
    var modals = document.querySelectorAll('.modal-backdrop:not([hidden])');
    for (var i = 0; i < modals.length; i++) {
      modals[i].hidden = true;
    }
    document.body.style.overflow = '';
  }

  function triggerDownload(filename, content, mimeType) {
    var blob = new Blob([content], {type: mimeType});
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error('copy_failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  /* ------------------------------------------------------------------
   * TEMA TERANG / GELAP
   * ------------------------------------------------------------------ */
  function syncThemeUI() {
    var isDark = document.documentElement.classList.contains('dark');
    var btn = document.getElementById('btn-theme-toggle');
    var label = document.getElementById('theme-label');
    if (btn) {
      btn.setAttribute(
        'aria-label',
        isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      );
    }
    if (label) {
      label.textContent = isDark ? 'Terang' : 'Gelap';
    }
  }

  function toggleTheme() {
    var isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
    } catch (e) {}
    syncThemeUI();
  }

  /* ------------------------------------------------------------------
   * NAVIGASI SELULER & SCROLL SPY
   * ------------------------------------------------------------------ */
  function setupNavigation() {
    var menuBtn = document.getElementById('btn-mobile-menu');
    var mobileNav = document.getElementById('mobile-nav');

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () {
        var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menuBtn.setAttribute('aria-expanded', String(!expanded));
        mobileNav.hidden = expanded;
      });

      var mobileLinks = mobileNav.querySelectorAll('a');
      for (var i = 0; i < mobileLinks.length; i++) {
        mobileLinks[i].addEventListener('click', function () {
          menuBtn.setAttribute('aria-expanded', 'false');
          mobileNav.hidden = true;
        });
      }
    }

    // Tandai tautan navigasi aktif saat menggulir
    var sections = ['beranda', 'daftar-lkpd', 'kelompok', 'silabus'];
    var navLinks = document.querySelectorAll('.nav-links .nav-link');
    if ('IntersectionObserver' in window && navLinks.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var id = entry.target.id;
            navLinks.forEach(function (link) {
              var active = link.getAttribute('href') === '#' + id;
              link.classList.toggle('is-active', active);
            });
          });
        },
        {rootMargin: '-35% 0px -55% 0px', threshold: 0.01}
      );

      sections.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------
   * BANNER PENGUMUMAN
   * ------------------------------------------------------------------ */
  function setupAnnouncement() {
    var banner = document.getElementById('announcement-banner');
    var titleEl = document.getElementById('announcement-title');
    var textEl = document.getElementById('announcement-text');
    var closeBtn = document.getElementById('btn-close-announcement');

    if (!banner) return;
    if (titleEl) titleEl.textContent = DATA.pengumuman.judul;
    if (textEl) textEl.textContent = DATA.pengumuman.isi;

    try {
      if (localStorage.getItem(STORAGE_KEYS.announcementDismissed) === '1') {
        banner.hidden = true;
      }
    } catch (e) {}

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        banner.hidden = true;
        try {
          localStorage.setItem(STORAGE_KEYS.announcementDismissed, '1');
        } catch (e) {}
      });
    }
  }

  /* ------------------------------------------------------------------
   * RENDER STATISTIK, TIMELINE, DAN GALERI
   * ------------------------------------------------------------------ */
  function renderStats() {
    var container = document.getElementById('stats-grid');
    if (!container) return;

    container.innerHTML = DATA.statistik
      .map(function (item) {
        return (
          '<article class="stat-card">' +
          '<div class="stat-value-row">' +
          '<span class="stat-number">' + escapeHTML(item.angka) + '</span>' +
          '<span class="stat-unit">' + escapeHTML(item.satuan) + '</span>' +
          '</div>' +
          '<p class="stat-label">' + escapeHTML(item.judul) + '</p>' +
          '<p class="stat-desc">' + escapeHTML(item.keterangan) + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderTimeline() {
    var track = document.getElementById('timeline-track');
    var grid = document.getElementById('timeline-grid');
    if (!track || !grid) return;

    var colorMap = {
      sky: 'var(--accent)',
      teal: 'var(--success)',
      indigo: 'var(--indigo)',
      amber: 'var(--amber)',
    };

    track.innerHTML = DATA.timelineSesi
      .map(function (seg) {
        return (
          '<div class="timeline-seg seg-' + escapeHTML(seg.warna) + '" ' +
          'style="width:' + escapeHTML(seg.persen) + '%" ' +
          'title="' + escapeHTML(seg.judul + ': ' + seg.durasi + ' menit') + '"></div>'
        );
      })
      .join('');

    grid.innerHTML = DATA.timelineSesi
      .map(function (seg) {
        var swatch = colorMap[seg.warna] || 'var(--accent)';
        return (
          '<article class="timeline-card">' +
          '<div class="timeline-meta">' +
          '<span><span class="timeline-swatch" style="background:' + swatch + '"></span>Tahap ' +
          escapeHTML(seg.tahap) +
          '</span>' +
          '<span class="timeline-duration">' + escapeHTML(seg.durasi) + ' menit</span>' +
          '</div>' +
          '<h3>' + escapeHTML(seg.judul) + '</h3>' +
          '<p>' + escapeHTML(seg.ringkasan) + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;

    grid.innerHTML = DATA.galeri
      .map(function (item, idx) {
        return (
          '<button type="button" class="gallery-card" data-gallery-idx="' + idx + '" aria-label="Perbesar foto: ' + escapeHTML(item.judul) + '">' +
          '<div class="gallery-thumb-wrap">' +
          '<img class="gallery-img" src="' + escapeHTML(item.gambar) + '" alt="' + escapeHTML(item.judul) + '" referrerpolicy="no-referrer" loading="lazy" />' +
          '</div>' +
          '<div class="gallery-body">' +
          '<span class="gallery-meta">' + escapeHTML(item.kategori) + '</span>' +
          '<span class="gallery-title">' + escapeHTML(item.judul) + '</span>' +
          '</div>' +
          '</button>'
        );
      })
      .join('');

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-gallery-idx]');
      if (!card) return;
      var idx = parseInt(card.getAttribute('data-gallery-idx'), 10);
      var item = DATA.galeri[idx];
      if (!item) return;

      document.getElementById('gallery-modal-category').textContent = item.kategori;
      document.getElementById('gallery-modal-title').textContent = item.judul;
      var img = document.getElementById('gallery-modal-img');
      img.src = item.gambar;
      img.alt = item.judul;
      document.getElementById('gallery-modal-caption').textContent = item.keterangan;
      openModal('modal-gallery');
    });
  }

  /* ------------------------------------------------------------------
   * DAFTAR 12 LKPD + PENCARIAN + FILTER + PODCAST MODAL
   * ------------------------------------------------------------------ */
  function getFilteredPertemuan() {
    var query = state.search.trim().toLowerCase();
    return DATA.pertemuan.filter(function (p) {
      if (state.filter === 'tersedia' && !p.tersedia) return false;
      if (
        (state.filter === 'Dasar' ||
          state.filter === 'Sensor' ||
          state.filter === 'Proyek') &&
        p.level !== state.filter
      ) {
        return false;
      }

      if (!query) return true;
      var haystack = [
        p.kode,
        'pertemuan ' + p.id,
        p.judul,
        p.level,
        p.ringkasan,
        p.fokusKode,
        p.komponen,
        p.tujuan,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function renderLKPD() {
    var grid = document.getElementById('lkpd-grid');
    var meta = document.getElementById('lkpd-results-meta');
    var empty = document.getElementById('lkpd-empty');
    if (!grid || !meta || !empty) return;

    var list = getFilteredPertemuan();
    meta.textContent =
      'Menampilkan ' + list.length + ' dari ' + DATA.pertemuan.length + ' pertemuan';

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map(function (p) {
        var statusHTML = p.tersedia
          ? '<span class="lkpd-status-open">Tersedia</span>'
          : '<span class="lkpd-status-locked">Terkunci</span>';

        var primaryAction = p.tersedia
          ? '<a href="' + escapeHTML(p.url) + '" class="btn btn-primary btn-sm">' +
            '<span>Buka LKPD</span>' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>' +
            '</a>'
          : '<button type="button" class="btn btn-locked btn-sm" data-locked-id="' + p.id + '">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
            '<span>Belum Aktif</span>' +
            '</button>';

        return (
          '<article class="lkpd-card ' + (p.tersedia ? 'is-available' : 'is-locked') + '">' +
          '<div class="lkpd-meta-line">' +
          '<span class="lkpd-code">' + escapeHTML(p.kode) + '</span>' +
          '<span aria-hidden="true">·</span>' +
          '<span>' + escapeHTML(p.level) + '</span>' +
          '<span aria-hidden="true">·</span>' +
          statusHTML +
          '</div>' +
          '<h3 class="lkpd-title">' + escapeHTML(p.id + '. ' + p.judul) + '</h3>' +
          '<p class="lkpd-desc">' + escapeHTML(p.ringkasan) + '</p>' +
          '<div class="lkpd-detail">' +
          '<strong>Fokus:</strong> ' + escapeHTML(p.fokusKode) + '<br />' +
          '<strong>Alat:</strong> ' + escapeHTML(p.komponen) +
          '</div>' +
          '<div class="lkpd-actions">' +
          primaryAction +
          '<button type="button" class="btn btn-secondary btn-sm" data-podcast-id="' + p.id + '">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>' +
          '<span>Podcast 30 dtk</span>' +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function setupLKPDControls() {
    var searchInput = document.getElementById('lkpd-search');
    var clearBtn = document.getElementById('btn-clear-search');
    var filterBtns = document.querySelectorAll('.filter-btn');
    var resetBtn = document.getElementById('btn-reset-filter');
    var grid = document.getElementById('lkpd-grid');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        if (clearBtn) clearBtn.hidden = state.search.length === 0;
        renderLKPD();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        state.search = '';
        clearBtn.hidden = true;
        searchInput.focus();
        renderLKPD();
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        state.filter = filter;
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderLKPD();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.filter = 'semua';
        state.search = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.hidden = true;
        filterBtns.forEach(function (b) {
          var active = b.getAttribute('data-filter') === 'semua';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderLKPD();
      });
    }

    if (grid) {
      grid.addEventListener('click', function (e) {
        var lockedBtn = e.target.closest('[data-locked-id]');
        if (lockedBtn) {
          var id = parseInt(lockedBtn.getAttribute('data-locked-id'), 10);
          var p = findPertemuan(id);
          if (p) {
            showToast('LKPD Pertemuan ' + p.id + ' (' + p.judul + ') disiapkan pada tahap berikutnya.');
          }
          return;
        }

        var podBtn = e.target.closest('[data-podcast-id]');
        if (podBtn) {
          var podId = parseInt(podBtn.getAttribute('data-podcast-id'), 10);
          openPodcastModal(podId);
        }
      });
    }

    var copyBtn = document.getElementById('btn-copy-podcast');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!state.activePodcast) return;
        var textToCopy =
          state.activePodcast.kode +
          ' - ' +
          state.activePodcast.judul +
          '\nJudul Podcast: ' +
          state.activePodcast.podcast.judul +
          ' (' +
          state.activePodcast.podcast.durasi +
          ')\n\n' +
          state.activePodcast.podcast.naskah;

        var label = document.getElementById('copy-podcast-label');
        copyText(textToCopy)
          .then(function () {
            if (label) label.textContent = 'Naskah Tersalin!';
            showToast('Naskah podcast 30 detik berhasil disalin.');
            setTimeout(function () {
              if (label) label.textContent = 'Salin Naskah';
            }, 2200);
          })
          .catch(function () {
            showToast('Tidak dapat menyalin otomatis. Pilih teks naskah lalu salin manual.');
          });
      });
    }
  }

  function findPertemuan(id) {
    for (var i = 0; i < DATA.pertemuan.length; i++) {
      if (DATA.pertemuan[i].id === id) return DATA.pertemuan[i];
    }
    return null;
  }

  function openPodcastModal(id) {
    var p = findPertemuan(id);
    if (!p) return;
    state.activePodcast = p;
    document.getElementById('podcast-modal-meta').textContent =
      'Pertemuan ' + p.id + ' (' + p.level + ') · Naskah Podcast ' + p.podcast.durasi;
    document.getElementById('podcast-modal-title').textContent = p.podcast.judul;
    document.getElementById('podcast-modal-speaker').textContent =
      'Pembicara: ' + p.podcast.pembicara + ' · Estimasi baca ±' + p.podcast.durasi;
    document.getElementById('podcast-modal-script').textContent = p.podcast.naskah;
    document.getElementById('copy-podcast-label').textContent = 'Salin Naskah';
    openModal('modal-podcast');
  }

  /* ------------------------------------------------------------------
   * 5 KELOMPOK & ROTASI PERAN
   * ------------------------------------------------------------------ */
  function renderRoleLegend() {
    var el = document.getElementById('role-legend');
    if (!el) return;
    el.innerHTML = DATA.peranList
      .map(function (r) {
        return (
          '<span class="role-legend-item" title="' + escapeHTML(r.tugas) + '">' +
          '<strong>' + escapeHTML(r.singkat) + '</strong>' + escapeHTML(r.nama) +
          '</span>'
        );
      })
      .join('');
  }

  function getRoleForIndex(memberIndex) {
    var len = DATA.peranList.length;
    var roleIdx = (memberIndex + state.roleShift) % len;
    return DATA.peranList[roleIdx];
  }

  function renderGroups() {
    var grid = document.getElementById('groups-grid');
    var readout = document.getElementById('role-shift-readout');
    if (!grid) return;

    if (readout) {
      readout.textContent = 'Rotasi ke-' + ((state.roleShift % 5) + 1);
    }

    grid.innerHTML = state.groups
      .map(function (g) {
        var rows = g.anggota
          .map(function (nama, idx) {
            var role = getRoleForIndex(idx);
            return (
              '<li class="member-row">' +
              '<span class="member-name">' + escapeHTML(nama) + '</span>' +
              '<span class="member-role" title="' + escapeHTML(role.tugas) + '">' +
              escapeHTML(role.nama) +
              '</span>' +
              '</li>'
            );
          })
          .join('');

        return (
          '<article class="group-card">' +
          '<div class="group-card-head">' +
          '<div>' +
          '<h3 class="group-title">' + escapeHTML(g.nama) + '</h3>' +
          '<p class="group-meta">' + escapeHTML(g.julukan) + ' · ' + escapeHTML(g.kit) + '</p>' +
          '</div>' +
          '<button type="button" class="btn-link-inline" data-edit-group="' + g.id + '">Ubah Nama</button>' +
          '</div>' +
          '<ul class="member-list">' + rows + '</ul>' +
          '</article>'
        );
      })
      .join('');
  }

  function setupGroupsControls() {
    var rotateBtn = document.getElementById('btn-rotate-roles');
    var resetBtn = document.getElementById('btn-reset-roles');
    var grid = document.getElementById('groups-grid');
    var form = document.getElementById('form-edit-group');

    if (rotateBtn) {
      rotateBtn.addEventListener('click', function () {
        state.roleShift = (state.roleShift + 1) % DATA.peranList.length;
        try {
          localStorage.setItem(STORAGE_KEYS.roleShift, String(state.roleShift));
        } catch (e) {}
        renderGroups();
        showToast('Peran berhasil diputar ke Rotasi ke-' + (state.roleShift + 1) + '.');
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.roleShift = 0;
        try {
          localStorage.setItem(STORAGE_KEYS.roleShift, '0');
        } catch (e) {}
        renderGroups();
        showToast('Peran dikembalikan ke susunan awal (Rotasi ke-1).');
      });
    }

    if (grid) {
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-edit-group]');
        if (!btn) return;
        var id = parseInt(btn.getAttribute('data-edit-group'), 10);
        openEditGroupModal(id);
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var group = getGroupById(state.editingGroupId);
        if (!group) return;
        var inputs = form.querySelectorAll('input[data-member-idx]');
        inputs.forEach(function (inp) {
          var idx = parseInt(inp.getAttribute('data-member-idx'), 10);
          var val = inp.value.trim();
          if (val) {
            group.anggota[idx] = val;
          }
        });
        saveJSON(STORAGE_KEYS.customGroups, state.groups);
        renderGroups();
        closeModal('modal-edit-group');
        showToast('Nama anggota ' + group.nama + ' berhasil disimpan.');
      });
    }
  }

  function openEditGroupModal(groupId) {
    var group = getGroupById(groupId);
    if (!group) return;
    state.editingGroupId = groupId;
    document.getElementById('edit-group-meta').textContent =
      group.julukan + ' · ' + group.kit;
    document.getElementById('edit-group-title').textContent =
      'Ubah Nama Anggota ' + group.nama;

    var fields = document.getElementById('edit-group-fields');
    fields.innerHTML = group.anggota
      .map(function (nama, idx) {
        var role = getRoleForIndex(idx);
        return (
          '<div class="form-group">' +
          '<label class="form-label" for="member-input-' + idx + '">Anggota ' + (idx + 1) + ' (' + escapeHTML(role.nama) + ' saat ini)</label>' +
          '<input class="form-input" id="member-input-' + idx + '" data-member-idx="' + idx + '" type="text" maxlength="40" required value="' + escapeHTML(nama) + '" />' +
          '</div>'
        );
      })
      .join('');

    openModal('modal-edit-group');
  }

  /* ------------------------------------------------------------------
   * TRACKER PROGRES 12 PERTEMUAN × 5 KELOMPOK + PIAGAM OTOMATIS
   * ------------------------------------------------------------------ */
  function getProgressKey(groupId, pertemuanId) {
    return 'g' + groupId + '_p' + pertemuanId;
  }

  function countGroupDone(groupId) {
    var done = 0;
    for (var i = 0; i < DATA.pertemuan.length; i++) {
      if (state.progress[getProgressKey(groupId, DATA.pertemuan[i].id)]) {
        done++;
      }
    }
    return done;
  }

  function renderTracker() {
    var thead = document.getElementById('tracker-thead');
    var tbody = document.getElementById('tracker-tbody');
    if (!thead || !tbody) return;

    var totalPertemuan = DATA.pertemuan.length;
    var totalCells = state.groups.length * totalPertemuan;
    var totalDone = 0;

    thead.innerHTML =
      '<tr>' +
      '<th class="col-group" scope="col">Kelompok</th>' +
      DATA.pertemuan
        .map(function (p) {
          return (
            '<th scope="col" title="Pertemuan ' + p.id + ': ' + escapeHTML(p.judul) + '">' +
            escapeHTML(p.kode) +
            '</th>'
          );
        })
        .join('') +
      '<th scope="col">Capaian</th>' +
      '</tr>';

    tbody.innerHTML = state.groups
      .map(function (g) {
        var groupDone = countGroupDone(g.id);
        totalDone += groupDone;
        var pct = Math.round((groupDone / totalPertemuan) * 100);
        var isComplete = groupDone === totalPertemuan;

        var checks = DATA.pertemuan
          .map(function (p) {
            var key = getProgressKey(g.id, p.id);
            var checked = !!state.progress[key];
            return (
              '<td>' +
              '<label class="tracker-check-label" title="' + escapeHTML(g.nama + ' - ' + p.judul) + '">' +
              '<input type="checkbox" class="tracker-checkbox" ' +
              'data-group-id="' + g.id + '" data-pertemuan-id="' + p.id + '" ' +
              (checked ? 'checked ' : '') +
              'aria-label="' + escapeHTML(g.nama + ' menyelesaikan Pertemuan ' + p.id + ': ' + p.judul) + '" />' +
              '</label>' +
              '</td>'
            );
          })
          .join('');

        var certBtn = isComplete
          ? '<button type="button" class="cert-action-btn" data-cert-group="' + g.id + '">Cetak Piagam Otomatis</button>'
          : '';

        return (
          '<tr>' +
          '<td class="col-group">' +
          '<span class="tracker-group-name">' + escapeHTML(g.nama) + '</span>' +
          '<span class="tracker-group-kit">' + escapeHTML(g.kit) + '</span>' +
          '</td>' +
          checks +
          '<td class="col-progress">' +
          '<div class="row-progress-meta">' +
          '<strong>' + groupDone + '/' + totalPertemuan + ' selesai</strong>' +
          '<span>' + pct + '%</span>' +
          '</div>' +
          '<div class="progress-bar" role="progressbar" aria-label="Progres ' + escapeHTML(g.nama) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
          '<div class="progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
          certBtn +
          '</td>' +
          '</tr>'
        );
      })
      .join('');

    var overallPct = Math.round((totalDone / totalCells) * 100);
    var overallText = document.getElementById('overall-progress-text');
    var overallBar = document.getElementById('overall-progress-bar');
    var overallFill = document.getElementById('overall-progress-fill');

    if (overallText) {
      overallText.textContent =
        totalDone + ' dari ' + totalCells + ' sesi kelompok selesai (' + overallPct + '%)';
    }
    if (overallBar) overallBar.setAttribute('aria-valuenow', String(overallPct));
    if (overallFill) overallFill.style.width = overallPct + '%';
  }

  function setupTrackerControls() {
    var tbody = document.getElementById('tracker-tbody');
    var openResetBtn = document.getElementById('btn-open-reset-tracker');
    var confirmResetBtn = document.getElementById('btn-confirm-reset-tracker');
    var printCertBtn = document.getElementById('btn-print-certificate');

    if (tbody) {
      tbody.addEventListener('change', function (e) {
        var box = e.target.closest('.tracker-checkbox');
        if (!box) return;
        var gId = parseInt(box.getAttribute('data-group-id'), 10);
        var pId = parseInt(box.getAttribute('data-pertemuan-id'), 10);
        var key = getProgressKey(gId, pId);
        if (box.checked) {
          state.progress[key] = true;
        } else {
          delete state.progress[key];
        }
        saveJSON(STORAGE_KEYS.progress, state.progress);
        renderTracker();

        if (box.checked && countGroupDone(gId) === DATA.pertemuan.length) {
          showToast('Selamat! Kelompok ' + gId + ' tuntas 12/12 pertemuan dan siap cetak piagam.');
        }
      });

      tbody.addEventListener('click', function (e) {
        var certBtn = e.target.closest('[data-cert-group]');
        if (!certBtn) return;
        var gId = parseInt(certBtn.getAttribute('data-cert-group'), 10);
        openCertificateModal(gId);
      });
    }

    if (openResetBtn) {
      openResetBtn.addEventListener('click', function () {
        openModal('modal-reset-confirm');
      });
    }

    if (confirmResetBtn) {
      confirmResetBtn.addEventListener('click', function () {
        state.progress = {};
        saveJSON(STORAGE_KEYS.progress, state.progress);
        renderTracker();
        closeModal('modal-reset-confirm');
        showToast('Seluruh progres tracker telah direset.');
      });
    }

    if (printCertBtn) {
      printCertBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  function openCertificateModal(groupId) {
    var g = getGroupById(groupId);
    if (!g) return;
    var ks = DATA.sekolah.pejabat.kepalaSekolah;
    var pb = DATA.sekolah.pejabat.pembina;

    var container = document.getElementById('certificate-preview-content');
    container.innerHTML =
      '<p class="cert-school">' + escapeHTML(DATA.sekolah.nama.toUpperCase()) + ' · ' + escapeHTML(DATA.sekolah.ekskul.toUpperCase()) + '</p>' +
      '<h2 class="cert-title">Piagam Penghargaan</h2>' +
      '<p class="cert-subtitle">Diberikan dengan bangga atas ketuntasan 12 pertemuan (1 semester) program Scratch ke Python &amp; Arduino Uno kepada:</p>' +
      '<p class="cert-group-name">' + escapeHTML(g.nama + ' — ' + g.julukan) + '</p>' +
      '<p class="cert-subtitle">' + escapeHTML(g.kit) + ' · Level Dasar, Sensor, dan Proyek</p>' +
      '<p class="cert-members"><strong>Anggota Kelompok:</strong><br />' +
      g.anggota.map(escapeHTML).join(' · ') +
      '</p>' +
      '<div class="cert-sigs">' +
      '<div>' +
      '<p>' + escapeHTML(ks.label) + '<br /><strong>' + escapeHTML(ks.jabatan) + '</strong></p>' +
      '<div class="space"></div>' +
      '<p><strong>' + escapeHTML(ks.nama) + '</strong><br />' + escapeHTML(ks.nip) + '</p>' +
      '</div>' +
      '<div>' +
      '<p>' + escapeHTML(pb.label) + '<br /><strong>' + escapeHTML(pb.jabatan) + '</strong></p>' +
      '<div class="space"></div>' +
      '<p><strong>' + escapeHTML(pb.nama) + '</strong><br />' + escapeHTML(pb.nip) + '</p>' +
      '</div>' +
      '</div>';

    document.getElementById('cert-modal-title').textContent = 'Piagam ' + g.nama;
    openModal('modal-certificate');
  }

  /* ------------------------------------------------------------------
   * UNDUH SILABUS: HTML A4 LANDSCAPE, CSV EXCEL, PRATINJAU CETAK
   * ------------------------------------------------------------------ */
  function buildSyllabusInnerHTML() {
    var ks = DATA.sekolah.pejabat.kepalaSekolah;
    var pb = DATA.sekolah.pejabat.pembina;

    var rows = DATA.pertemuan
      .map(function (p) {
        return (
          '<tr>' +
          '<td><strong>' + escapeHTML(p.kode) + '</strong></td>' +
          '<td>' + escapeHTML(p.level) + '</td>' +
          '<td><strong>' + escapeHTML(p.judul) + '</strong><br /><small>' + escapeHTML(p.fokusKode) + '</small></td>' +
          '<td>' + escapeHTML(p.tujuan) + '</td>' +
          '<td>' + escapeHTML(p.komponen) + '</td>' +
          '<td>' + escapeHTML(p.durasi) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    return (
      '<div class="print-sheet-head">' +
      '<h4>SILABUS EKSTRAKURIKULER ROBOTIKA — ' + escapeHTML(DATA.sekolah.nama.toUpperCase()) + '</h4>' +
      '<p>Program Scratch ke Python &amp; Arduino Uno · ' + escapeHTML(DATA.sekolah.tahunAjaran) + ' · 25 Siswa (5 Kelompok × 5 Kit)</p>' +
      '</div>' +
      '<table class="print-table">' +
      '<thead>' +
      '<tr>' +
      '<th style="width:6%">Kode</th>' +
      '<th style="width:8%">Level</th>' +
      '<th style="width:22%">Materi Pertemuan</th>' +
      '<th style="width:30%">Tujuan Pembelajaran</th>' +
      '<th style="width:25%">Komponen &amp; Media</th>' +
      '<th style="width:9%">Durasi</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody>' + rows + '</tbody>' +
      '</table>' +
      '<p style="margin:0 0 10px;color:#334155;font-size:11px;"><strong>Struktur Sesi 90 Menit:</strong> ' +
      DATA.timelineSesi
        .map(function (s) {
          return escapeHTML(s.judul + ' (' + s.durasi + ' mnt)');
        })
        .join(' · ') +
      ' &nbsp;|&nbsp; <strong>Peran Kelompok:</strong> ' +
      DATA.peranList
        .map(function (r) {
          return escapeHTML(r.nama);
        })
        .join(', ') +
      ' (dirotasi setiap pertemuan).</p>' +
      '<div class="print-signatures">' +
      '<div class="print-sig-box">' +
      '<p>' + escapeHTML(ks.label) + '<br /><strong>' + escapeHTML(ks.jabatan) + '</strong></p>' +
      '<div class="space"></div>' +
      '<p><strong>' + escapeHTML(ks.nama) + '</strong><br />' + escapeHTML(ks.nip) + '</p>' +
      '</div>' +
      '<div class="print-sig-box" style="text-align:left;justify-self:end;">' +
      '<p>' + escapeHTML(pb.label) + '<br /><strong>' + escapeHTML(pb.jabatan) + '</strong></p>' +
      '<div class="space"></div>' +
      '<p><strong>' + escapeHTML(pb.nama) + '</strong><br />' + escapeHTML(pb.nip) + '</p>' +
      '</div>' +
      '</div>'
    );
  }

  function buildStandaloneSyllabusHTML() {
    return (
      '<!doctype html>' +
      '<html lang="id"><head><meta charset="UTF-8" />' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0" />' +
      '<title>Silabus Robotika - SMP Negeri 1 Manonjaya</title>' +
      '<style>' +
      '@page{size:A4 landscape;margin:12mm;}' +
      'body{font-family:Arial,Helvetica,sans-serif;color:#0f172a;margin:18px;font-size:11px;line-height:1.4;}' +
      '.print-sheet-head{text-align:center;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:12px;}' +
      '.print-sheet-head h4{margin:0 0 4px;font-size:15px;}' +
      '.print-sheet-head p{margin:0;color:#334155;}' +
      '.print-table{width:100%;border-collapse:collapse;margin-bottom:12px;}' +
      '.print-table th,.print-table td{border:1px solid #64748b;padding:5px 7px;vertical-align:top;text-align:left;}' +
      '.print-table th{background:#e2e8f0;}' +
      '.print-signatures{display:flex;justify-content:space-between;margin-top:20px;padding:0 24px;}' +
      '.print-sig-box .space{height:52px;}' +
      '.print-actions{text-align:right;margin-bottom:12px;}' +
      '.print-actions button{padding:8px 14px;background:#0284c7;color:#fff;border:0;border-radius:6px;cursor:pointer;font-weight:bold;}' +
      '@media print{.print-actions{display:none;}body{margin:0;}}' +
      '</style></head><body>' +
      '<div class="print-actions"><button onclick="window.print()">Cetak / Simpan PDF (A4 Landscape)</button></div>' +
      buildSyllabusInnerHTML() +
      '</body></html>'
    );
  }

  function buildSyllabusCSV() {
    function csvCell(val) {
      var s = String(val == null ? '' : val).replace(/"/g, '""');
      return '"' + s + '"';
    }

    var lines = [
      [
        'Pertemuan',
        'Kode',
        'Level',
        'Status',
        'Judul Materi',
        'Fokus Kode',
        'Durasi',
        'Ringkasan',
        'Tujuan Pembelajaran',
        'Komponen & Media',
      ]
        .map(csvCell)
        .join(','),
    ];

    DATA.pertemuan.forEach(function (p) {
      lines.push(
        [
          p.id,
          p.kode,
          p.level,
          p.tersedia ? 'Tersedia' : 'Terkunci',
          p.judul,
          p.fokusKode,
          p.durasi,
          p.ringkasan,
          p.tujuan,
          p.komponen,
        ]
          .map(csvCell)
          .join(',')
      );
    });

    // UTF-8 BOM agar Excel langsung membaca karakter Indonesia dengan tepat
    return '\uFEFF' + lines.join('\r\n');
  }

  function setupSyllabusControls() {
    var htmlBtn = document.getElementById('btn-download-html');
    var csvBtn = document.getElementById('btn-download-csv');
    var previewBtn = document.getElementById('btn-preview-syllabus');
    var printBtn = document.getElementById('btn-print-syllabus');

    if (htmlBtn) {
      htmlBtn.addEventListener('click', function () {
        triggerDownload(
          'Silabus-Robotika-SMPN1-Manonjaya.html',
          buildStandaloneSyllabusHTML(),
          'text/html;charset=utf-8'
        );
        showToast('File HTML silabus siap cetak (A4 Landscape) diunduh.');
      });
    }

    if (csvBtn) {
      csvBtn.addEventListener('click', function () {
        triggerDownload(
          'Silabus-Robotika-SMPN1-Manonjaya.csv',
          buildSyllabusCSV(),
          'text/csv;charset=utf-8'
        );
        showToast('File CSV silabus untuk Excel berhasil diunduh.');
      });
    }

    if (previewBtn) {
      previewBtn.addEventListener('click', function () {
        document.getElementById('syllabus-preview-content').innerHTML =
          buildSyllabusInnerHTML();
        openModal('modal-syllabus-preview');
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }
  }

  /* ------------------------------------------------------------------
   * PENUTUPAN MODAL (Tombol X, klik luar, tombol Escape)
   * ------------------------------------------------------------------ */
  function setupModals() {
    document.addEventListener('click', function (e) {
      var closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger) {
        closeModal(closeTrigger.getAttribute('data-close-modal'));
        return;
      }
      if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  /* ------------------------------------------------------------------
   * INISIALISASI UTAMA
   * ------------------------------------------------------------------ */
  function init() {
    syncThemeUI();
    var themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    setupNavigation();
    setupAnnouncement();
    renderStats();
    renderTimeline();
    renderGallery();
    renderLKPD();
    setupLKPDControls();
    renderRoleLegend();
    renderGroups();
    setupGroupsControls();
    renderTracker();
    setupTrackerControls();
    setupSyllabusControls();
    setupModals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
