const accounts = [
  ["0210", "Grundstuecke", "Aktiv"],
  ["0230", "Gebaeude", "Aktiv"],
  ["0310", "Technische Anlagen und Maschinen", "Aktiv"],
  ["0330", "Betriebs- und Geschaeftsausstattung (BGA)", "Aktiv"],
  ["0340", "Fuhrpark", "Aktiv"],
  ["1010", "Forderungen aus Lieferungen und Leistungen", "Aktiv"],
  ["1140", "Geleistete Anzahlungen auf Vorraete", "Aktiv"],
  ["1310", "Kreditinstitute (Bank)", "Aktiv"],
  ["1410", "Vorsteuer (19 %)", "Aktiv"],
  ["1430", "Einfuhrumsatzsteuer", "Aktiv"],
  ["1510", "Kasse", "Aktiv"],
  ["1610", "Privatentnahmen", "Privat"],
  ["1620", "Privateinlagen", "Privat"],
  ["1710", "Verbindlichkeiten aus Lieferungen und Leistungen", "Passiv"],
  ["1750", "Erhaltene Anzahlungen auf Bestellungen", "Passiv"],
  ["1810", "Umsatzsteuer (19 %)", "Passiv"],
  ["1910", "Verbindlichkeiten aus Steuern", "Passiv"],
  ["3010", "Wareneingang Warengruppe I", "Aufwand"],
  ["3020", "Warenbezugskosten Warengruppe I", "Aufwand"],
  ["3030", "Leihverpackungen Warengruppe I", "Aufwand"],
  ["3050", "Ruecksendungen an Lieferer Warengruppe I", "Minderung Einkauf"],
  ["3060", "Nachlaesse von Lieferern Warengruppe I", "Minderung Einkauf"],
  ["3070", "Liefererboni Warengruppe I", "Minderung Einkauf"],
  ["3080", "Liefererskonti Warengruppe I", "Minderung Einkauf"],
  ["3910", "Warenbestand Warengruppe I", "Bestand"],
  ["4220", "Kfz-Steuer", "Aufwand"],
  ["4230", "Grundsteuer", "Aufwand"],
  ["4240", "Sonstige Betriebsteuern", "Aufwand"],
  ["4260", "Versicherungen", "Aufwand"],
  ["4280", "Gebuehren und sonstige Abgaben", "Aufwand"],
  ["4610", "Verpackungsmaterial", "Aufwand"],
  ["4620", "Ausgangsfrachten", "Aufwand"],
  ["4630", "Gewaehrleistungen", "Aufwand"],
  ["4710", "Instandhaltung", "Aufwand"],
  ["4730", "Sonstige Betriebskosten", "Aufwand"],
  ["4810", "Buerobedarf", "Aufwand"],
  ["4820", "Porto- und Telekommunikationskosten", "Aufwand"],
  ["4840", "Rechts- und Beratungskosten", "Aufwand"],
  ["4860", "Kosten des Geldverkehrs", "Aufwand"],
  ["4910", "Abschreibungen auf Sachanlagen", "Aufwand"],
  ["8010", "Warenverkauf Warengruppe I", "Ertrag"],
  ["8050", "Ruecksendungen von Kunden Warengruppe I", "Erlosminderung"],
  ["8060", "Nachlaesse an Kunden Warengruppe I", "Erlosminderung"],
  ["8070", "Kundenboni Warengruppe I", "Erlosminderung"],
  ["8080", "Kundenskonti Warengruppe I", "Erlosminderung"],
  ["8710", "Sonstige Erloese - Entnahme von Waren", "Ertrag"],
  ["8730", "Mietertraege", "Ertrag"],
  ["8810", "Erloese aus innergemeinschaftlicher Lieferung", "Ertrag"],
  ["8820", "Erloese aus Warenausfuhr in Drittlaender", "Ertrag"],
  ["9100", "Eroeffnungsbilanzkonto", "Abschluss"],
  ["9200", "Warenabschlusskonto", "Abschluss"],
  ["9300", "Gewinn- und Verlustkonto", "Abschluss"],
  ["9400", "Schlussbilanzkonto", "Abschluss"]
];

const state = {
  taskNumber: 0,
  currentTask: null,
  mode: "random",
  activePractice: "basic",
  lessonIndex: 0,
  stats: {
    checked: 0,
    right: 0,
    wrong: 0
  }
};

const els = {
  taskMeta: document.querySelector("#taskMeta"),
  taskText: document.querySelector("#taskText"),
  hintBox: document.querySelector("#hintBox"),
  accountTemplate: document.querySelector("#accountInputTemplate"),
  amountTemplate: document.querySelector("#amountInputTemplate"),
  accountOptions: document.querySelector("#accountOptions"),
  debitLines: document.querySelector("#debitLines"),
  creditLines: document.querySelector("#creditLines"),
  debitAmounts: document.querySelector("#debitAmounts"),
  creditAmounts: document.querySelector("#creditAmounts"),
  checkButton: document.querySelector("#checkButton"),
  nextButton: document.querySelector("#nextButton"),
  lessonButton: document.querySelector("#lessonButton"),
  solutionButton: document.querySelector("#solutionButton"),
  hintButton: document.querySelector("#hintButton"),
  practiceButtons: [...document.querySelectorAll("[data-practice]")],
  feedback: document.querySelector("#feedback"),
  taskCount: document.querySelector("#taskCount"),
  rightCount: document.querySelector("#rightCount"),
  wrongCount: document.querySelector("#wrongCount")
};

