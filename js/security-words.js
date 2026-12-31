// Keywords of "Foundations of Cyber Security": cards on the lesson page, glossary table on the notes page.
(function () {
  const $ = (id) => document.getElementById(id);
  // [word, group, plain meaning, everyday comparison, technical meaning]
  const KW = [
    ['Asset', 'Security and risk', 'Anything of value that we want to protect.', 'The jewellery in a house.', 'Data, devices, software, services, people and reputation.'],
    ['Threat', 'Security and risk', 'Something that could cause harm.', 'A thief in the area.', 'A person or event that may use a weakness: a hacker, a mistake, a flood.'],
    ['Vulnerability', 'Security and risk', 'A weak point.', 'A broken lock.', 'A flaw in software, settings, process or people that a threat can use.'],
    ['Attack', 'Security and risk', 'An attempt to use a weak point on purpose.', 'The thief opens the door.', 'A deliberate action against an asset. The method used is often called an <em>exploit</em>.'],
    ['Harm', 'Security and risk', 'The damage that follows.', 'The laptop is gone.', 'Loss of money, data, time, trust or safety. Also called <em>impact</em>.'],
    ['Risk', 'Security and risk', 'How likely the harm is, and how large.', 'Rain chance × value of what gets wet.', 'Often measured as probability × loss.'],
    ['Control', 'Security and risk', 'An action or tool that reduces risk.', 'A new lock.', 'Preventive, detective, corrective or deterrent. Also called a <em>safeguard</em>.'],
    ['Confidentiality', 'Security and risk', 'Only the right people can see it.', 'A sealed envelope.', 'Protection from unauthorised disclosure.'],
    ['Integrity', 'Security and risk', 'It is correct and unchanged.', 'A cheque with no overwriting.', 'Protection from unauthorised or accidental modification.'],
    ['Availability', 'Security and risk', 'It works when you need it.', 'An ATM that has cash.', 'Timely and reliable access for authorised users.'],
    ['Defence in depth', 'Security and risk', 'Several layers of protection.', 'Gate, guard, door lock and safe.', 'Independent controls, so that one failure does not lead to full loss.'],
    ['Identification', 'Authentication', 'Saying who you are.', 'Telling your name at the gate.', 'Claiming an identity, for example with a user ID.'],
    ['Authentication', 'Authentication', 'Proving who you are.', 'Showing your ID card.', 'Checking a claim with something you know, have or are.'],
    ['MFA', 'Authentication', 'Using two or more different kinds of proof.', 'A bank locker that needs a key and a signature.', '<em>Multi-factor authentication</em>. The factors must be of different kinds.'],
    ['Brute force', 'Authentication', 'Trying every possible password.', 'Trying every number on a suitcase lock.', 'Average work is half of all possible combinations.'],
    ['Hash', 'Authentication', 'A scrambled fingerprint of a password that cannot easily be turned back.', 'You cannot get the fruit back from the juice.', 'Websites should store a slow, salted hash and never the password itself.'],
    ['Credential stuffing', 'Authentication', 'Trying leaked passwords on other websites.', 'Trying one found key on every door in the street.', 'Works because people reuse passwords.'],
    ['Passkey', 'Authentication', 'Logging in with your device, without a password.', 'A key that only fits the real door.', 'A private key stays on your device. It works only on the real website, so it resists phishing.'],
    ['Biometric', 'Authentication', 'Using your body as proof.', 'A friend recognises your face.', 'Fingerprint, face, iris or voice. It gives a match score, so errors are possible.'],
    ['Authorisation', 'Access control', 'Deciding what you may do.', 'The seating list for the exam.', 'Checking the permissions of an authenticated user.'],
    ['Least privilege', 'Access control', 'Only the access you need.', 'A hotel card for one room.', 'Users and programs get the minimum rights for the task.'],
    ['Separation of duties', 'Access control', 'Two people for one risky job.', 'Two signatures on a cheque.', 'Also called <em>maker-checker</em> in banks.'],
    ['Role', 'Access control', 'A job with a fixed set of rights.', 'A uniform that opens certain doors.', 'Used in role-based access control (RBAC).'],
    ['Audit log', 'Access control', 'A record of who did what and when.', 'The visitor register at the gate.', 'Supports accountability, detection and investigation.']
  ];
  if ($('kw')) {
    $('kw').innerHTML = KW.map((k, i) => (i === 0 || KW[i - 1][1] !== k[1] ? `${i ? '</div>' : ''}<h4 style="margin:14px 0 0">${k[1]}</h4><div class="kw-grid">` : '') + `<button type="button" data-k="${i}">${k[0]}</button>`).join('') + '</div>';
    const show = (i) => {
      document.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', +b.dataset.k === i));
      const k = KW[i];
      $('kwCard').innerHTML = `<h3>${k[0]}</h3><dl class="kv"><dt>In simple words</dt><dd><strong>${k[2]}</strong></dd><dt>Think of</dt><dd>${k[3]}</dd><dt>Technical</dt><dd>${k[4]}</dd></dl>`;
    };
    $('kw').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) show(+b.dataset.k); };
    show(0);
  }
  if ($('kwPrint')) $('kwPrint').innerHTML = '<tr><th>Word</th><th>Simple meaning</th><th>Technical meaning</th></tr>' + KW.map((k) => `<tr><td><strong>${k[0]}</strong></td><td>${k[2]}</td><td>${k[4]}</td></tr>`).join('');
})();
