/**
 * BELLA&BONA GROWTH ENGINE: START SCREEN, version 8 (1 January 2027). Case study demo by Tarun Motwani.
 * One window on top of the engine. It answers three questions: What is happening? What is next? Which button?
 * It adds no new features: every button starts a function that already exists in the file "Code" (version 23).
 * To remove it, delete this file. The engine and all data stay as they are.
 */
function openScreen() {
  SpreadsheetApp.getUi().showModalDialog(
    HtmlService.createHtmlOutput(SCREEN_HTML).setWidth(1080).setHeight(640),
    'Growth engine: start screen',
  );
}

/* ---------- Read: everything the window shows, as plain text ---------- */

function screenPlain_(v) {
  return v instanceof Date
    ? Utilities.formatDate(v, 'Europe/Berlin', 'dd.MM.yyyy HH:mm')
    : v === undefined || v === null
      ? ''
      : v;
}
function screenExample_(name) {
  return /\bmuster|\bexample|\bbeispiel|\btest/i.test(String(name));
}
function screenLink_(u) {
  const m = String(u || '').match(/https?:\/\/[^\s]+/);
  return m ? m[0].replace(/[.,;]$/, '') : '';
}

function screenData() {
  const S = {};
  read_(T.set).forEach((r) => {
    S[r.Setting] = r.Value;
  });
  const city = city_(S.City || 'Nürnberg'),
    P = screenPlain_,
    day = 86400000;
  const comp = read_(T.comp).filter((r) => r.City === city),
    fit = comp.filter((r) => r.Fit === 'Yes'),
    top = comp.filter((r) => r['Top 10'] === 'Yes').sort((a, b) => a.Rank - b.Rank),
    hand = {};
  read_(T.hand).forEach((h) => {
    if (h.Company) hand[norm_(h.Company)] = 1;
  });
  const signal = (r, i) => {
    const text = String(r['Signal ' + i] || '');
    return text
      ? {
          text: text,
          link: screenLink_(r['Signal ' + i + ' source']),
          date: String(P(r['Signal ' + i + ' date'])).slice(0, 10),
          counts: fresh_(r['Signal ' + i + ' date']) > 0,
        }
      : null;
  };
  const companies = top.map((r, i) => ({
    rank: i + 1,
    name: String(r.Company),
    score: Number(r.Score) || 0,
    industry: String(r.Industry),
    people: String(P(r['People shown'])),
    peopleLink: screenLink_(r['People: source']),
    lunch: String(r['Lunch situation'] || 'unknown'),
    lunchLink: screenLink_(r['Lunch: source']),
    near: String(P(r['Lunch places near'])),
    signals: [signal(r, 1), signal(r, 2)].filter(Boolean),
    contact: String(r.Contact),
    role: String(r['Contact role']),
    contactLink: screenLink_(r['Contact source']),
    website: screenLink_(r.Website),
    address: String(r.Address),
    checked: !!hand[norm_(r.Company)],
    points: [
      ['Size', 'people', 'P people'],
      ['Lunch', 'lunch', 'P lunch'],
      ['Buying signals', 'signals', 'P signals'],
      ['Neighbours', 'neighbours', 'P neighbours'],
      ['Contact', 'contact', 'P contact'],
    ].map((x) => [x[0], Number(r[x[2]]) || 0, Number(S['Points: ' + x[1]]) || 0]),
  }));
  const place = {};
  companies.forEach((c, i) => {
    place[norm_(c.name)] = i;
  });
  const drafts = rows_('Drafts')
    .filter((d) => d.ID && d.Company)
    .map((d) => {
      const why = String(d.Why || ''),
        k = why.indexOf(' Source: ');
      return {
        id: String(d.ID),
        company: String(d.Company),
        contact: String(d.Contact),
        channel: String(d.Channel),
        day: (String(d.Step).match(/day (\d+)/) || [])[1] || '',
        step: String(d.Step),
        subject: String(d.Subject || ''),
        text: String(d.Text || ''),
        english: String(d['In English'] || ''),
        why: k > 0 ? why.slice(0, k) : why,
        link: screenLink_(why),
        state: /^Approved/.test(d.Status) ? 'approved' : d.Status === WAITING ? 'waiting' : 'edit',
        status: String(d.Status),
        call: String(d.ID).indexOf('M-') !== 0,
      };
    });
  const mails = drafts.filter((d) => !d.call && place[norm_(d.company)] !== undefined);
  const ads = rows_('Ads')
      .filter((a) => a.ID)
      .map((a) => ({
        id: String(a.ID),
        use: /^y/i.test(a.Use),
        angle: String(a.Angle),
        persona: String(a.Persona),
        format: String(a.Format),
        hook: String(a['Hook in English'] || a.Hook),
        support: String(a['Second sentence in English'] || a['Second sentence']),
        check: String(a.Check),
        made: String(a['Made from'] || ''),
      })),
    adOf = {};
  ads.forEach((a) => {
    adOf[a.id] = a;
  });
  const calls = rows_('Calls').filter((c) => c['Call ID']),
    tasks = {};
  rows_('Tasks').forEach((t) => {
    if (t.ID) tasks[t.ID] = t;
  });
  const leads = rows_('Sign-ups')
    .filter((r) => r.ID)
    .map((r) => {
      const t = tasks[r.ID] || {},
        c = calls.filter((x) => String(x['Lead ID']) === String(r.ID)).pop(),
        time = r.Time instanceof Date ? r.Time : new Date(r.Time);
      return {
        id: String(r.ID),
        time: String(P(r.Time)),
        at: isNaN(time) ? 0 : time.getTime(),
        company: String(r.Company),
        name: String(r.Name),
        role: String(r.Role),
        people: String(P(r.People)),
        days: String(P(r['Office days'])),
        lunch: String(r['Lunch today']),
        meals: String(P(r['Meals a month'])),
        cost: String(P(r['Company cost a month'])),
        email: String(r.Email),
        mailOk: r['Email allowed'] === 'yes',
        callOk: r['AI call allowed'] === 'yes',
        follow: String(r['Follow-up']),
        city: String(r.City || ''),
        ad: String(r.Ad || ''),
        adName: adOf[r.Ad] ? adOf[r.Ad].hook.replace(/\n/g, ' ') : '',
        example: screenExample_(r.Company),
        priority: String(t.Priority || ''),
        task: String(t.Task || ''),
        status: String(t.Status || ''),
        due: String(P(t.Due)).slice(0, 10),
        open: !!t.Status && !/^Done/.test(t.Status),
        call: c
          ? {
              status: String(c.Status),
              next: String(c['Next step']),
              summary: String(c.Summary),
              objections: String(c.Objections),
              ai: String(c['Said it is an AI']),
            }
          : null,
        draft: drafts.filter((d) => d.call && norm_(d.company) === norm_(r.Company)).pop() || null,
      };
    })
    .sort((a, b) => b.at - a.at);
  const results = rows_('Ad results')
    .filter((r) => r.Angle)
    .map((r) => ({
      angle: String(r.Angle),
      persona: String(r.Persona),
      example: r.Numbers === 'Example',
      spend: Number(r['Spend €']) || 0,
      clicks: Number(r.Clicks) || 0,
      forms: Number(r.Forms) || 0,
      decision: String(r.Decision),
      reason: String(r.Reason),
      real: Number(r['Real sign-ups']) || 0,
    }));
  const cities = read_(T.city)
    .map((r) => String(r.City).trim())
    .filter(String);
  [city].concat(comp.length ? [] : []).forEach((c) => {
    if (cities.indexOf(c) < 0) cities.unshift(c);
  });
  read_(T.comp).forEach((r) => {
    if (r.City && cities.indexOf(r.City) < 0) cities.push(r.City);
  });
  const persona = String(S.Persona || 'Office Manager'),
    st = stage_(city);
  const d = {
    city: city,
    cityEn: ALSO[city] || city,
    cities: cities.map((c) => [c, ALSO[c] || c]),
    persona: persona,
    stage: st
      ? {
          contacts: !samePersona_(st.contacts, persona),
          messages: !samePersona_(st.messages, persona),
          contactsFor: st.contacts,
          backup: !samePersona_(st.contacts, persona) && hasBackup_(city, persona),
          cost: topRows_(city).length,
        }
      : null,
    msgLang: messagesEnglish_() ? 'English' : 'German',
    adLang: adLanguage_(),
    quick: Number(S['Quick run']) || 15,
    keys: !!(key_('SERPER') && key_('GEMINI')),
    running: screenRunning_(),
    auto: screenAuto_(),
    names: read_(T.cand).filter((r) => r.City === city).length,
    checked: comp.length,
    fit: fit.length,
    noContact: fit.filter((r) => !r.Contact).length,
    companies: companies,
    drafts: mails,
    ads: ads,
    results: results,
    leads: leads,
    week: leads.filter((l) => l.at > Date.now() - 7 * day).length,
    demos: calls.filter((c) => /^Demo requested/.test(c.Status)).length,
    demosExample: calls.filter((c) => /^Demo requested/.test(c.Status)).every((c) => screenExample_(c.Company)),
  };
  d.next = screenNext_(d);
  return JSON.stringify(d);
}