const randomTaskTemplates = [
  randomCashPurchase,
  randomCreditPurchase,
  randomCreditSale,
  randomBankSale,
  randomCustomerPayment,
  randomSupplierPayment,
  randomPurchaseReturn,
  randomSupplierDiscount,
  randomSupplierBonus,
  randomSupplierSkonto,
  randomCustomerReturn,
  randomCustomerDiscount,
  randomCustomerBonus,
  randomCustomerSkonto,
  randomIncomingFreight,
  randomOutgoingFreight,
  randomPackagingInvoice,
  randomOfficeSupplies,
  randomEquipmentPurchase,
  randomInsurancePayment,
  randomTaxPayment,
  randomBankFee,
  randomPrivateWithdrawal,
  randomPrivateDeposit,
  randomRentRevenue,
  randomExportSale,
  randomExpenseClosing,
  randomRevenueClosing
];

const practiceTemplates = {
  basic: [
    randomCashPurchase,
    randomCreditPurchase,
    randomCreditSale,
    randomBankSale,
    randomCustomerPayment,
    randomSupplierPayment,
    randomOfficeSupplies,
    randomEquipmentPurchase
  ],
  "purchase-specials": [
    randomCreditPurchase,
    randomCashPurchase,
    randomIncomingFreight,
    randomPurchaseReturn,
    randomSupplierDiscount,
    randomSupplierBonus,
    randomSupplierSkonto
  ],
  "purchase-goods": [randomCreditPurchase, randomCashPurchase],
  "purchase-freight": [randomIncomingFreight],
  "purchase-returns": [randomPurchaseReturn],
  "purchase-discounts": [randomSupplierDiscount],
  "purchase-boni": [randomSupplierBonus],
  "purchase-skonto": [randomSupplierSkonto],
  "sales-specials": [
    randomCreditSale,
    randomBankSale,
    randomCustomerReturn,
    randomCustomerDiscount,
    randomCustomerBonus,
    randomCustomerSkonto
  ],
  "sales-goods": [randomCreditSale, randomBankSale],
  "sales-returns": [randomCustomerReturn],
  "sales-discounts": [randomCustomerDiscount],
  "sales-boni": [randomCustomerBonus],
  "sales-skonto": [randomCustomerSkonto],
  "private-withdrawals": [randomPrivateWithdrawal],
  "private-deposits": [randomPrivateDeposit]
};

const practiceLabels = {
  basic: "Grundfälle",
  "purchase-specials": "Sonderfälle Einkauf",
  "purchase-goods": "Wareneinkauf",
  "purchase-freight": "Warenbezugskosten",
  "purchase-returns": "Rücksendungen an Lieferer",
  "purchase-discounts": "Nachlässe von Lieferern",
  "purchase-boni": "Liefererboni",
  "purchase-skonto": "Liefererskonti",
  "sales-specials": "Sonderfälle Verkauf",
  "sales-goods": "Warenverkauf",
  "sales-returns": "Rücksendungen von Kunden",
  "sales-discounts": "Nachlässe an Kunden",
  "sales-boni": "Kundenboni",
  "sales-skonto": "Kundenskonti",
  "private-withdrawals": "Privatentnahmen",
  "private-deposits": "Privateinlagen"
};

const lessonPath = [
  { create: lessonCashPurchase },
  { create: lessonCreditPurchase },
  { create: lessonIncomingFreight },
  { create: lessonPurchaseReturn },
  { create: lessonSupplierDiscount },
  { create: lessonCreditSale },
  { create: lessonBankSale },
  { create: lessonCustomerReturn },
  { create: lessonCustomerDiscount },
  { create: lessonSupplierPayment },
  { create: lessonCustomerPayment },
  { create: lessonExportSale },
  { create: lessonExpenseInvoice },
  { create: lessonAssetPurchase },
  { create: lessonExpenseClosing },
  { create: lessonRevenueClosing }
];

function line(side, account, amount) {
  return { side, account, amount };
}

function init() {
  renderAccountOptions();
  bindEvents();
  showNextTask();
  updateStats();
}

function bindEvents() {
  els.checkButton.addEventListener("click", checkAnswer);
  els.nextButton.addEventListener("click", showNextTask);
  els.lessonButton.addEventListener("click", startLessonPath);
  els.solutionButton.addEventListener("click", showSolution);
  els.hintButton.addEventListener("click", toggleHint);
  els.practiceButtons.forEach((button) => button.addEventListener("click", selectPractice));
}

function showNextTask() {
  if (state.mode === "lesson") {
    showLessonTask();
    return;
  }

  state.taskNumber += 1;
  state.currentTask = createRandomTask();
  els.taskMeta.textContent = `${practiceLabels[state.activePractice]} - Aufgabe ${state.taskNumber}`;
  els.taskText.textContent = state.currentTask.text;
  els.hintBox.hidden = true;
  els.hintBox.textContent = state.currentTask.hint;
  resetBookingLines();
  hideFeedback();
}

function startLessonPath() {
  state.mode = "lesson";
  state.lessonIndex = 0;
  state.taskNumber = 0;
  els.nextButton.textContent = "Naechster Schritt";
  els.lessonButton.textContent = "Lernweg neu starten";
  showLessonTask();
}

