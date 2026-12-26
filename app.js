/* ==========================================================================
   YOUTH IGNITE 2026 — MOMENTUM IN MOTION: UNSTOPPABLE
   Delegate Schedule Data & Interactive Controller
   (Curated strictly for on-site event delegates)
   ========================================================================== */

'use strict';

const SCHEDULE_DATA = [
  {
    id: 'day1',
    kicker: 'DAY 01 · MONDAY',
    heading: 'December 28, 2026',
    focus: 'Theme Focus: Unstoppable God & Unstoppable Love',
    dateISO: '2026-12-28',
    items: [
      {
        id: 'd1-prep',
        time: '7:00 – 8:00 AM',
        start: '07:00',
        end: '08:00',
        category: 'prayer',
        categoryLabel: 'Prayer & Prep',
        title: 'Preparation & Prayer Time',
        subtitle: 'Pre-camp consecration and alignment before delegate arrival.',
        audience: 'Organizers, Worship Team, POWER Team & Small Group Leaders',
        speakers: ['Pastor Joanne', 'Isaiah', 'Joem'],
        speakerLabel: 'Led by',
      },
      {
        id: 'd1-reg',
        time: '8:00 – 9:30 AM',
        start: '08:00',
        end: '09:30',
        category: 'logistics',
        categoryLabel: 'Check-In',
        title: 'Delegate Registration',
        subtitle: 'Claim your official camp ID, room assignment, and welcome essentials.',
        speakers: ['Pastor Mary Grace', 'Pastor Jayze', 'Pastor Queenie'],
        speakerLabel: 'Assisted by',
      },
      {
        id: 'd1-open',
        time: '10:00 AM – 12:30 PM',
        start: '10:00',
        end: '12:30',
        category: 'session',
        categoryLabel: 'Opening Session',
        title: 'Opening Worship & Walk Thru the Camp: “UNSTOPPABLE GOD”',
        subtitle: 'Opening celebration, camp orientation, praise & worship, and first small group check-in.',
        speakers: ['Pastor Joanne T. Valenzuela'],
        speakerLabel: 'Speaker',
        hosts: 'Isaiah & Joem, Worship Team',
        smallGroup: 'Small Group Time: Name & Check-in',
        detailsSummary: 'View Opening Flow & Worship Setlist',
        flow: [
          '<strong>Instructional Video</strong> (Emmanuel)',
          '<strong>Opening Worship:</strong> “The Apostle’s Creed” (Zoey) — Response: <em>“King of Kings with O Come Let Us Adore Him”</em>',
          '<strong>KickStart:</strong> Isaiah Salas',
          '<strong>Walk Thru the Camp — “UNSTOPPABLE GOD”:</strong> Pastor Joanne T. Valenzuela',
          '<strong>Small Group Time:</strong> Group Naming & Check-in',
        ],
        songs: [
          { role: 'Opening Worship', title: 'The Apostle’s Creed', artist: 'Zoey' },
          { role: 'Response Song', title: 'King of Kings / O Come Let Us Adore Him', artist: 'Worship Team' },
          { role: 'Praise & Worship', title: 'Tribes', artist: 'Victory Worship' },
          { role: 'Praise & Worship', title: 'The King is in the Room', artist: 'Phil Wickham' },
          { role: 'Praise & Worship', title: 'Thank God I Am Free', artist: 'Elevation Rhythm' },
          { role: 'Praise & Worship', title: 'Lion and the Lamb', artist: 'Worship Initiative, Shane & Shane' },
        ],
      },
      {
        id: 'd1-lunch',
        time: '12:30 – 1:30 PM',
        start: '12:30',
        end: '13:30',
        category: 'logistics',
        categoryLabel: 'Meal & Prayer',
        title: 'Lunch',
        subtitle: 'Fellowship lunch break with concurrent individual Prayer Room slots.',
        prayerRoom: 'Individual Schedule — Prayer Room',
      },
      {
        id: 'd1-checkin',
        time: '2:00 PM',
        start: '14:00',
        end: '14:30',
        category: 'logistics',
        categoryLabel: 'Accommodation',
        title: 'Room Check-In',
        subtitle: 'Settle into your assigned camp rooms before Empowerment 1.',
        speakers: ['Pastor Mary Grace', 'Pastor Jayze', 'Ate Celia', 'Ate Charm'],
        speakerLabel: 'Room Coordinators',
      },
      {
        id: 'd1-e1',
        time: '2:30 – 5:30 PM',
        start: '14:30',
        end: '17:30',
        category: 'session',
        categoryLabel: 'Empowerment 1',
        title: 'EMPOWERMENT 1 (E1)',
        subtitle: 'Foundational equipping session with guided table group conversations.',
        speakers: ['Bishop Luther'],
        speakerLabel: 'Speaker',
        smallGroup: 'Includes Small Group Discussion in between',
      },
      {
        id: 'd1-soaking',
        time: '5:30 – 6:00 PM',
        start: '17:30',
        end: '18:00',
        category: 'worship',
        categoryLabel: 'Worship',
        title: 'Soaking Worship',
        subtitle: 'Unrushed evening worship and quiet reflection in God’s presence.',
      },
      {
        id: 'd1-dinner',
        time: '6:00 – 7:00 PM',
        start: '18:00',
        end: '19:00',
        category: 'logistics',
        categoryLabel: 'Meal',
        title: 'Dinner',
        subtitle: 'Evening meal and preparation for Night 1 Rally.',
      },
      {
        id: 'd1-night1',
        time: '7:30 – 9:30 PM',
        start: '19:30',
        end: '21:30',
        category: 'session',
        categoryLabel: 'Evening Word',
        title: 'Night 1 Session: “UNSTOPPABLE LOVE”',
        subtitle: 'Testimony, praise & worship, evening message, benediction, and camp picture taking.',
        speakers: ['CS Roberto Parcasio'],
        speakerLabel: 'Speaker',
        hosts: 'Isaiah & Joem, Worship Team',
        detailsSummary: 'View Evening Flow & Song Lineup',
        flow: [
          '<strong>Video Feature:</strong> “FATHER”',
          '<strong>Testimony:</strong> Josef Caja',
          '<strong>Worship Song:</strong> “MERCY”',
          '<strong>Prayer of Declaration</strong>',
          '<strong>Word — “UNSTOPPABLE LOVE”:</strong> CS Roberto Parcasio',
          '<strong>Closing & Benediction</strong>',
          '<strong>Picture Taking</strong> (immediately after session)',
        ],
        songs: [
          { role: 'Worship', title: 'MERCY', artist: 'Worship Team' },
          { role: 'Praise', title: 'Glorious / The Joy', artist: 'Worship Team' },
          { role: 'Praise', title: 'The Perfect Love of Jesus', artist: 'Worship Team' },
          { role: 'Closing Song', title: 'All Because of Jesus', artist: 'Charity Gayle' },
          { role: 'Post-Benediction', title: 'You Make Everything Beautiful', artist: 'Rebecca St. James' },
        ],
      },
    ],
  },
  {
    id: 'day2',
    kicker: 'DAY 02 · TUESDAY',
    heading: 'December 29, 2026',
    focus: 'Theme Focus: Empowerment, Prophetic Arts & Unstoppable Power',
    dateISO: '2026-12-29',
    items: [
      {
        id: 'd2-prayer',
        time: '5:00 – 7:00 AM',
        start: '05:00',
        end: '07:00',
        category: 'prayer',
        categoryLabel: 'Prayer Room',
        title: 'Individual Prayer Room Schedule',
        subtitle: 'Dedicated early-morning personal encounter slots (5:00–7:00 AM). Anyone not scheduled in the Prayer Room may already have breakfast starting at 6:00 AM.',
        prayerRoom: 'Individual Prayer Room Schedule (5:00–7:00 AM)',
        speakers: ['POWER Team'],
        speakerLabel: 'Facilitated by',
      },
      {
        id: 'd2-breakfast',
        time: '6:00 – 8:15 AM',
        start: '06:00',
        end: '08:15',
        category: 'logistics',
        categoryLabel: 'Meal & Prayer',
        title: 'Breakfast (Starts 6:00 AM)',
        subtitle: 'Breakfast begins at 6:00 AM. Anyone not scheduled in the Prayer Room (5:00–7:00 AM) can already have breakfast at 6:00 AM.',
        prayerRoom: 'Individual Prayer Room Schedule (until 7:00 AM)',
      },
      {
        id: 'd2-morning',
        time: '8:15 – 9:15 AM',
        start: '08:15',
        end: '09:15',
        category: 'worship',
        categoryLabel: 'Morning Worship',
        title: 'Morning Worship: Story Behind a Hymn',
        subtitle: 'Acoustic hymn singing, morning talk, and corporate morning prayer.',
        speakers: ['Zoey', 'Jubilee', 'Gunnar', 'Ilana', 'Youth Leaders'],
        speakerLabel: 'Featuring',
        hosts: 'Isaiah & Joem',
        detailsSummary: 'View Morning Worship Flow',
        flow: [
          '<strong>Story Behind a Hymn & Hymn Singing:</strong> Zoey, Jubilee, Gunnar & Ilana',
          '<strong>Morning Talk & Morning Prayer:</strong> Youth Leaders',
        ],
      },
      {
        id: 'd2-e2',
        time: '9:15 AM – 12:15 PM',
        start: '09:15',
        end: '12:15',
        category: 'session',
        categoryLabel: 'Empowerment 2',
        title: 'EMPOWERMENT 2 (E2)',
        subtitle: 'Deepening discipleship and mission with small group processing.',
        speakers: ['Bishop Luther'],
        speakerLabel: 'Speaker',
        smallGroup: 'Includes Small Group Discussion in between',
      },
      {
        id: 'd2-lunch',
        time: '12:15 – 1:30 PM',
        start: '12:15',
        end: '13:30',
        category: 'logistics',
        categoryLabel: 'Meal & Prayer',
        title: 'Lunch',
        subtitle: 'Midday meal break and scheduled personal prayer slots.',
        prayerRoom: 'Prayer Room Individual Schedule',
      },
      {
        id: 'd2-dance',
        time: '1:30 – 1:45 PM',
        start: '13:30',
        end: '13:45',
        category: 'worship',
        categoryLabel: 'Camp Dance',
        title: 'Camp Dance: “CELEBRATION”',
        subtitle: 'High-energy camp dance rally to kick off the afternoon!',
        speakers: ['Camp Dancers'],
        speakerLabel: 'Led by',
      },
      {
        id: 'd2-e3',
        time: '1:45 – 4:45 PM',
        start: '13:45',
        end: '16:45',
        category: 'session',
        categoryLabel: 'Empowerment 3',
        title: 'EMPOWERMENT 3 (E3)',
        subtitle: 'Final empowerment session with Bishop Luther and small group breakout.',
        speakers: ['Bishop Luther'],
        speakerLabel: 'Speaker',
        smallGroup: 'Includes Small Group Discussion in between',
      },
      {
        id: 'd2-arts',
        time: '4:45 – 6:15 PM',
        start: '16:45',
        end: '18:15',
        category: 'worship',
        categoryLabel: 'Worship & Arts',
        title: 'Soaking Worship, Prophetic Arts & Resting in the Lord',
        subtitle: 'Creative worship encounter, prophetic arts, and resting in God’s presence (WK’s).',
        speakers: ['Pastor Vida Mei P. Rivera'],
        speakerLabel: 'Led by',
      },
      {
        id: 'd2-dinner',
        time: '6:15 – 7:30 PM',
        start: '18:15',
        end: '19:30',
        category: 'logistics',
        categoryLabel: 'Meal & Prayer',
        title: 'Dinner',
        subtitle: 'Evening fellowship meal with individual Prayer Room slots.',
        prayerRoom: 'Prayer Room Individual Schedule',
      },
      {
        id: 'd2-night2',
        time: '7:30 – 9:30 PM',
        start: '19:30',
        end: '21:30',
        category: 'session',
        categoryLabel: 'Evening Word',
        title: 'Night 2 Session: “UNSTOPPABLE POWER”',
        subtitle: 'Youth testimony, praise & worship rally, evening word, and group photo.',
        speakers: ['Pastor Girlie', 'Gian'],
        speakerLabel: 'Speakers',
        detailsSummary: 'View Evening Flow & Song Lineup',
        flow: [
          '<strong>Video Feature:</strong> “UNSTOPPABLE”',
          '<strong>Testimony:</strong> One Youth',
          '<strong>Special Song:</strong> “All Because of Jesus” (Charity Gayle)',
          '<strong>Kickstart:</strong> One Youth',
          '<strong>Praise & Worship Rally</strong>',
          '<strong>Word — “UNSTOPPABLE POWER”:</strong> Pastor Girlie & Gian',
          '<strong>Closing & Benediction</strong>',
          '<strong>Picture Taking</strong> (immediately after session)',
        ],
        songs: [
          { role: 'Praise', title: 'Goodbye Yesterday with Washed', artist: 'Worship Team' },
          { role: 'Praise', title: 'Thank God I Am Free', artist: 'Elevation Rhythm' },
          { role: 'Worship & Closing', title: 'All Because of Jesus', artist: 'Charity Gayle' },
          { role: 'Post-Benediction', title: 'You Make Everything Beautiful', artist: 'Rebecca St. James' },
        ],
      },
    ],
  },
  {
    id: 'day3',
    kicker: 'DAY 03 · WEDNESDAY',
    heading: 'December 30, 2026',
    focus: 'Theme Focus: Conversations, Water Baptism & Commissioning',
    dateISO: '2026-12-30',
    items: [
      {
        id: 'd3-prayer',
        time: '5:00 – 6:30 AM',
        start: '05:00',
        end: '06:30',
        category: 'prayer',
        categoryLabel: 'Prayer Room',
        title: 'Prayer Room Individual Schedule',
        subtitle: 'Final morning personal prayer slots (5:00–6:30 AM). Anyone not scheduled in the Prayer Room may already have breakfast starting at 6:00 AM.',
        prayerRoom: 'Prayer Room Individual Schedule (5:00–6:30 AM)',
      },
      {
        id: 'd3-breakfast',
        time: '6:00 – 8:00 AM',
        start: '06:00',
        end: '08:00',
        category: 'logistics',
        categoryLabel: 'Meal & Prayer',
        title: 'Breakfast (Starts 6:00 AM)',
        subtitle: 'Breakfast begins at 6:00 AM. Anyone not scheduled in the Prayer Room (5:00–6:30 AM) can already have breakfast at 6:00 AM.',
        prayerRoom: 'Prayer Room Individual Schedule (until 6:30 AM)',
      },
      {
        id: 'd3-conversations',
        time: '8:00 – 9:30 AM',
        start: '08:00',
        end: '09:30',
        category: 'session',
        categoryLabel: 'Panel Q&A',
        title: '“CONVERSATIONS” — Honest Questions About Christianity',
        subtitle: 'Providing clear, biblical answers to honest questions about faith, suffering, science, and Scripture.',
        speakers: ['Bishop Luther', 'CS Robert', 'Pastor David', 'Pastor Cookie'],
        speakerLabel: 'Panelists',
        hosts: 'Facilitators: Joem & Isaiah (via Josef Caja NGL App)',
        detailsSummary: 'View All 6 Questions & Worship Songs',
        openByDefault: true,
        flow: [
          '<strong>Opening Worship:</strong> “10,000 Reasons (Reggae Version)” & Prayer Time',
          '<strong>Interactive Panel Q&A:</strong> Facilitated by Joem & Isaiah (Josef Caja NGL App)',
          '<strong>Song of Faith:</strong> “I BELIEVE” by Charity Gayle',
        ],
        songs: [
          { role: 'Opening Worship', title: '10,000 Reasons (Reggae Version)', artist: 'Worship Team' },
          { role: 'Song of Faith', title: 'I BELIEVE', artist: 'Charity Gayle' },
        ],
        questions: [
          '“If God is good and powerful, why does He allow suffering, injustice, and unanswered prayer?”',
          '“Why should I believe Christianity is true when there are so many religions?”',
          '“Can the Bible really be trusted, or is it an ancient human book filled with contradictions?”',
          '“Does Christianity contradict science and reason?”',
          '“Why should I accept the Bible’s morality when some passages seem harmful, unjust, or outdated? Is biblical morality genuinely good, and can I trust God when His commands conflict with my feelings or culture?”',
          '“If God truly loves me, why does He allow me to struggle with anxiety, depression, loneliness, or emotional pain, and where is He when I feel this way?”',
        ],
      },
      {
        id: 'd3-whyjesus',
        time: '9:30 – 11:00 AM',
        start: '09:30',
        end: '11:00',
        category: 'session',
        categoryLabel: 'Gospel & Ministry',
        title: '“WHY JESUS?” & Ministering Time',
        subtitle: 'Heart-centered gospel invitation followed by dedicated altar and worship ministry.',
        speakers: ['Pastor Cookie', 'Pastorney Charles Puno'],
        speakerLabel: 'Word & Worship',
        detailsSummary: 'View Session Breakdown',
        flow: [
          '<strong>Message — “WHY JESUS?”:</strong> Pastor Cookie',
          '<strong>Ministering Time & Worship:</strong> Pastorney Charles Puno',
        ],
      },
      {
        id: 'd3-baptism',
        time: '11:00 AM – 12:30 PM',
        start: '11:00',
        end: '12:30',
        category: 'worship',
        categoryLabel: 'Water Baptism',
        title: 'Water Baptism (Including Ritual)',
        subtitle: 'Public declaration of faith and celebration in obedience to Matthew 28:19.',
        speakers: ['Pastor David'],
        speakerLabel: 'Officiated by',
      },
      {
        id: 'd3-checkout',
        time: '12:30 – 1:45 PM',
        start: '12:30',
        end: '13:45',
        category: 'logistics',
        categoryLabel: 'Meal & Check-Out',
        title: 'Lunch & Room Check-Out',
        subtitle: 'Final camp lunch and orderly room clearance before the closing commissioning.',
        speakers: ['Pastor Mary Grace', 'Pastor Jayze', 'Ate Charm', 'Ate Celia'],
        speakerLabel: 'Room Coordinators',
      },
      {
        id: 'd3-closing',
        time: '2:00 – 4:00 PM',
        start: '14:00',
        end: '16:00',
        category: 'session',
        categoryLabel: 'Closing Rally',
        title: 'Closing Session — “MOMENTUM IN MOTION: UNSTOPPABLE”',
        subtitle: 'Commissioning word to carry the fire back to campuses, cities, and local churches.',
        speakers: ['Rev. Criscelyn Navarro'],
        speakerLabel: 'Speaker',
        detailsSummary: 'View Closing Highlight',
        flow: [
          '<strong>Commissioning Word — “MOMENTUM IN MOTION: UNSTOPPABLE”:</strong> Rev. Criscelyn Navarro',
          '<strong>Picture Taking by Local Church</strong> (immediately following closing session)',
        ],
      },
    ],
  },
];

