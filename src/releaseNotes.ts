/** Recent release notes — keep in sync when bumping APP_VERSION (newest first, max 7 shown). */

export interface ReleaseNote {
  version: string;
  date: string;
  summaryEn: string;
  summaryPl: string;
}

export const RELEASE_NOTES: readonly ReleaseNote[] = [
  {
    version: '1.7.4',
    date: '2026-11-28',
    summaryEn: 'Tile Counter: with the phone held horizontally, each army now shows 4 tiles per row instead of 3.',
    summaryPl: 'Licznik żetonów: przy telefonie trzymanym poziomo każda armia pokazuje teraz 4 żetony w rzędzie zamiast 3.',
  },
  {
    version: '1.7.3',
    date: '2026-11-11',
    summaryEn: 'Randomizer: choosing "Enter a Code" now puts the cursor straight into the code field, which gets a yellow border while you type.',
    summaryPl: 'Losowanie żetonów: wybranie „Wpisz kod" od razu ustawia kursor w polu kodu, które podczas wpisywania ma żółtą ramkę.',
  },
  {
    version: '1.7.2',
    date: '2026-11-11',
    summaryEn: 'Polish translation: Foundation tiles are now called "Podłoża" instead of "Fundamenty".',
    summaryPl: 'Tłumaczenie: żetony typu Fundament nazywają się teraz poprawnie „Podłoża".',
  },
  {
    version: '1.7.0',
    date: '2026-08-24',
    summaryEn: 'New army: Purifiers — a pyromaniac faction that spreads Fire tokens across the board. HQ ability: Scorch (left behind after destroying enemies). Weakness: Fire disappears at the start of Battle.',
    summaryPl: 'Nowa armia: Czyściciele — piratoryczna frakcja rozprzestrzeniająca znaczniki Ognia na planszy. Zdolność Sztabu: Przypalanie (pozostawia Ogień po zniszczeniu wrogów). Słabość: Ogień znika na początku Bitwy.',
  },
  {
    version: '1.6.5',
    date: '2026-06-05',
    summaryEn: 'Release notes popover now shows the last 7 versions.',
    summaryPl: 'Popover z notatkami wydania pokazuje teraz ostatnie 7 wersji.',
  },
  {
    version: '1.6.4',
    date: '2026-06-05',
    summaryEn: 'Army search: scrolls to the search input on first keystroke so it stays visible as the list filters.',
    summaryPl: 'Wyszukiwanie armii: przewija do pola wyszukiwania przy pierwszym znaku, aby pozostało widoczne podczas filtrowania.',
  },
  {
    version: '1.6.3',
    date: '2026-06-05',
    summaryEn: 'Result screens now have an "Open Tile Counter" button that loads the counter with the matched armies. Split by category is disabled by default.',
    summaryPl: 'Ekrany wyników mają teraz przycisk „Otwórz licznik żetonów" ładujący licznik z dobranymi armiami. Podział na kategorie domyślnie wyłączony.',
  },
];

export const RELEASE_NOTES_DISPLAY_COUNT = 7;