function selectPractice(event) {
  state.mode = "random";
  state.activePractice = event.currentTarget.dataset.practice;
  state.taskNumber = 0;
  state.lessonIndex = 0;
  els.nextButton.textContent = "Neue Aufgabe";
  els.practiceButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.practice === state.activePractice);
  });
  showNextTask();
}

function showLessonTask() {
  if (state.lessonIndex >= lessonPath.length) {
    state.lessonIndex = 0;
    state.taskNumber = 0;
  }

  const lesson = lessonPath[state.lessonIndex % lessonPath.length];
  state.lessonIndex += 1;
  state.taskNumber += 1;
  state.currentTask = {
    ...lesson.create(),
    id: `lesson-${state.lessonIndex}`
  };
  els.taskMeta.textContent = `Lernweg ${state.lessonIndex} von ${lessonPath.length}`;
  els.taskText.textContent = state.currentTask.text;
  els.hintBox.hidden = true;
  els.hintBox.textContent = state.currentTask.hint;
  resetBookingLines();
  hideFeedback();
}

function createRandomTask() {
  const templates = practiceTemplates[state.activePractice] || randomTaskTemplates;
  const task = pick(templates)();
  return {
    ...task,
    id: `task-${Date.now()}-${Math.random().toString(16).slice(2)}`
  };
}

function resetBookingLines() {
  els.debitLines.innerHTML = "";
  els.creditLines.innerHTML = "";
  els.debitAmounts.innerHTML = "";
  els.creditAmounts.innerHTML = "";

  const debitCount = state.currentTask?.solution.filter((entry) => entry.side === "debit").length || 0;
  const creditCount = state.currentTask?.solution.filter((entry) => entry.side === "credit").length || 0;
  const lineCount = Math.max(2, debitCount, creditCount);

  for (let i = 0; i < lineCount; i += 1) {
    addAccountInput(els.debitLines);
    addAccountInput(els.creditLines);
    addAmountInput(els.debitAmounts);
    addAmountInput(els.creditAmounts);
  }
}

function addAccountInput(container, value = "") {
  const input = els.accountTemplate.content.firstElementChild.cloneNode(true);
  input.value = value;
  container.appendChild(input);
}

function addAmountInput(container, value = "") {
  const field = els.amountTemplate.content.firstElementChild.cloneNode(true);
  field.querySelector("input").value = value;
  container.appendChild(field);
}

function renderAccountOptions() {
  els.accountOptions.innerHTML = accounts
    .map(([code, name, type]) => `<option value="${code} ${name}" label="${type}"></option>`)
    .join("");
}

function checkAnswer() {
  const errors = validateLines(readEntryRows(), state.currentTask.solution);
  state.stats.checked += 1;

  if (errors.length === 0) {
    state.stats.right += 1;
    updateStats();
    showFeedback("Richtig", "Der Buchungssatz stimmt.", "ok");
    return;
  }

  state.stats.wrong += 1;
  updateStats();
  showFeedback("Noch nicht richtig", errors.join(" "), "error");
}

function validateLines(userLines, solution) {
  const errors = [];
  const filled = userLines.filter((entry) => entry.account || entry.amount);
  const normalizedUser = filled.map(normalizeEntry);
  const normalizedSolution = solution.map(normalizeEntry);

  if (filled.length !== solution.length) {
    errors.push(`Es werden ${solution.length} Buchungszeilen erwartet.`);
  }

  const userDebit = sumBySide(normalizedUser, "debit");
  const userCredit = sumBySide(normalizedUser, "credit");
  if (Math.abs(userDebit - userCredit) > 0.005) {
    errors.push(`Soll (${formatAmount(userDebit)}) und Haben (${formatAmount(userCredit)}) sind nicht ausgeglichen.`);
  }

  normalizedSolution.forEach((expected) => {
    const match = normalizedUser.find((entry) => (
      entry.side === expected.side &&
      entry.account === expected.account &&
      Math.abs(entry.amount - expected.amount) < 0.005
    ));

    if (!match) {
      const side = expected.side === "debit" ? "Soll" : "Haben";
      errors.push(`${side}: ${accountLabel(expected.account)} mit ${formatAmount(expected.amount)} EUR fehlt oder ist falsch.`);
    }
  });

  const unknownAccounts = normalizedUser.filter((entry) => entry.account && !findAccount(entry.account));
  if (unknownAccounts.length > 0) {
    errors.push("Mindestens eine Kontonummer ist nicht im GKR-Kontenplan enthalten.");
  }

  return errors;
}

function readEntryRows() {
  return [
    ...readSideRows("debit", els.debitLines, els.debitAmounts),
    ...readSideRows("credit", els.creditLines, els.creditAmounts)
  ];
}

function readSideRows(side, accountContainer, amountContainer) {
  const accountInputs = [...accountContainer.querySelectorAll(".account-input")];
  const amountInputs = [...amountContainer.querySelectorAll(".amount-input")];

  return accountInputs.map((accountInput, index) => ({
    side,
    account: extractAccountCode(accountInput.value),
    amount: parseAmount(amountInputs[index]?.value)
  }));
}

function normalizeEntry(entry) {
  return {
    side: entry.side,
    account: extractAccountCode(entry.account),
    amount: Number(entry.amount || 0)
  };
}

function showSolution() {
  resetBookingLines();
  fillSolutionSide("debit", state.currentTask.solution.filter((entry) => entry.side === "debit"));
  fillSolutionSide("credit", state.currentTask.solution.filter((entry) => entry.side === "credit"));
  showFeedback("Loesung", solutionMarkup(state.currentTask.solution), "ok", true);
}

