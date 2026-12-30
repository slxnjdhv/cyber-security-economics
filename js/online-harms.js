// Lab 2: privacy audit of a fictional profile, evidence record, law matching.
(function () {
  const { $, classify, save } = U2;
  const posts = [
    ['p1', 'Bio: "SY Economics, Sunrise College, Pune"', 'Profile'],
    ['p2', 'Photo from the balcony with the building name visible', 'Home'],
    ['p3', '"Gym, 6:30 am, every single day!" with location tag', 'Routine'],
    ['p4', 'Birthday post with full date of birth', 'Personal data'],
    ['p5', 'Photo of new college ID card, number readable', 'Personal data'],
    ['p6', '"Parents away till Sunday, home alone"', 'Live status'],
    ['p7', 'Friends list and tagged best friend', 'Network'],
    ['p8', 'Phone number in the "contact me for notes" post', 'Contact']
  ];
  const leaks = [
    ['Where Riya studies and in which year', [['p1'], ['p5']]],
    ['Which building Riya lives in', [['p2']]],
    ['Where Riya will be at 6:30 tomorrow morning', [['p3']]],
    ['When Riya is alone, and at which address', [['p2', 'p6']]],
    ['Enough to answer "date of birth" and "ID number" security questions', [['p4', 'p5']]],
    ['Whom to contact or impersonate to reach Riya', [['p7']]],
    ['A number for calls, SIM-swap attempts and fake messages', [['p8']]],
    ['A full fake profile: college, birthday, friends', [['p1', 'p4', 'p7'], ['p5', 'p4', 'p7']]]
  ];
  $('posts').innerHTML = posts.map(([k, t, c]) => `<label class="check"><input type="checkbox" checked data-p="${k}"><span>${t}<small>${c}: ticked = public</small></span></label>`).join('');
  const draw = () => {
    const pub = new Set([...document.querySelectorAll('[data-p]:checked')].map((x) => x.dataset.p));
    const open = leaks.map(([t, alts]) => [t, alts.some((a) => a.every((p) => pub.has(p)))]);
    const n = open.filter((o) => o[1]).length;
    $('leaks').innerHTML = open.map(([t, on]) => `<li class="${on ? '' : 'gone'}">${t}</li>`).join('');
    $('leakScore').className = 'verdict ' + (n > 2 ? 'pays' : 'notpays');
    $('leakScore').innerHTML = `<span class="big">${n} of ${leaks.length}</span>facts can be worked out from ${pub.size} public posts`;
  };
  $('posts').addEventListener('change', draw); draw();

  $('bEvid').onclick = () => {
    const g = (i) => $(i).value.trim() || '(not filled)';
    save('incident-record.txt', `INCIDENT RECORD (class exercise)\n\nDate and time seen : ${g('eTime').replace('T', ' ')}\nPlatform           : ${g('ePlat')}\nProfile link (URL) : ${g('eUrl')}\nWhat happened      : ${g('eWhat')}\nEvidence saved     : ${g('eSaved')}\nAction taken       : ${g('eAct')}\n\nReport real cases at cybercrime.gov.in, helpline 1930 (financial fraud) or the nearest police station.\n`);
    $('evidOut').textContent = 'Saved as incident-record.txt in your Downloads folder.';
  };
  classify('lawGame', ['BNS 78 stalking', 'BNS 356 defamation', 'IT Act 66C / 66D', 'IT Act 66E / 67A', 'IT Act 67B + POCSO'], [
    { t: 'A man keeps messaging a woman from new accounts after she has clearly told him to stop.', a: 0, why: 'Repeated contact despite clear disinterest, and monitoring a woman\'s online activity, are stalking under BNS 78.' },
    { t: 'Someone opens an account in a student\'s name and photo and asks the student\'s friends for money.', a: 2, why: 'Identity theft (66C) and cheating by personation using a computer (66D). BNS 319 also applies.' },
    { t: 'A false post says a shop owner sells stolen goods. Customers stop coming.', a: 1, why: 'A false statement of fact, published to others, that harms reputation.' },
    { t: 'A person shares an ex-partner\'s private intimate images without consent.', a: 3, why: 'Violation of privacy (66E) and publishing sexually explicit material (67A). Platforms must remove it within 2 hours of a complaint. The victim has committed no offence.' },
    { t: 'A phone is found to contain sexual abuse material showing a minor.', a: 4, why: 'Strictest rule: creating, sharing, browsing or keeping such material is an offence. Never forward it, even "as evidence"; report it.' },
    { t: 'A deepfake video shows an adult in a sexual act that never happened.', a: 3, why: 'Section 67A covers publishing it, and morphed imagery also falls under the 2-hour takedown rule in the IT Rules (2026 amendment).' }
  ]);
})();