/** The most important action first. The order is fixed, so the screen always says the same in the same situation. */
function screenNext_(d) {
  const out = [],
    add = (step, title, text, button, id, example) =>
      out.push({ step: step, title: title, text: text, button: button, id: id || '', example: !!example }),
    wait = d.drafts.filter((x) => x.state !== 'approved'),
    stop = d.results.filter((r) => r.decision === 'Stop'),
    win = d.results.filter((r) => r.decision === 'Winner'),
    ex = d.results.some((r) => r.example) ? ' These are example numbers.' : '';
  const keys = () => {
    if (!d.keys)
      add(
        1,
        'Save your keys',
        'Searching and writing need your own keys. Use the menu Growth Engine > Set up > Save my keys.',
        '',
      );
  };
  if (!d.checked) keys();
  if (!d.checked)
    add(
      1,
      'Search companies in ' + d.cityEn,
      'There is no list for this city yet. The first run checks ' + d.quick + ' companies.',
      'Start here',
    );
  if (d.companies.length && d.stage && d.stage.contacts) {
    if (d.stage.backup)
      add(
        3,
        'Put the contacts for ' + d.persona + ' back',
        'You had contacts and messages for this persona before. They are saved. This is free.',
        'Put them back',
      );
    else
      add(
        3,
        'Find the right contact for ' + d.persona,
        'The contacts are still for ' +
          d.stage.contactsFor +
          '. This uses about ' +
          d.stage.cost +
          ' free searches. The old contacts and messages are saved.',
        'Find contacts',
      );
  } else if (d.companies.length && d.stage && d.stage.messages)
    add(
      3,
      'Write messages for the new contacts',
      'The contacts are for ' + d.persona + ' now. The engine writes five messages for each company.',
      'Write new messages',
    );
  d.leads
    .filter((l) => l.open && l.priority === 'High')
    .slice(0, 2)
    .forEach((l) =>
      add(
        5,
        (l.call ? 'Confirm the demo with ' : 'Contact ') + l.company,
        l.call ? l.call.next + '.' : l.name + ' filled in the form. Due ' + (l.due || 'soon') + '.',
        'Open lead',
        l.id,
        l.example,
      ),
    );
  l5_(d).forEach((l) =>
    add(5, 'Approve the email to ' + l.company, 'It sums up the call and waits for you.', 'Read email', l.id, l.example),
  );
  if (d.checked && !d.companies.length)
    add(
      2,
      'No company is ready yet',
      d.fit + ' fit, but something is missing, for example a contact or a new signal.',
      'See why',
    );
  if (d.companies.length && !d.drafts.length)
    add(
      3,
      'Write the messages',
      d.companies.length + ' companies are ready. The engine writes five messages for each.',
      'Write messages',
    );
  if (wait.length) {
    const n = {};
    wait.forEach((x) => {
      n[x.company] = 1;
    });
    add(
      3,
      'Read the messages for ' + Object.keys(n).length + (Object.keys(n).length === 1 ? ' company' : ' companies'),
      wait.length + ' wait for you, ' + (d.drafts.length - wait.length) + ' are approved. Nothing is sent without you.',
      'Read messages',
    );
  }
  if (win.length)
    add(
      4,
      'Write new ads for your ' + win.length + (win.length === 1 ? ' winner' : ' winners'),
      win.map((r) => r.angle).join(', ') + '.' + ex,
      'Show ads',
    );
  if (stop.length) add(4, 'Stop ' + stop.length + ' weak ad ideas', 'They cost money but bring too little.' + ex, 'Show ads');
  if (d.checked) keys();
  if (!out.length) add(0, 'Everything is done', 'New leads will appear here.', '');
  return out;
}
function l5_(d) {
  return d.leads.filter((l) => l.draft && l.draft.state === 'waiting').slice(0, 1);
}