function fillSolutionSide(side, entries) {
  const accountInputs = [...(side === "debit" ? els.debitLines : els.creditLines).querySelectorAll(".account-input")];
  const amountInputs = [...(side === "debit" ? els.debitAmounts : els.creditAmounts).querySelectorAll(".amount-input")];

  entries.forEach((entry, index) => {
    accountInputs[index].value = accountLabel(entry.account);
    amountInputs[index].value = formatAmount(entry.amount);
  });
}

function solutionMarkup(solution) {
  const items = solution.map((entry) => {
    const side = entry.side === "debit" ? "Soll" : "Haben";
    return `<li>${side}: ${accountLabel(entry.account)} - ${formatAmount(entry.amount)} EUR</li>`;
  }).join("");
  return `<ol class="solution-lines">${items}</ol>`;
}

function showFeedback(title, body, type, isHtml = false) {
  els.feedback.className = `feedback show ${type}`;
  els.feedback.innerHTML = `<h3>${title}</h3>${isHtml ? body : `<p>${body}</p>`}`;
}

function hideFeedback() {
  els.feedback.className = "feedback";
  els.feedback.innerHTML = "";
}

function toggleHint() {
  els.hintBox.hidden = !els.hintBox.hidden;
}

function updateStats() {
  els.taskCount.textContent = state.stats.checked;
  els.rightCount.textContent = state.stats.right;
  els.wrongCount.textContent = state.stats.wrong;
}

function taxableAmount(net) {
  const tax = vat(net);
  const gross = money(net + tax);
  const showGross = Math.random() < 0.5;
  return {
    net,
    tax,
    gross,
    phrase: showGross
      ? `${formatAmount(gross)} EUR brutto inklusive 19 % Umsatzsteuer`
      : `${formatAmount(net)} EUR netto zuzueglich 19 % Umsatzsteuer`
  };
}

function fixedTaxableAmount(net, mode = "net") {
  const tax = vat(net);
  const gross = money(net + tax);
  return {
    net,
    tax,
    gross,
    phrase: mode === "gross"
      ? `${formatAmount(gross)} EUR brutto inklusive 19 % Umsatzsteuer`
      : `${formatAmount(net)} EUR netto zuzueglich 19 % Umsatzsteuer`
  };
}

