// Lab 4: name the act, shared responsibility, cloud security audit with a budget.
(function () {
  const { $, classify } = U2;
  classify('actGame', ['Vandalism', 'Cyber terrorism', 'Cyber warfare', 'Ordinary cybercrime'], [
    { t: 'A student replaces the college home page with a joke picture. No demand, no data taken.', a: 0, why: 'Damage for fun or attention. IT Act 43 and 66 still apply.' },
    { t: 'A state\'s military unit shuts down another country\'s power grid during a war.', a: 2, why: 'Actor: a state. Purpose: strategic advantage. This is judged under international law.' },
    { t: 'An extremist group breaks into a hospital network to cause deaths and spread fear.', a: 1, why: 'Intent to strike terror or threaten the nation, with likely death or damage: IT Act 66F and BNS 113.' },
    { t: 'A gang locks a hospital\'s files and asks for ₹2 crore.', a: 3, why: 'The same target as the last case, but the motive is money. Intent decides the label.' },
    { t: 'Malware secretly damages centrifuges in a rival state\'s nuclear plant.', a: 2, why: 'This describes Stuxnet, discovered in 2010.' },
    { t: 'Stolen cloud passwords are used to mine cryptocurrency on a firm\'s account.', a: 3, why: 'This is <strong>cryptojacking</strong>, a cloud crime: the criminal gets the coins, the victim gets the bill.' }
  ]);
  classify('dutyGame', ['Cloud provider', 'Customer'], [
    { t: 'Guards, locks and power supply at the data centre', a: 0, why: 'The customer never sees the building.' },
    { t: 'Turning on multi-factor login for the firm\'s staff', a: 1, why: 'In the 2024 Snowflake cases, affected accounts lacked MFA.' },
    { t: 'Deciding whether a storage folder is public or private', a: 1, why: 'A wrong setting here is the classic cloud leak.' },
    { t: 'Replacing a failed hard disk', a: 0, why: 'Hardware is always the provider\'s job.' },
    { t: 'Removing the account of an employee who left', a: 1, why: 'Only the customer knows who has left.' }
  ]);
  // cost and yearly loss avoided, in ₹ thousand; illustrative numbers
  const fixes = [
    ['Make the customer-data folder private', 5, 400, 'Now: "Anyone with the link can view"'],
    ['Turn on MFA for all 25 staff', 40, 350, 'Now: password only'],
    ['Delete accounts of 6 ex-employees', 5, 90, 'Now: still active'],
    ['Give staff only the access they need', 60, 150, 'Now: everyone is an administrator'],
    ['Daily backup in a separate account', 100, 220, 'Now: no backup'],
    ['Alert when the monthly bill jumps', 5, 60, 'Now: off'],
    ['24-hour outside monitoring team', 300, 120, 'Now: none'],
    ['Second data centre in another country', 250, 40, 'Now: none']
  ];
  const BUDGET = 200, k = (n) => U2.rs(n * 1000);
  $('audit').innerHTML = fixes.map((f, i) => `<label class="check"><input type="checkbox" data-f="${i}"><span><strong>${f[0]}</strong><small>${f[3]}. Cost ${k(f[1])}; expected loss avoided ${k(f[2])} a year</small></span></label>`).join('');
  const draw = () => {
    const on = [...document.querySelectorAll('[data-f]:checked')].map((x) => fixes[+x.dataset.f]);
    const c = on.reduce((s, f) => s + f[1], 0), b = on.reduce((s, f) => s + f[2], 0), box = $('auditOut');
    const over = c > BUDGET;
    box.className = 'verdict ' + (over || b <= c ? 'pays' : 'notpays');
    box.innerHTML = `<span class="big">Net benefit: ${b < c ? '−' : ''}${k(Math.abs(b - c))}</span>Spent ${k(c)} of ${k(BUDGET)}; loss avoided ${k(b)}.${over ? ' <br>You are over budget. Remove something.' : ''}`;
  };
  $('audit').addEventListener('change', draw); draw();
})();