/* ---------- Progress of a long run ---------- */

function screenAuto_() {
  return ScriptApp.getProjectTriggers().some((t) => t.getHandlerFunction() === 'openScreen');
}
function screenRunning_() {
  return ScriptApp.getProjectTriggers().some((t) => t.getHandlerFunction() === 'continueRun');
}
function screenLog(since) {
  const t = tab_(T.log),
    n = t.getLastRow(),
    from = Math.max(2, n - 14),
    v = n > 1 ? t.getRange(from, 1, n - from + 1, 2).getValues() : [];
  return JSON.stringify({
    running: screenRunning_(),
    lines: v
      .filter((r) => !since || new Date(r[0]).getTime() >= Number(since) - 2000)
      .map((r) => ({
        time: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Europe/Berlin', 'HH:mm:ss') : String(r[0]),
        text: String(r[1]).slice(0, 400),
      })),
  });
}
function screenLeft() {
  return left_().replace(/\D/g, '');
}

/* ---------- Do: every button ends here ---------- */

const SCREEN_ACTIONS = {
  settings: (a) => {
    const t = tab_(T.set),
      names = read_(T.set).map((r) => r.Setting),
      put = (k, v) => {
        const i = names.indexOf(k);
        if (i >= 0) t.getRange(i + 2, 2, 1, 1).setValues([[v]]);
      },
      old = city_(setting_('City', 'Nürnberg')) + '|' + String(setting_('Persona', '')).toLowerCase(),
      city = city_(
        String(a.city || '')
          .replace(/[^\p{L} .()-]/gu, '')
          .slice(0, 40),
      );
    if (!city) return 'Please type a city.';
    if (!PERSONAS[String(a.persona).toLowerCase()]) return 'Please choose a person to talk to.';
    if (
      !read_(T.city)
        .concat(read_(T.comp))
        .some((r) => String(r.City).trim() === city)
    ) {
      const g = city.length > 2 ? geo_(city + ', Deutschland') : null;
      if (!g || !g.lat) return '"' + city + '" was not found in Germany. Please check the name. Nothing was changed.';
    }
    if (read_(T.comp).some((r) => r.City === city && r.Contact))
      personaChanged_(city, String(setting_('Persona', 'Office Manager')), a.persona);
    put('City', city);
    put('Persona', a.persona);
    put('Message language', a.msgLang === 'English' ? 'English' : 'German');
    put('Ad language', a.adLang === 'German' ? 'German' : 'English');
    if (old !== city + '|' + String(a.persona).toLowerCase() && read_(T.comp).some((r) => r.City === city)) scoreAgain();
    return 'Saved. The engine now works with ' + (ALSO[city] || city) + ' and ' + a.persona + '.';
  },
  search: () => {
    quickRun();
    return '';
  },
  stop: () => {
    stopRun();
    return '';
  },
  score: () => {
    scoreAgain();
    return 'The scores are calculated again. This is free.';
  },
  contacts: () => {
    contactsMissing();
    return '';
  },
  approve: (a) => {
    const ids = {};
    (a.ids || []).forEach((i) => {
      ids[i] = 1;
    });
    let n = 0;
    rows_('Drafts').forEach((d) => {
      if (ids[d.ID] && d.Status === WAITING) {
        setCells_('Drafts', d.ID, {
          Status: 'Approved. Not sent, because this is a demo',
          'Approved by': owner_() || 'Tarun',
          'Approved at': Utilities.formatDate(new Date(), 'Europe/Berlin', 'dd.MM.yyyy HH:mm'),
        });
        n++;
      }
    });
    return n + (n === 1 ? ' message approved.' : ' messages approved.') + ' Nothing was sent, because this is a demo.';
  },
  change: (a) => {
    const d = rows_('Drafts').filter((x) => String(x.ID) === String(a.id))[0];
    if (!d) return 'This message was not found.';
    if (/^Approved/.test(d.Status)) return 'This message is already approved.';
    const text = String(a.text || '')
        .slice(0, 3000)
        .trim(),
      subject = String(a.subject || '')
        .slice(0, 150)
        .trim(),
      clean = text.split(PAGE).join(' '),
      bad = FORBIDDEN.filter((f) => f[0].test(subject + ' ' + clean)).map((f) => f[1]);
    if (text.length < 30) return 'The text is too short.';
    if (d.Channel === 'LinkedIn' && text.length > 300) bad.push('is longer than 300 characters');
    setCells_('Drafts', a.id, {
      Text: text,
      Subject: subject,
      Status: bad.length ? 'Please edit: ' + bad.join(', ') : WAITING,
      'In English': 'This text was changed by hand.',
    });
    return bad.length
      ? 'Saved, but it cannot be approved yet. The text ' + bad.join(', ') + '.'
      : 'Saved. The text passed the check.';
  },
  newContacts: () => {
    newContacts();
    return '';
  },
  oldContacts: () => {
    oldContacts();
    return '';
  },
  newMessages: () => {
    newMessages();
    return '';
  },
  write: (a) => {
    if (a.company) make_([String(a.company)]);
    else writeMessages();
    return '';
  },
  call: () => {
    getCallResult();
    return '';
  },
  ads: (a) => {
    const one = (v, list) => (list.indexOf(String(v)) >= 0 ? String(v) : ''),
      persona = one(a.persona, ['Office manager', 'HR', 'Finance', 'Management', 'Facility manager', 'Procurement']),
      format = one(a.format, ['Image', 'Carousel', 'Video']),
      idea = String(a.idea || '')
        .replace(/\s+/g, ' ')
        .slice(0, 200)
        .trim(),
      headline = String(a.headline || '')
        .replace(/\s+/g, ' ')
        .slice(0, 70)
        .trim(),
      n = Math.max(1, Math.min(4, Number(a.n) || 2));
    if (!persona) return 'Please choose for whom the ads are.';
    if (idea.length < 4) return 'Please describe the idea in a few words.';
    START = Date.now();
    const brief =
        n +
        (n === 1 ? ' ad for ' : ' ads for ') +
        persona +
        '. Format: ' +
        (format || 'free') +
        '. Idea: ' +
        idea +
        '.' +
        (headline ? ' Headline: ' + headline : ''),
      made = makeAds_(n, brief, brief, [], { persona: persona, format: format, headline: headline }),
      bad = made.filter((r) => r.Check !== 'Passed');
    return made.length
      ? made.length +
          (made.length === 1 ? ' new ad is ready. ' : ' new ads are ready. ') +
          (made.length - bad.length) +
          ' passed the quality check.' +
          (bad.length
            ? ' ' +
              bad[0].ID +
              ' was rejected: ' +
              String(bad[0].Check)
                .replace(/^Rejected: /, '')
                .split(';')[0] +
              '.'
            : '')
      : 'The AI gave no usable answer. Please try again in a minute.';
  },
  remove: (a) => {
    const x = rows_('Ads').filter((r) => String(r.ID) === String(a.id))[0];
    if (!x) return 'This ad was not found.';
    if (/^First/.test(x['Made from'])) return 'This ad belongs to our first set and stays.';
    dropRow_('Ads', 'ID', a.id);
    return a.id + ' was removed.';
  },
  winners: () => {
    winnersAgain();
    return '';
  },
  decide: () => {
    decideAds();
    return '';
  },
  done: (a) => {
    setCells_('Tasks', a.id, { Status: a.open ? 'Open' : 'Done' });
    return a.open ? 'The task is open again.' : 'Done. The task is closed.';
  },
  auto: (a) => {
    clearTriggers_('openScreen');
    if (!a.on) return 'The window opens only from the menu now.';
    ScriptApp.newTrigger('openScreen').forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet()).onOpen().create();
    return 'From now on, this window opens when you open the sheet. Reload the sheet to try it.';
  },
  report: () => {
    saveReport_();
    return 'The report is in the tab "Report".';
  },
};
function screenDo(name, json) {
  const f = SCREEN_ACTIONS[name];
  if (!f) return JSON.stringify({ ok: false, text: 'Unknown button.' });
  QUIET = [];
  try {
    const own = f(JSON.parse(json || '{}')) || '',
      said = QUIET.filter((m) => own.indexOf(m) < 0);
    return JSON.stringify({ ok: true, text: own || said.join(' ') });
  } catch (e) {
    console.error(e);
    return JSON.stringify({ ok: false, text: 'This did not work: ' + String(e && e.message ? e.message : e).slice(0, 250) });
  } finally {
    QUIET = null;
  }
}
function screenReport() {
  return JSON.stringify(reportRows_().map((r) => r.map(screenPlain_)));
}
function screenStudio() {
  const x = studioLink_();
  return x.url;
}
/** Closes the window at a tab of the sheet. */
function screenGo(tab) {
  const t = book_().getSheetByName(tab);
  if (t) {
    try {
      if (t.isSheetHidden()) t.showSheet();
    } catch (e) {
      /* it is visible */
    }
    SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(t);
  }
  return !!t;
}
