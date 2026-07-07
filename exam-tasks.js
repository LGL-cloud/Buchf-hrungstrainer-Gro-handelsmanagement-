window.examTasks = [
  {
    text: "Barkauf von Handelswaren der Warengruppe I: 1.428,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Wareneingang und Vorsteuer stehen im Soll. Die Kasse steht im Haben.",
    solution: [
      { side: "debit", account: "3010", amount: 1200.0 },
      { side: "debit", account: "1410", amount: 228.0 },
      { side: "credit", account: "1510", amount: 1428.0 }
    ]
  },
  {
    text: "Eingangsrechnung ueber Handelswaren der Warengruppe I: 4.800,00 EUR netto zuzueglich 19 % Umsatzsteuer.",
    hint: "Wareneingang und Vorsteuer stehen im Soll. Verbindlichkeiten stehen im Haben.",
    solution: [
      { side: "debit", account: "3010", amount: 4800.0 },
      { side: "debit", account: "1410", amount: 912.0 },
      { side: "credit", account: "1710", amount: 5712.0 }
    ]
  },
  {
    text: "Speditionsrechnung fuer den Transport eingekaufter Handelswaren: 350,00 EUR netto zuzueglich 19 % Umsatzsteuer.",
    hint: "Bezugskosten werden auf Warenbezugskosten gebucht.",
    solution: [
      { side: "debit", account: "3020", amount: 350.0 },
      { side: "debit", account: "1410", amount: 66.5 },
      { side: "credit", account: "1710", amount: 416.5 }
    ]
  },
  {
    text: "Wir senden mangelhafte Handelswaren an den Lieferer zurueck. Die Gutschrift betraegt 595,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Verbindlichkeiten sinken. Ruecksendungen an Lieferer und Vorsteuerkorrektur stehen im Haben.",
    solution: [
      { side: "debit", account: "1710", amount: 595.0 },
      { side: "credit", account: "3050", amount: 500.0 },
      { side: "credit", account: "1410", amount: 95.0 }
    ]
  },
  {
    text: "Ein Lieferer gewaehrt uns einen Preisnachlass: 238,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Nachlaesse von Lieferern mindern den Einkauf und die Vorsteuer.",
    solution: [
      { side: "debit", account: "1710", amount: 238.0 },
      { side: "credit", account: "3060", amount: 200.0 },
      { side: "credit", account: "1410", amount: 38.0 }
    ]
  },
  {
    text: "Ein Lieferer gewaehrt uns einen Bonus: 357,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Liefererboni mindern den Einkauf und die Vorsteuer.",
    solution: [
      { side: "debit", account: "1710", amount: 357.0 },
      { side: "credit", account: "3070", amount: 300.0 },
      { side: "credit", account: "1410", amount: 57.0 }
    ]
  },
  {
    text: "Eine offene Lieferantenrechnung ueber 2.380,00 EUR brutto wird per Bank bezahlt. Wir ziehen 5 % Skonto ab.",
    hint: "Die volle Verbindlichkeit wird ausgebucht. Im Haben stehen Bankzahlung, Liefererskonti und Vorsteuerkorrektur.",
    solution: [
      { side: "debit", account: "1710", amount: 2380.0 },
      { side: "credit", account: "1310", amount: 2261.0 },
      { side: "credit", account: "3080", amount: 100.0 },
      { side: "credit", account: "1410", amount: 19.0 }
    ]
  },
  {
    text: "Eine offene Lieferantenrechnung ueber 2.380,00 EUR wird per Bank ueberwiesen. Es erfolgt keine erneute Umsatzsteuerbuchung.",
    hint: "Die Verbindlichkeit sinkt im Soll, die Bank im Haben.",
    solution: [
      { side: "debit", account: "1710", amount: 2380.0 },
      { side: "credit", account: "1310", amount: 2380.0 }
    ]
  },
  {
    text: "Ausgangsrechnung ueber Handelswaren der Warengruppe I: 7.140,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Forderungen stehen im Soll. Warenverkauf und Umsatzsteuer stehen im Haben.",
    solution: [
      { side: "debit", account: "1010", amount: 7140.0 },
      { side: "credit", account: "8010", amount: 6000.0 },
      { side: "credit", account: "1810", amount: 1140.0 }
    ]
  },
  {
    text: "Verkauf von Handelswaren gegen sofortige Bankueberweisung: 2.975,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Die Bank nimmt im Soll zu. Warenverkauf und Umsatzsteuer stehen im Haben.",
    solution: [
      { side: "debit", account: "1310", amount: 2975.0 },
      { side: "credit", account: "8010", amount: 2500.0 },
      { side: "credit", account: "1810", amount: 475.0 }
    ]
  },
  {
    text: "Ein Kunde sendet Handelswaren zurueck. Unsere Gutschrift betraegt 476,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Ruecksendungen von Kunden und Umsatzsteuerkorrektur stehen im Soll.",
    solution: [
      { side: "debit", account: "8050", amount: 400.0 },
      { side: "debit", account: "1810", amount: 76.0 },
      { side: "credit", account: "1010", amount: 476.0 }
    ]
  },
  {
    text: "Wir gewaehren einem Kunden einen Preisnachlass: 178,50 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Nachlaesse an Kunden mindern den Erloes und die Umsatzsteuer.",
    solution: [
      { side: "debit", account: "8060", amount: 150.0 },
      { side: "debit", account: "1810", amount: 28.5 },
      { side: "credit", account: "1010", amount: 178.5 }
    ]
  },
  {
    text: "Wir gewaehren einem Kunden einen Bonus: 238,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Kundenboni mindern den Erloes und die Umsatzsteuer.",
    solution: [
      { side: "debit", account: "8070", amount: 200.0 },
      { side: "debit", account: "1810", amount: 38.0 },
      { side: "credit", account: "1010", amount: 238.0 }
    ]
  },
  {
    text: "Ein Kunde bezahlt eine offene Rechnung ueber 1.190,00 EUR brutto per Bank und zieht 5 % Skonto ab.",
    hint: "Bankeingang, Kundenskonti und Umsatzsteuerkorrektur stehen im Soll. Die volle Forderung wird im Haben ausgebucht.",
    solution: [
      { side: "debit", account: "1310", amount: 1130.5 },
      { side: "debit", account: "8080", amount: 50.0 },
      { side: "debit", account: "1810", amount: 9.5 },
      { side: "credit", account: "1010", amount: 1190.0 }
    ]
  },
  {
    text: "Ein Kunde ueberweist eine offene Ausgangsrechnung ueber 3.570,00 EUR. Es erfolgt keine erneute Umsatzsteuerbuchung.",
    hint: "Bank nimmt zu, Forderungen sinken.",
    solution: [
      { side: "debit", account: "1310", amount: 3570.0 },
      { side: "credit", account: "1010", amount: 3570.0 }
    ]
  },
  {
    text: "Ausfuhrlieferung in ein Drittland gegen Bankueberweisung: 5.400,00 EUR. Keine Umsatzsteuer.",
    hint: "Bei der steuerfreien Warenausfuhr wird keine Umsatzsteuer gebucht.",
    solution: [
      { side: "debit", account: "1310", amount: 5400.0 },
      { side: "credit", account: "8820", amount: 5400.0 }
    ]
  },
  {
    text: "Innergemeinschaftliche Lieferung gegen Bankueberweisung: 3.900,00 EUR. Keine Umsatzsteuer.",
    hint: "Bei diesem steuerfreien EU-Fall wird keine Umsatzsteuer gebucht.",
    solution: [
      { side: "debit", account: "1310", amount: 3900.0 },
      { side: "credit", account: "8810", amount: 3900.0 }
    ]
  },
  {
    text: "Eingangsrechnung fuer Verpackungsmaterial: 420,00 EUR netto zuzueglich 19 % Umsatzsteuer.",
    hint: "Verpackungsmaterial und Vorsteuer stehen im Soll.",
    solution: [
      { side: "debit", account: "4610", amount: 420.0 },
      { side: "debit", account: "1410", amount: 79.8 },
      { side: "credit", account: "1710", amount: 499.8 }
    ]
  },
  {
    text: "Rechnung fuer Ausgangsfrachten: 238,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Ausgangsfrachten sind Kosten der Warenabgabe.",
    solution: [
      { side: "debit", account: "4620", amount: 200.0 },
      { side: "debit", account: "1410", amount: 38.0 },
      { side: "credit", account: "1710", amount: 238.0 }
    ]
  },
  {
    text: "Eingangsrechnung fuer Buerobedarf: 178,50 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Buerobedarf und Vorsteuer stehen im Soll.",
    solution: [
      { side: "debit", account: "4810", amount: 150.0 },
      { side: "debit", account: "1410", amount: 28.5 },
      { side: "credit", account: "1710", amount: 178.5 }
    ]
  },
  {
    text: "Rechnung fuer Porto- und Telekommunikationskosten: 297,50 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Porto- und Telekommunikationskosten sind Aufwand.",
    solution: [
      { side: "debit", account: "4820", amount: 250.0 },
      { side: "debit", account: "1410", amount: 47.5 },
      { side: "credit", account: "1710", amount: 297.5 }
    ]
  },
  {
    text: "Bankbelastung fuer Kosten des Geldverkehrs: 45,00 EUR. Keine Umsatzsteuer.",
    hint: "Kosten des Geldverkehrs stehen im Soll, Bank im Haben.",
    solution: [
      { side: "debit", account: "4860", amount: 45.0 },
      { side: "credit", account: "1310", amount: 45.0 }
    ]
  },
  {
    text: "Versicherungsbeitrag wird per Bank ueberwiesen: 960,00 EUR. Keine Umsatzsteuer.",
    hint: "Versicherungen sind Aufwand.",
    solution: [
      { side: "debit", account: "4260", amount: 960.0 },
      { side: "credit", account: "1310", amount: 960.0 }
    ]
  },
  {
    text: "Kfz-Steuer wird per Bank ueberwiesen: 640,00 EUR. Keine Umsatzsteuer.",
    hint: "Kfz-Steuer ist Aufwand.",
    solution: [
      { side: "debit", account: "4220", amount: 640.0 },
      { side: "credit", account: "1310", amount: 640.0 }
    ]
  },
  {
    text: "Kauf von Betriebs- und Geschaeftsausstattung per Bankueberweisung: 2.856,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Anlagegut und Vorsteuer stehen im Soll, Bank im Haben.",
    solution: [
      { side: "debit", account: "0330", amount: 2400.0 },
      { side: "debit", account: "1410", amount: 456.0 },
      { side: "credit", account: "1310", amount: 2856.0 }
    ]
  },
  {
    text: "Kauf eines Fahrzeugs per Bankueberweisung: 11.900,00 EUR brutto inklusive 19 % Umsatzsteuer.",
    hint: "Fuhrpark und Vorsteuer stehen im Soll, Bank im Haben.",
    solution: [
      { side: "debit", account: "0340", amount: 10000.0 },
      { side: "debit", account: "1410", amount: 1900.0 },
      { side: "credit", account: "1310", amount: 11900.0 }
    ]
  },
  {
    text: "Abschreibungen auf Sachanlagen werden am Jahresende gebucht: 1.800,00 EUR. Keine Umsatzsteuer.",
    hint: "Abschreibungen stehen im Soll; das Anlagenkonto wird im Haben gemindert.",
    solution: [
      { side: "debit", account: "4910", amount: 1800.0 },
      { side: "credit", account: "0330", amount: 1800.0 }
    ]
  },
  {
    text: "Das Konto Wareneingang Warengruppe I weist am Jahresende einen Sollsaldo von 18.500,00 EUR auf und wird abgeschlossen. Keine Umsatzsteuer.",
    hint: "Aufwandskonten werden ueber das Gewinn- und Verlustkonto abgeschlossen.",
    solution: [
      { side: "debit", account: "9300", amount: 18500.0 },
      { side: "credit", account: "3010", amount: 18500.0 }
    ]
  },
  {
    text: "Das Konto Warenverkauf Warengruppe I weist am Jahresende einen Habensaldo von 32.400,00 EUR auf und wird abgeschlossen. Keine Umsatzsteuer.",
    hint: "Ertragskonten werden im Soll abgeschlossen, das GuV-Konto steht im Haben.",
    solution: [
      { side: "debit", account: "8010", amount: 32400.0 },
      { side: "credit", account: "9300", amount: 32400.0 }
    ]
  },
  {
    text: "Das Konto Mietertraege weist am Jahresende einen Habensaldo von 2.100,00 EUR auf und wird abgeschlossen. Keine Umsatzsteuer.",
    hint: "Ertragskonten werden im Soll abgeschlossen.",
    solution: [
      { side: "debit", account: "8730", amount: 2100.0 },
      { side: "credit", account: "9300", amount: 2100.0 }
    ]
  }
];