function lessonCashPurchase() {
  const amount = fixedTaxableAmount(1200, "net");
  return {
    text: `Barkauf von Handelswaren der Warengruppe I: ${amount.phrase}.`,
    hint: "Lernschritt: Wareneinkauf gegen Kasse. Wareneingang und Vorsteuer stehen im Soll, die Kasse nimmt im Haben ab.",
    solution: [
      line("debit", "3010", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1510", amount.gross)
    ]
  };
}

function lessonCreditPurchase() {
  const amount = fixedTaxableAmount(2400, "net");
  return {
    text: `Eingangsrechnung ueber Handelswaren der Warengruppe I auf Ziel: ${amount.phrase}.`,
    hint: "Lernschritt: Wareneinkauf auf Ziel. Wareneingang und Vorsteuer stehen im Soll, Verbindlichkeiten im Haben.",
    solution: [
      line("debit", "3010", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function lessonIncomingFreight() {
  const amount = fixedTaxableAmount(180, "net");
  return {
    text: `Speditionsrechnung fuer den Transport eingekaufter Handelswaren: ${amount.phrase}.`,
    hint: "Lernschritt: Bezugskosten. Transportkosten fuer den Einkauf werden auf Warenbezugskosten gebucht.",
    solution: [
      line("debit", "3020", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function lessonPurchaseReturn() {
  const amount = fixedTaxableAmount(500, "net");
  return {
    text: `Wir senden mangelhafte Handelswaren an den Lieferer zurueck. Die Gutschrift betraegt ${amount.phrase}.`,
    hint: "Lernschritt: Ruecksendung an Lieferer. Die Verbindlichkeit sinkt im Soll, Ruecksendungen und Vorsteuerkorrektur stehen im Haben.",
    solution: [
      line("debit", "1710", amount.gross),
      line("credit", "3050", amount.net),
      line("credit", "1410", amount.tax)
    ]
  };
}

function lessonSupplierDiscount() {
  const amount = fixedTaxableAmount(120, "net");
  return {
    text: `Ein Lieferer gewaehrt uns wegen eines Mangels einen Preisnachlass: ${amount.phrase}.`,
    hint: "Lernschritt: Nachlass von Lieferern. Die Verbindlichkeit sinkt, zugleich werden Einkaufsminderung und Vorsteuer berichtigt.",
    solution: [
      line("debit", "1710", amount.gross),
      line("credit", "3060", amount.net),
      line("credit", "1410", amount.tax)
    ]
  };
}

function lessonCreditSale() {
  const amount = fixedTaxableAmount(3600, "net");
  return {
    text: `Ausgangsrechnung ueber Handelswaren der Warengruppe I auf Ziel: ${amount.phrase}.`,
    hint: "Lernschritt: Warenverkauf auf Ziel. Forderungen stehen im Soll, Warenverkauf und Umsatzsteuer im Haben.",
    solution: [
      line("debit", "1010", amount.gross),
      line("credit", "8010", amount.net),
      line("credit", "1810", amount.tax)
    ]
  };
}

function lessonBankSale() {
  const amount = fixedTaxableAmount(1800, "gross");
  return {
    text: `Verkauf von Handelswaren gegen sofortige Bankueberweisung: ${amount.phrase}.`,
    hint: "Lernschritt: Sofortiger Zahlungseingang. Die Bank nimmt im Soll zu, Warenverkauf und Umsatzsteuer stehen im Haben.",
    solution: [
      line("debit", "1310", amount.gross),
      line("credit", "8010", amount.net),
      line("credit", "1810", amount.tax)
    ]
  };
}

function lessonCustomerReturn() {
  const amount = fixedTaxableAmount(700, "net");
  return {
    text: `Ein Kunde sendet Handelswaren zurueck. Wir schreiben ihm ${amount.phrase} gut.`,
    hint: "Lernschritt: Kundenruecksendung. Die Erloesminderung und die Umsatzsteuerkorrektur stehen im Soll, Forderungen sinken im Haben.",
    solution: [
      line("debit", "8050", amount.net),
      line("debit", "1810", amount.tax),
      line("credit", "1010", amount.gross)
    ]
  };
}

function lessonCustomerDiscount() {
  const amount = fixedTaxableAmount(90, "net");
  return {
    text: `Wir gewaehren einem Kunden nachtraeglich einen Preisnachlass: ${amount.phrase}.`,
    hint: "Lernschritt: Nachlass an Kunden. Der Erlos wird gemindert und die Umsatzsteuer berichtigt.",
    solution: [
      line("debit", "8060", amount.net),
      line("debit", "1810", amount.tax),
      line("credit", "1010", amount.gross)
    ]
  };
}

function lessonSupplierPayment() {
  const amount = 1785;
  return {
    text: `Eine offene Lieferantenrechnung wird per Bankueberweisung bezahlt: ${formatAmount(amount)} EUR. Es erfolgt keine erneute Umsatzsteuerbuchung.`,
    hint: "Lernschritt: Zahlung einer Verbindlichkeit. Die Verbindlichkeit sinkt im Soll, die Bank im Haben.",
    solution: [
      line("debit", "1710", amount),
      line("credit", "1310", amount)
    ]
  };
}

function lessonCustomerPayment() {
  const amount = 2975;
  return {
    text: `Ein Kunde ueberweist eine offene Ausgangsrechnung: ${formatAmount(amount)} EUR. Es erfolgt keine erneute Umsatzsteuerbuchung.`,
    hint: "Lernschritt: Zahlung einer Forderung. Die Bank nimmt im Soll zu, die Forderung wird im Haben ausgeglichen.",
    solution: [
      line("debit", "1310", amount),
      line("credit", "1010", amount)
    ]
  };
}

function lessonExportSale() {
  const amount = 4200;
  return {
    text: `Ausfuhrlieferung in ein Drittland gegen Bankueberweisung: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Lernschritt: Ausfuhr. Bei steuerfreier Warenausfuhr steht die Bank im Soll und 8820 im Haben.",
    solution: [
      line("debit", "1310", amount),
      line("credit", "8820", amount)
    ]
  };
}

function lessonExpenseInvoice() {
  const amount = fixedTaxableAmount(260, "net");
  return {
    text: `Eingangsrechnung fuer Buerobedarf: ${amount.phrase}.`,
    hint: "Lernschritt: Kostenarten. Buerobedarf und Vorsteuer stehen im Soll, Verbindlichkeiten im Haben.",
    solution: [
      line("debit", "4810", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function lessonAssetPurchase() {
  const amount = fixedTaxableAmount(2400, "net");
  return {
    text: `Kauf von Betriebs- und Geschaeftsausstattung gegen Bankueberweisung: ${amount.phrase}.`,
    hint: "Lernschritt: Anlagekauf. BGA und Vorsteuer stehen im Soll, die Bank nimmt im Haben ab.",
    solution: [
      line("debit", "0330", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1310", amount.gross)
    ]
  };
}

function lessonExpenseClosing() {
  const amount = 6800;
  return {
    text: `Das Konto Wareneingang Warengruppe I weist am Jahresende einen Sollsaldo von ${formatAmount(amount)} EUR auf und wird abgeschlossen. Keine Umsatzsteuer.`,
    hint: "Lernschritt: Aufwandsabschluss. Aufwandskonten werden ueber das Gewinn- und Verlustkonto abgeschlossen.",
    solution: [
      line("debit", "9300", amount),
      line("credit", "3010", amount)
    ]
  };
}

function lessonRevenueClosing() {
  const amount = 9400;
  return {
    text: `Das Konto Warenverkauf Warengruppe I weist am Jahresende einen Habensaldo von ${formatAmount(amount)} EUR auf und wird abgeschlossen. Keine Umsatzsteuer.`,
    hint: "Lernschritt: Ertragsabschluss. Ertragskonten werden im Soll abgeschlossen, das GuV-Konto steht im Haben.",
    solution: [
      line("debit", "8010", amount),
      line("credit", "9300", amount)
    ]
  };
}

function randomCashPurchase() {
  const amount = taxableAmount(randomAmount(250, 3800, 10));
  return {
    text: `Barkauf von Handelswaren der Warengruppe I: ${amount.phrase}.`,
    hint: "Wareneingang und Vorsteuer stehen im Soll. Die Kasse steht im Haben.",
    solution: [
      line("debit", "3010", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1510", amount.gross)
    ]
  };
}

function randomCreditPurchase() {
  const amount = taxableAmount(randomAmount(600, 9200, 50));
  return {
    text: `Eingangsrechnung ueber Handelswaren der Warengruppe I: ${amount.phrase}.`,
    hint: "Wareneingang und Vorsteuer stehen im Soll. Bei Kauf auf Ziel entstehen Verbindlichkeiten im Haben.",
    solution: [
      line("debit", "3010", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function randomCreditSale() {
  const amount = taxableAmount(randomAmount(900, 12500, 50));
  return {
    text: `Ausgangsrechnung ueber Handelswaren der Warengruppe I: ${amount.phrase}.`,
    hint: "Beim Verkauf auf Ziel entstehen Forderungen im Soll. Warenverkauf und Umsatzsteuer stehen im Haben.",
    solution: [
      line("debit", "1010", amount.gross),
      line("credit", "8010", amount.net),
      line("credit", "1810", amount.tax)
    ]
  };
}

function randomBankSale() {
  const amount = taxableAmount(randomAmount(400, 6800, 50));
  return {
    text: `Verkauf von Handelswaren gegen sofortige Bankueberweisung: ${amount.phrase}.`,
    hint: "Die Bank nimmt im Soll zu. Warenverkauf und Umsatzsteuer stehen im Haben.",
    solution: [
      line("debit", "1310", amount.gross),
      line("credit", "8010", amount.net),
      line("credit", "1810", amount.tax)
    ]
  };
}

function randomCustomerPayment() {
  const amount = randomAmount(400, 9500, 10);
  return {
    text: `Ein Kunde ueberweist eine offene Rechnung ueber ${formatAmount(amount)} EUR auf das Bankkonto. Es erfolgt keine erneute Umsatzsteuerbuchung.`,
    hint: "Die Bank nimmt im Soll zu. Forderungen nehmen im Haben ab.",
    solution: [
      line("debit", "1310", amount),
      line("credit", "1010", amount)
    ]
  };
}

function randomSupplierPayment() {
  const amount = randomAmount(350, 7800, 10);
  return {
    text: `Eine offene Lieferantenrechnung ueber ${formatAmount(amount)} EUR wird per Bank ueberwiesen. Es erfolgt keine erneute Umsatzsteuerbuchung.`,
    hint: "Die Verbindlichkeit sinkt im Soll. Das Bankkonto sinkt im Haben.",
    solution: [
      line("debit", "1710", amount),
      line("credit", "1310", amount)
    ]
  };
}

function randomPurchaseReturn() {
  const amount = taxableAmount(randomAmount(120, 1800, 10));
  return {
    text: `Wir senden mangelhafte Handelswaren an den Lieferer zurueck. Die Gutschrift lautet ueber ${amount.phrase}.`,
    hint: "Verbindlichkeiten sinken im Soll. Ruecksendungen an Lieferer und die Vorsteuerkorrektur stehen im Haben.",
    solution: [
      line("debit", "1710", amount.gross),
      line("credit", "3050", amount.net),
      line("credit", "1410", amount.tax)
    ]
  };
}

function randomSupplierDiscount() {
  const amount = taxableAmount(randomAmount(40, 650, 10));
  return {
    text: `Der Lieferer gewaehrt uns einen Preisnachlass: ${amount.phrase}.`,
    hint: "Die Verbindlichkeit sinkt. Nachlaesse von Lieferern und Vorsteuer werden im Haben berichtigt.",
    solution: [
      line("debit", "1710", amount.gross),
      line("credit", "3060", amount.net),
      line("credit", "1410", amount.tax)
    ]
  };
}

function randomSupplierBonus() {
  const amount = taxableAmount(randomAmount(40, 650, 10));
  return {
    text: `Der Lieferer gewaehrt uns nachtraeglich einen Bonus: ${amount.phrase}.`,
    hint: "Die Verbindlichkeit sinkt. Liefererboni und Vorsteuer werden im Haben berichtigt.",
    solution: [
      line("debit", "1710", amount.gross),
      line("credit", "3070", amount.net),
      line("credit", "1410", amount.tax)
    ]
  };
}

function randomSupplierSkonto() {
  const invoiceGross = randomAmount(1200, 7800, 100);
  const skontoPercent = pick([2, 3]);
  const skontoGross = money(invoiceGross * skontoPercent / 100);
  const skontoNet = money(skontoGross / 1.19);
  const skontoTax = money(skontoGross - skontoNet);
  const bankPayment = money(invoiceGross - skontoGross);
  return {
    text: `Eine offene Lieferantenrechnung ueber ${formatAmount(invoiceGross)} EUR brutto wird per Bank bezahlt. Wir ziehen ${skontoPercent} % Skonto ab.`,
    hint: "Bei Liefererskonto wird die volle Verbindlichkeit im Soll ausgebucht. Im Haben stehen Bankzahlung, Liefererskonti und die Vorsteuerkorrektur.",
    solution: [
      line("debit", "1710", invoiceGross),
      line("credit", "1310", bankPayment),
      line("credit", "3080", skontoNet),
      line("credit", "1410", skontoTax)
    ]
  };
}

function randomCustomerReturn() {
  const amount = taxableAmount(randomAmount(120, 2100, 10));
  return {
    text: `Ein Kunde sendet Handelswaren zurueck. Unsere Gutschrift betraegt ${amount.phrase}.`,
    hint: "Ruecksendungen von Kunden und Umsatzsteuerkorrektur stehen im Soll. Forderungen sinken im Haben.",
    solution: [
      line("debit", "8050", amount.net),
      line("debit", "1810", amount.tax),
      line("credit", "1010", amount.gross)
    ]
  };
}

function randomCustomerDiscount() {
  const amount = taxableAmount(randomAmount(40, 720, 10));
  return {
    text: `Wir gewaehren einem Kunden einen Preisnachlass: ${amount.phrase}.`,
    hint: "Nachlaesse an Kunden und Umsatzsteuerkorrektur stehen im Soll. Forderungen sinken im Haben.",
    solution: [
      line("debit", "8060", amount.net),
      line("debit", "1810", amount.tax),
      line("credit", "1010", amount.gross)
    ]
  };
}

function randomCustomerBonus() {
  const amount = taxableAmount(randomAmount(40, 720, 10));
  return {
    text: `Wir gewaehren einem Kunden nachtraeglich einen Bonus: ${amount.phrase}.`,
    hint: "Kundenboni und Umsatzsteuerkorrektur stehen im Soll. Forderungen sinken im Haben.",
    solution: [
      line("debit", "8070", amount.net),
      line("debit", "1810", amount.tax),
      line("credit", "1010", amount.gross)
    ]
  };
}

function randomCustomerSkonto() {
  const invoiceGross = randomAmount(1200, 9800, 100);
  const skontoPercent = pick([2, 3]);
  const skontoGross = money(invoiceGross * skontoPercent / 100);
  const skontoNet = money(skontoGross / 1.19);
  const skontoTax = money(skontoGross - skontoNet);
  const bankReceipt = money(invoiceGross - skontoGross);
  return {
    text: `Ein Kunde bezahlt eine offene Rechnung ueber ${formatAmount(invoiceGross)} EUR brutto per Bank und zieht ${skontoPercent} % Skonto ab.`,
    hint: "Bei Kundenskonto stehen Bankeingang, Kundenskonti und Umsatzsteuerkorrektur im Soll. Die volle Forderung wird im Haben ausgebucht.",
    solution: [
      line("debit", "1310", bankReceipt),
      line("debit", "8080", skontoNet),
      line("debit", "1810", skontoTax),
      line("credit", "1010", invoiceGross)
    ]
  };
}

function randomIncomingFreight() {
  const amount = taxableAmount(randomAmount(80, 950, 10));
  return {
    text: `Speditionsrechnung fuer den Transport eingekaufter Handelswaren: ${amount.phrase}.`,
    hint: "Bezugskosten werden im GKR auf Warenbezugskosten gebucht. Die Vorsteuer steht im Soll.",
    solution: [
      line("debit", "3020", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function randomOutgoingFreight() {
  const amount = taxableAmount(randomAmount(90, 1200, 10));
  return {
    text: `Rechnung fuer Ausgangsfrachten an Kunden: ${amount.phrase}.`,
    hint: "Ausgangsfrachten sind Kosten der Warenabgabe. Die Vorsteuer steht im Soll.",
    solution: [
      line("debit", "4620", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function randomPackagingInvoice() {
  const amount = taxableAmount(randomAmount(70, 860, 10));
  return {
    text: `Eingangsrechnung fuer Verpackungsmaterial: ${amount.phrase}.`,
    hint: "Verpackungsmaterial und Vorsteuer stehen im Soll. Verbindlichkeiten stehen im Haben.",
    solution: [
      line("debit", "4610", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function randomOfficeSupplies() {
  const amount = taxableAmount(randomAmount(80, 950, 10));
  return {
    text: `Eingangsrechnung fuer Buerobedarf: ${amount.phrase}.`,
    hint: "Buerobedarf und Vorsteuer stehen im Soll. Verbindlichkeiten stehen im Haben.",
    solution: [
      line("debit", "4810", amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1710", amount.gross)
    ]
  };
}

function randomEquipmentPurchase() {
  const asset = pick(["0310", "0330", "0340"]);
  const amount = taxableAmount(randomAmount(450, 4800, 50));
  return {
    text: `Kauf von ${accountName(asset)} per Bankueberweisung: ${amount.phrase}.`,
    hint: "Das Anlagegut und die Vorsteuer stehen im Soll. Die Bank steht im Haben.",
    solution: [
      line("debit", asset, amount.net),
      line("debit", "1410", amount.tax),
      line("credit", "1310", amount.gross)
    ]
  };
}

function randomInsurancePayment() {
  const amount = randomAmount(420, 2400, 10);
  return {
    text: `Die betriebliche Versicherung wird per Bank ueberwiesen: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Versicherungen sind Aufwand. Das Bankkonto nimmt im Haben ab.",
    solution: [
      line("debit", "4260", amount),
      line("credit", "1310", amount)
    ]
  };
}

function randomTaxPayment() {
  const account = pick(["4220", "4230", "4240"]);
  const amount = randomAmount(120, 1800, 10);
  return {
    text: `${accountName(account)} wird per Bank ueberwiesen: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Die Steuer ist Aufwand. Das Bankkonto nimmt im Haben ab.",
    solution: [
      line("debit", account, amount),
      line("credit", "1310", amount)
    ]
  };
}

function randomBankFee() {
  const amount = randomAmount(15, 260, 5);
  return {
    text: `Die Bank belastet Kosten des Geldverkehrs: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Kosten des Geldverkehrs stehen im Soll, die Bank im Haben.",
    solution: [
      line("debit", "4860", amount),
      line("credit", "1310", amount)
    ]
  };
}

function randomPrivateWithdrawal() {
  const kind = pick(["cash", "bank", "goods"]);

  if (kind === "cash") {
    const amount = randomAmount(100, 1800, 50);
    return {
      text: `Der Unternehmer entnimmt Bargeld aus der Kasse fuer private Zwecke: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
      hint: "Privatentnahmen stehen im Soll. Die Kasse nimmt im Haben ab.",
      solution: [
        line("debit", "1610", amount),
        line("credit", "1510", amount)
      ]
    };
  }

  if (kind === "bank") {
    const amount = randomAmount(250, 2600, 50);
    return {
      text: `Der Unternehmer ueberweist Geld vom betrieblichen Bankkonto auf sein Privatkonto: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
      hint: "Privatentnahmen stehen im Soll. Das Bankkonto nimmt im Haben ab.",
      solution: [
        line("debit", "1610", amount),
        line("credit", "1310", amount)
      ]
    };
  }

  const amount = taxableAmount(randomAmount(120, 1400, 20));
  return {
    text: `Der Unternehmer entnimmt Handelswaren der Warengruppe I fuer private Zwecke: ${amount.phrase}. Die Warenentnahme ist wie ein sonstiger Erloes zu behandeln.`,
    hint: "Bei einer Warenentnahme wird privat belastet. Die Entnahme von Waren ist ein sonstiger Erloes und steht mit der Umsatzsteuer im Haben.",
    solution: [
      line("debit", "1610", amount.gross),
      line("credit", "8710", amount.net),
      line("credit", "1810", amount.tax)
    ]
  };
}

function randomPrivateDeposit() {
  const account = pick(["1310", "1510"]);
  const amount = randomAmount(200, 3200, 50);
  const place = account === "1310" ? "auf das betriebliche Bankkonto" : "in die betriebliche Kasse";
  return {
    text: `Der Unternehmer legt privates Geld ${place} ein: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Das betroffene Finanzkonto nimmt im Soll zu. Privateinlagen stehen im Haben.",
    solution: [
      line("debit", account, amount),
      line("credit", "1620", amount)
    ]
  };
}

function randomRentRevenue() {
  const amount = randomAmount(350, 2400, 50);
  return {
    text: `Mietertraege fuer ueberlassene Lagerflaeche werden dem Bankkonto gutgeschrieben: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Die Bank nimmt im Soll zu. Mietertraege stehen im Haben.",
    solution: [
      line("debit", "1310", amount),
      line("credit", "8730", amount)
    ]
  };
}

function randomExportSale() {
  const account = pick(["8810", "8820"]);
  const amount = randomAmount(900, 9800, 100);
  return {
    text: `${accountName(account)} gegen Bankueberweisung: ${formatAmount(amount)} EUR. Keine Umsatzsteuer.`,
    hint: "Bei diesem Exportfall wird keine Umsatzsteuer gebucht. Bank im Soll, Exporterloes im Haben.",
    solution: [
      line("debit", "1310", amount),
      line("credit", account, amount)
    ]
  };
}

function randomExpenseClosing() {
  const account = pick(["3010", "3020", "4610", "4620", "4810", "4860", "4910"]);
  const amount = randomAmount(300, 8500, 50);
  return {
    text: `Das Konto ${accountName(account)} weist am Jahresende einen Sollsaldo von ${formatAmount(amount)} EUR auf und wird abgeschlossen. Keine Umsatzsteuer.`,
    hint: "Aufwandskonten werden ueber das Gewinn- und Verlustkonto abgeschlossen.",
    solution: [
      line("debit", "9300", amount),
      line("credit", account, amount)
    ]
  };
}

function randomRevenueClosing() {
  const account = pick(["8010", "8730", "8810", "8820"]);
  const amount = randomAmount(700, 14000, 100);
  return {
    text: `Das Konto ${accountName(account)} weist am Jahresende einen Habensaldo von ${formatAmount(amount)} EUR auf und wird abgeschlossen. Keine Umsatzsteuer.`,
    hint: "Ertragskonten werden im Soll abgeschlossen. Das GuV-Konto steht im Haben.",
    solution: [
      line("debit", account, amount),
      line("credit", "9300", amount)
    ]
  };
}

function randomAmount(min, max, step) {
  const steps = Math.floor((max - min) / step);
  return money(min + randomInt(0, steps) * step);
}

function vat(net) {
  return money(net * 0.19);
}

function money(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function pick(items) {
  return items[randomInt(0, items.length - 1)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function accountName(code) {
  const account = accounts.find(([accountCode]) => accountCode === code);
  return account ? account[1] : code;
}

function accountLabel(code) {
  const account = findAccount(code);
  return account ? `${account[0]} ${account[1]}` : code;
}

function findAccount(code) {
  const normalizedCode = extractAccountCode(code);
  return accounts.find(([accountCode]) => accountCode === normalizedCode);
}

function extractAccountCode(value) {
  const match = String(value || "").match(/\d{4}/);
  return match ? match[0] : "";
}

function parseAmount(value) {
  const normalized = String(value || "")
    .replace(/\s/g, "")
    .replace(/\./g, "")
    .replace(",", ".");
  const amount = Number.parseFloat(normalized);
  return Number.isFinite(amount) ? amount : 0;
}

function formatAmount(value) {
  return Number(value || 0).toLocaleString("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function sumBySide(lines, side) {
  return lines
    .filter((entry) => entry.side === side)
    .reduce((sum, entry) => sum + entry.amount, 0);
}

init();
