// Keywords of "Organised Crime, Terrorism and the Media": cards on the lesson page, glossary table on the notes page.
(function () {
  const $ = (id) => document.getElementById(id);
  // [word, group, plain meaning, everyday comparison, technical meaning]
  const KW = [
    ["Organised crime", "Organised crime", "Repeated crime by a group for gain.", "A wedding caterer, not one home cook.", "Continuing unlawful activity by a group, using threats, corruption or other illegal means for material benefit."],
    ["Syndicate", "Organised crime", "The group that runs the crime.", "A company with secret departments.", "A criminal organisation whose members act together, as a gang or a network."],
    ["Extortion", "Organised crime", "Taking money by threat.", "\"Pay, or your shop will be damaged.\"", "Obtaining property by putting a person in fear of injury."],
    ["Mule account", "Organised crime", "A bank account used to pass on stolen money.", "A borrowed bag used to carry stolen goods.", "An account opened, rented or sold so that criminal money can be moved and hidden."],
    ["Transaction cost", "Organised crime", "The cost of making a deal, apart from the price.", "Time spent finding an honest tenant.", "The cost of searching, bargaining, checking and enforcing a contract."],
    ["Deadweight loss", "Organised crime", "Value that disappears and goes to nobody.", "Ice that melts before anyone can use it.", "The fall in total surplus caused by a tax, a monopoly or extortion."],
    ["Money laundering", "Organised crime", "Making dirty money look clean.", "Mixing stolen cash with a shop's daily sales.", "Hiding the criminal origin of money: placement, layering and integration."],
    ["Terrorism", "Terrorism", "Violence or threats used to spread fear for a political or ideological goal.", "Shouting \"Fire!\" in a full hall, but with real violence.", "Acts intended to frighten the public or force a government. There is no single definition that all countries accept."],
    ["Terror financing", "Terrorism", "Giving or collecting money for terrorism.", "Paying for fuel, knowing the car will be used in a crime.", "Providing or collecting funds, from a legal or illegal source, for terrorist use."],
    ["Direct cost", "Terrorism", "The damage you can see at once.", "The broken window.", "Loss of life, medical cost, and repair or replacement of property."],
    ["Indirect cost", "Terrorism", "The loss that follows later.", "Customers who stop coming to the shop.", "Lost income, investment and trade, and higher spending on insurance and security."],
    ["Displacement", "Terrorism", "Crime moves to an easier target.", "Water flows around a stone.", "Protection of one target changes the time, place or method of the crime."],
    ["Public good", "Terrorism", "Something all can use, and nobody can easily be kept out.", "A street light.", "A good that is non-rival and non-excludable, such as national defence."],
    ["Trial by media", "Crime and media", "News declares a person guilty before the court does.", "Class decides who the thief is before asking for proof.", "Publicity that may prejudice a fair trial or destroy the reputation of an accused person."],
    ["Availability heuristic", "Crime and media", "We think easily remembered things are more common.", "Fear of flying after seeing a crash on television.", "A mental shortcut that judges probability by how easily examples come to mind."],
    ["Copycat crime", "Crime and media", "A crime that imitates one seen in the media.", "Children repeating a film stunt.", "An offence influenced by the reported or fictional method of an earlier one."],
    ["Attention market", "Crime and media", "Media competes for your time and sells it to advertisers.", "A free show that is paid for by banners.", "A two-sided market that links audiences and advertisers."],
    ["Sensationalism", "Crime and media", "Making news more shocking to attract people.", "Too much spice to hide weak food.", "Choice of words, pictures or stories that raises emotion at the cost of accuracy or balance."]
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