/* ==========================================================================
   STATE & DOM REFERENCES
   ========================================================================== */

const state = {
  day: 'day1',
  filter: 'all',
  expandAll: false,
  liveSlotId: null,
};

const els = {
  tabs: Array.from(document.querySelectorAll('.day-btn')),
  chips: Array.from(document.querySelectorAll('.chip')),
  jumpLinks: Array.from(document.querySelectorAll('[data-jump-day]')),
  expandAllBtn: document.getElementById('expand-all-btn'),
  panel: document.getElementById('schedule-panel'),
  statusPill: document.getElementById('camp-status-pill'),
  statusText: document.getElementById('camp-status-text'),
  liveBanner: document.getElementById('live-banner'),
  verseDialog: document.getElementById('verse-dialog'),
  openVerseBtn: document.getElementById('open-verse-btn'),
  openVerseNav: document.getElementById('open-verse-nav'),
  closeVerseBtn: document.getElementById('close-verse-btn'),
  printBtn: document.getElementById('print-btn'),
  scheduleSection: document.getElementById('schedule'),
  backToTopBtn: document.getElementById('back-to-top'),
};

/* ==========================================================================
   PHILIPPINE TIME (UTC+8) LIVE CAMP TRACKING
   ========================================================================== */

function getManilaNow() {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 8 * 3600000);
}

function formatDateISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function updateLiveStatus(autoSelectDay = false) {
  const manila = getManilaNow();
  const todayISO = formatDateISO(manila);
  const nowMins = manila.getHours() * 60 + manila.getMinutes();

  const campStartMs = Date.UTC(2026, 11, 28, 0, 0, 0); // Dec 28, 2026 08:00 PHT
  const campEndMs = Date.UTC(2026, 11, 30, 8, 0, 0); // Dec 30, 2026 16:00 PHT
  const nowUtcMs = Date.now();

  const activeDay = SCHEDULE_DATA.find((d) => d.dateISO === todayISO);

  if (activeDay) {
    if (autoSelectDay) {
      state.day = activeDay.id;
      syncTabUI();
    }

    const currentItem = activeDay.items.find(
      (item) => nowMins >= toMinutes(item.start) && nowMins < toMinutes(item.end)
    );
    const nextItem = activeDay.items.find((item) => toMinutes(item.start) > nowMins);

    state.liveSlotId = currentItem ? currentItem.id : null;
    els.statusPill.classList.add('is-live');

    if (currentItem) {
      els.statusText.textContent = `LIVE NOW · ${activeDay.kicker.split('·')[0].trim()} · ${currentItem.time}`;
      els.liveBanner.hidden = false;
      els.liveBanner.innerHTML = `
        <div>
          <span class="live-tag">● HAPPENING NOW (${escapeHTML(currentItem.time)})</span>
          <h2>${escapeHTML(currentItem.title)}</h2>
          <p>${escapeHTML(currentItem.subtitle)}</p>
        </div>
        ${
          nextItem
            ? `<div class="live-next-box">
                 <span class="live-next-label">UP NEXT · ${escapeHTML(nextItem.time)}</span>
                 <span class="live-next-title">${escapeHTML(nextItem.title)}</span>
               </div>`
            : `<div class="live-next-box">
                 <span class="live-next-label">DAY FINALE</span>
                 <span class="live-next-title">Final session of ${escapeHTML(activeDay.heading)}</span>
               </div>`
        }
      `;
    } else if (nextItem) {
      els.statusText.textContent = `TODAY IS ${activeDay.heading.toUpperCase()} · NEXT AT ${nextItem.time}`;
      els.liveBanner.hidden = false;
      els.liveBanner.innerHTML = `
        <div>
          <span class="live-tag">● COMING UP NEXT (${escapeHTML(nextItem.time)})</span>
          <h2>${escapeHTML(nextItem.title)}</h2>
          <p>${escapeHTML(nextItem.subtitle)}</p>
        </div>
        <div class="live-next-box">
          <span class="live-next-label">CAMP DAY ACTIVE</span>
          <span class="live-next-title">${escapeHTML(activeDay.heading)}</span>
        </div>
      `;
    } else {
      els.statusText.textContent = `${activeDay.heading.toUpperCase()} · SESSIONS CONCLUDED`;
      els.liveBanner.hidden = true;
    }
    return;
  }

  state.liveSlotId = null;
  els.statusPill.classList.remove('is-live');
  els.liveBanner.hidden = true;

  if (nowUtcMs < campStartMs) {
    const diffSec = Math.max(0, Math.floor((campStartMs - nowUtcMs) / 1000));
    const days = Math.floor(diffSec / 86400);
    const hours = Math.floor((diffSec % 86400) / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    els.statusText.textContent = `OFFICIAL STAFF SCHEDULE · STARTS IN ${days}D ${hours}H ${mins}M`;
  } else if (nowUtcMs > campEndMs) {
    els.statusText.textContent = 'YOUTH IGNITE 2026 · OFFICIAL STAFF SCHEDULE';
  }
}

/* ==========================================================================
   FILTERING & RENDERING
   ========================================================================== */

function matchesFilter(item) {
  if (state.filter === 'all') return true;
  if (state.filter === 'prayer') {
    return item.category === 'prayer' || Boolean(item.prayerRoom);
  }
  return item.category === state.filter;
}

function renderCard(item) {
  const isLive = item.id === state.liveSlotId;
  const hasDetails = Boolean(item.flow || item.songs || item.questions);
  const shouldOpen = state.expandAll || Boolean(item.openByDefault && state.day !== 'all');

  const metaPills = [];

  if (item.speakers && item.speakers.length) {
    metaPills.push(
      `<span class="meta-pill meta-pill--speaker"><strong>${escapeHTML(item.speakerLabel || 'Speaker')}:</strong> ${escapeHTML(item.speakers.join(', '))}</span>`
    );
  }

  if (item.hosts) {
    metaPills.push(
      `<span class="meta-pill meta-pill--speaker"><strong>Team:</strong> ${escapeHTML(item.hosts)}</span>`
    );
  }

  if (item.prayerRoom) {
    metaPills.push(
      `<span class="meta-pill meta-pill--prayer">● ${escapeHTML(item.prayerRoom)}</span>`
    );
  }

  if (item.smallGroup) {
    metaPills.push(
      `<span class="meta-pill meta-pill--group">✦ ${escapeHTML(item.smallGroup)}</span>`
    );
  }

  if (item.audience) {
    metaPills.push(
      `<span class="meta-pill meta-pill--audience">For: ${escapeHTML(item.audience)}</span>`
    );
  }

  let detailsMarkup = '';
  if (hasDetails) {
    const flowSection = item.flow
      ? `<div>
           <h4 class="detail-block-title">Program Flow</h4>
           <ul class="flow-list">${item.flow.map((step) => `<li>${step}</li>`).join('')}</ul>
         </div>`
      : '';

    const questionsSection = item.questions
      ? `<div>
           <h4 class="detail-block-title">6 Honest Questions to Discuss</h4>
           <ol class="question-list">
             ${item.questions
               .map(
                 (q, idx) =>
                   `<li><span class="q-num">${idx + 1}</span><span>${escapeHTML(q)}</span></li>`
               )
               .join('')}
           </ol>
         </div>`
      : '';

    const songsSection = item.songs
      ? `<div>
           <h4 class="detail-block-title">Worship &amp; Song Lineup</h4>
           <div class="song-grid">
             ${item.songs
               .map(
                 (s) =>
                   `<div class="song-item">
                      <span class="song-role">${escapeHTML(s.role)}</span>
                      <span class="song-name">${escapeHTML(s.title)}</span>
                      <span class="song-artist">${escapeHTML(s.artist)}</span>
                    </div>`
               )
               .join('')}
           </div>
         </div>`
      : '';

    detailsMarkup = `
      <details class="slot-details" ${shouldOpen ? 'open' : ''}>
        <summary>
          <span>${escapeHTML(item.detailsSummary || 'View Session Details')}</span>
          <svg class="summary-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </summary>
        <div class="slot-details-inner">
          ${flowSection}
          ${questionsSection}
          ${songsSection}
        </div>
      </details>
    `;
  }

  return `
    <article class="slot-card slot-card--${item.category} ${isLive ? 'is-live-now' : ''}" id="${item.id}">
      <div class="slot-time-col">
        <time class="slot-time">${escapeHTML(item.time)}</time>
        <span class="slot-cat slot-cat--${item.category}">${escapeHTML(item.categoryLabel)}</span>
        ${isLive ? '<span class="live-pill">● Live Now</span>' : ''}
      </div>
      <div class="slot-body">
        <div class="slot-header-line">
          <h3 class="slot-title">${escapeHTML(item.title)}</h3>
        </div>
        <p class="slot-subtitle">${escapeHTML(item.subtitle)}</p>
        ${metaPills.length ? `<div class="slot-meta-row">${metaPills.join('')}</div>` : ''}
        ${detailsMarkup}
      </div>
    </article>
  `;
}

function renderSchedule() {
  const daysToShow =
    state.day === 'all'
      ? SCHEDULE_DATA
      : SCHEDULE_DATA.filter((d) => d.id === state.day);

  const renderedDays = [];

  for (const dayObj of daysToShow) {
    const visibleItems = dayObj.items.filter((item) => matchesFilter(item));
    if (!visibleItems.length) continue;

    renderedDays.push(`
      <section class="day-group" aria-labelledby="heading-${dayObj.id}">
        <div class="day-heading-bar">
          <div class="day-heading-left">
            <span class="day-heading-tag">${escapeHTML(dayObj.kicker)}</span>
            <h2 id="heading-${dayObj.id}" class="day-heading-title">${escapeHTML(dayObj.heading)}</h2>
          </div>
          <span class="day-heading-focus">${escapeHTML(dayObj.focus)}</span>
        </div>
        <div class="timeline">
          ${visibleItems.map(renderCard).join('')}
        </div>
      </section>
    `);
  }

  if (!renderedDays.length) {
    els.panel.innerHTML = `
      <div class="empty-state">
        <h3>No matching schedule items</h3>
        <p>Try resetting the filter or switching to “All Days” to browse the full 3-day camp schedule.</p>
        <button type="button" class="btn-outline" id="reset-filters-btn">Show All</button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.filter = 'all';
        syncFilterUI();
        renderSchedule();
      });
    }
    return;
  }

  els.panel.innerHTML = renderedDays.join('');
}

/* ==========================================================================
   UI SYNC & EVENT WIRING
   ========================================================================== */

function syncTabUI() {
  els.tabs.forEach((tab) => {
    const active = tab.dataset.day === state.day;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active) {
      els.panel.setAttribute('aria-labelledby', tab.id);
    }
  });
}

function syncFilterUI() {
  els.chips.forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.filter === state.filter);
  });
}

function selectDay(dayId, shouldScroll = false) {
  state.day = dayId;
  syncTabUI();
  renderSchedule();
  if (shouldScroll && els.scheduleSection) {
    const rect = els.scheduleSection.getBoundingClientRect();
    if (rect.top < 0) {
      els.scheduleSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function bindEvents() {
  // Day tabs click + keyboard navigation
  els.tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectDay(tab.dataset.day, true));

    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % els.tabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + els.tabs.length) % els.tabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = els.tabs.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        const target = els.tabs[nextIdx];
        target.focus();
        selectDay(target.dataset.day);
      }
    });
  });

  // Topbar quick day jumps
  els.jumpLinks.forEach((link) => {
    link.addEventListener('click', () => {
      selectDay(link.dataset.jumpDay);
    });
  });

  // Category filter chips
  els.chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter;
      syncFilterUI();
      renderSchedule();
      chip.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  });

  // Expand / Collapse all details
  els.expandAllBtn.addEventListener('click', () => {
    state.expandAll = !state.expandAll;
    els.expandAllBtn.setAttribute('aria-pressed', String(state.expandAll));
    els.expandAllBtn.textContent = state.expandAll ? 'Collapse All' : 'Expand All';
    renderSchedule();
  });

  // Print / Save PDF (shows all days with details open during print)
  els.printBtn.addEventListener('click', () => {
    const prevDay = state.day;
    const prevExpand = state.expandAll;
    state.day = 'all';
    state.expandAll = true;
    syncTabUI();
    renderSchedule();

    const restore = () => {
      state.day = prevDay;
      state.expandAll = prevExpand;
      syncTabUI();
      renderSchedule();
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
  });

  // Theme Scripture Dialog (<dialog> with light dismiss on backdrop click)
  const openVerse = () => {
    if (typeof els.verseDialog.showModal === 'function') {
      els.verseDialog.showModal();
    }
  };
  els.openVerseBtn.addEventListener('click', openVerse);
  els.openVerseNav.addEventListener('click', openVerse);
  els.closeVerseBtn.addEventListener('click', () => els.verseDialog.close());
  els.verseDialog.addEventListener('click', (e) => {
    if (e.target === els.verseDialog) {
      els.verseDialog.close();
    }
  });

  // Back-to-top floating button
  if (els.backToTopBtn) {
    const toggleBackToTop = () => {
      els.backToTopBtn.hidden = window.scrollY < 380;
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    els.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

function init() {
  bindEvents();
  updateLiveStatus(true);
  renderSchedule();
  // Keep countdown & live session indicator fresh every 30 seconds
  setInterval(() => {
    const prevLive = state.liveSlotId;
    updateLiveStatus(false);
    if (prevLive !== state.liveSlotId) {
      renderSchedule();
    }
  }, 30000);
}

init();

// Activate preloaded Google Fonts without blocking initial render
(function loadNonBlockingFonts() {
  const gf = document.getElementById('gfonts');
  if (gf && gf.rel !== 'stylesheet') {
    gf.rel = 'stylesheet';
  }
})();

// Register offline-first Service Worker for instant 0ms repeat opens
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
