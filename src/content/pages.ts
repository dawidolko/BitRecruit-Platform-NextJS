/* Titles, descriptions and texts of the main pages in both languages. */
import type { PageKey } from '@/lib/routes';
import type { Locale } from '@/lib/types';

export interface PageText { title: string; description: string; h1: string; lead: string; sections?: { h: string; p: string[] }[]; faq?: [string, string][] }

export const PAGES: Record<PageKey, Record<Locale, PageText>> = {
  home: {
    en: {
      title: 'IT job board that ranks offers by your skills', h1: 'An IT job board that starts with your skills',
      description: 'Pick your skills and watch example IT offers sort themselves by what you have and what is missing. Compare contracts and track applications.',
      lead: 'Pick what you work with. Offers move to where they belong, and each one says which skill is still missing.',
      sections: [
        { h: 'From an offer to an answer', p: [] },
        { h: 'Read before you apply', p: [] },
      ],
      faq: [
        ['Are these real job offers?', 'No. BitRecruit is a demonstration. The offers, the companies and the amounts are invented, so there is nobody to apply to. The tools work for real, also with applications you add yourself.'],
        ['How is the match counted?', 'Every required skill counts twice and every welcome one once. The squares on a card show required skills only: a full one means you have it.'],
        ['Where are my skills and applications kept?', 'In this browser, on this device. There is no account and nothing is sent anywhere. You can download a copy of the tracker as a file.'],
        ['Do the B2B figures replace an accountant?', 'No. They are simplified figures for 2026 with the assumptions written next to them. They show the order of magnitude, and your own situation may differ.'],
      ],
    },
    pl: {
      title: 'Praca w IT dopasowana do umiejętności', h1: 'Tablica ofert IT, która zaczyna od Twoich umiejętności',
      description: 'Wybierz umiejętności i zobacz, jak przykładowe oferty IT układają się według tego, co masz i czego brakuje. Porównaj umowy i notuj aplikacje.',
      lead: 'Zaznacz, z czym pracujesz. Oferty przejdą na swoje miejsca, a każda powie, której umiejętności jeszcze brakuje.',
      sections: [
        { h: 'Od oferty do odpowiedzi', p: [] },
        { h: 'Przeczytaj, zanim wyślesz CV', p: [] },
      ],
      faq: [
        ['Czy to są prawdziwe oferty pracy?', 'Nie. BitRecruit to pokaz. Oferty, firmy i kwoty są zmyślone, więc nie ma do kogo wysłać CV. Narzędzia działają naprawdę, także dla aplikacji dodanych przez Ciebie.'],
        ['Jak liczone jest dopasowanie?', 'Każda wymagana umiejętność liczy się podwójnie, a mile widziana raz. Kwadraty na karcie pokazują tylko wymagane: pełny oznacza, że ją masz.'],
        ['Gdzie są zapisane moje umiejętności i aplikacje?', 'W tej przeglądarce, na tym urządzeniu. Nie ma konta i nic nie jest wysyłane. Kopię listy aplikacji można pobrać jako plik.'],
        ['Czy obliczenia B2B zastąpią księgową?', 'Nie. To uproszczone obliczenia dla 2026 roku, z założeniami opisanymi obok. Pokazują rząd wielkości, a Twoja sytuacja może być inna.'],
      ],
    },
  },
  offers: {
    en: { title: 'IT job offers with pay and skill match', h1: 'IT job offers', description: 'Example IT offers with pay ranges for B2B and employment. Filter by technology, level, work mode and city, ranked by the skills you have.', lead: '' },
    pl: { title: 'Oferty pracy IT z widełkami i dopasowaniem', h1: 'Oferty pracy IT', description: 'Przykładowe oferty IT z widełkami na B2B i umowie o pracę. Filtruj po technologii, poziomie, trybie i mieście, w kolejności dopasowania.', lead: '' },
  },
  compare: {
    en: {
      title: 'Compare two job offers side by side', h1: 'Compare two job offers', description: 'Put two IT offers next to each other: pay on B2B and employment as take-home, work mode, days off and the skills you have or lack.',
      lead: 'Two columns, one figure they share: what is left for you each month.',
      sections: [
        { h: 'How to compare offers fairly', p: ['Bring the money to one figure first. A B2B range is an invoice before tax and contributions, an employment range is gross pay, so the bigger number is not always the better one. Here both are counted to the average monthly take-home.', 'Then add what has no price in the advert: days in the office, on-call duty, the length of notice, the people you will learn from. If two offers differ by less than a tenth, these things should decide.'] },
        { h: 'What the table does not know', p: ['It takes the middle of each range, while your offer may be at either end. It does not count bonuses, private care, equipment or tax reliefs. For your own amounts use the calculator, where every assumption can be changed.'] },
      ],
      faq: [['Can I compare my own offers?', 'The table works with the example offers of this board. For your own amounts open the B2B and employment calculator, and keep the notes in the tracker.'], ['What do the squares next to the match mean?', 'One square is one required skill. A full square is a skill from your set.']],
    },
    pl: {
      title: 'Porównywarka ofert pracy: B2B i UoP obok siebie', h1: 'Porównaj dwie oferty pracy', description: 'Ustaw dwie oferty IT obok siebie: kwota na rękę na B2B i umowie o pracę, tryb pracy, dni wolne oraz umiejętności, które masz lub których brakuje.',
      lead: 'Dwie kolumny i jedna wspólna liczba: ile zostaje Ci co miesiąc.',
      sections: [
        { h: 'Jak uczciwie porównać oferty', p: ['Najpierw sprowadź pieniądze do jednej liczby. Widełki B2B to faktura przed podatkiem i składkami, a widełki na umowie o pracę to brutto, więc większa kwota nie zawsze jest lepsza. Tutaj obie są przeliczone na średnią miesięczną kwotę na rękę.', 'Potem dodaj to, co w ogłoszeniu nie ma ceny: dni w biurze, dyżury, okres wypowiedzenia, ludzi, od których się nauczysz. Jeśli oferty różnią się o mniej niż jedną dziesiątą, to powinno zdecydować.'] },
        { h: 'Czego tabela nie wie', p: ['Bierze środek widełek, a Twoja oferta może być na jednym z końców. Nie liczy premii, prywatnej opieki, sprzętu ani ulg podatkowych. Dla własnych kwot użyj kalkulatora, w którym każde założenie można zmienić.'] },
      ],
      faq: [['Czy mogę porównać własne oferty?', 'Tabela działa na przykładowych ofertach tej tablicy. Dla własnych kwot otwórz kalkulator B2B i UoP, a notatki trzymaj na liście aplikacji.'], ['Co znaczą kwadraty przy dopasowaniu?', 'Jeden kwadrat to jedna wymagana umiejętność. Pełny oznacza umiejętność z Twojego zestawu.']],
    },
  },
  tracker: {
    en: {
      title: 'Job application tracker in the browser', h1: 'Job application tracker', description: 'A free board for your job applications: saved, applied, interview, offer. Dates, notes and next steps stay on your device. Copy to a file.',
      lead: 'Add an application and move it as things happen. No account, everything stays on this device.',
      sections: [
        { h: 'What to write down for every application', p: ['The date, a link to the advert and its text, because adverts disappear once recruitment ends. The amount you named and the type of contract. The name of the person you talked to and what you promised to send.', 'One next step with a date is worth more than a page of notes. If there is no next step, the card is closed or forgotten.'] },
        { h: 'When to send a reminder', p: ['After an application wait about two weeks; the board counts cards that wait longer. After an interview, write on the working day after the promised date. One reminder is enough, two sentences long. If there is silence after it, move the card to Closed and go on.'] },
        { h: 'Moving cards', p: ['Drag a card with a mouse, or open its menu and choose a column. With a keyboard go to the handle of the card and press the left or right arrow.'] },
      ],
      faq: [['Who can see my applications?', 'Only you, in this browser. They are not sent to any server, so they also do not appear on your other devices.'], ['How do I move the list to another computer?', 'Choose Download a copy in the menu, take the file to the other computer and choose Load a copy.'], ['What happens when I clear the browser data?', 'The list disappears with it. Download a copy from time to time.']],
    },
    pl: {
      title: 'Lista aplikacji o pracę: tablica w przeglądarce', h1: 'Lista aplikacji o pracę', description: 'Darmowa tablica do pilnowania rekrutacji: zapisane, wysłane, rozmowa, oferta. Daty, notatki i terminy zostają na Twoim urządzeniu.',
      lead: 'Dodaj aplikację i przesuwaj ją, gdy coś się dzieje. Bez konta, wszystko zostaje na tym urządzeniu.',
      sections: [
        { h: 'Co zapisać przy każdej aplikacji', p: ['Datę, link do ogłoszenia i jego treść, bo po zakończeniu rekrutacji ogłoszenia znikają. Podaną przez Ciebie kwotę i rodzaj umowy. Nazwisko osoby, z którą była rozmowa, i to, co trzeba dosłać.', 'Jeden następny krok z datą jest wart więcej niż strona notatek. Jeśli go nie ma, karta jest zakończona albo zapomniana.'] },
        { h: 'Kiedy się przypomnieć', p: ['Po wysłaniu poczekaj około dwóch tygodni; tablica liczy karty, które czekają dłużej. Po rozmowie napisz w dniu roboczym po obiecanym terminie. Wystarczy jedno przypomnienie, dwa zdania. Jeśli potem jest cisza, przenieś kartę do zakończonych i idź dalej.'] },
        { h: 'Przenoszenie kart', p: ['Przeciągnij kartę myszą albo otwórz jej menu i wybierz kolumnę. Na klawiaturze przejdź do uchwytu karty i naciśnij strzałkę w lewo lub w prawo.'] },
      ],
      faq: [['Kto widzi moje aplikacje?', 'Tylko Ty, w tej przeglądarce. Nie są wysyłane na żaden serwer, więc nie pojawią się też na innych urządzeniach.'], ['Jak przenieść listę na inny komputer?', 'Wybierz w menu Pobierz kopię, przenieś plik na drugi komputer i wybierz Wczytaj kopię.'], ['Co się stanie po wyczyszczeniu danych przeglądarki?', 'Lista zniknie razem z nimi. Od czasu do czasu pobierz kopię.']],
    },
  },
  calculator: {
    en: {
      title: 'B2B vs employment contract in Poland 2026', h1: 'B2B or an employment contract in Poland', description: 'A simplified 2026 calculator: compare take-home pay on B2B and on an employment contract, with tax form, ZUS, unpaid days off and costs.',
      lead: 'Set both amounts and see what is left after tax, contributions, costs and days without an invoice.',
      sections: [
        { h: 'How employment is counted', p: ['From gross pay the calculator takes pension and disability contributions of 11.26% (up to a yearly limit of 282 600 PLN of pay), sickness contribution of 2.45%, and a health contribution of 9% of what remains. Income tax is 12% up to 120 000 PLN of yearly income and 32% above it, less the tax-free amount worth 3 600 PLN a year. Standard costs are 250 PLN a month.'] },
        { h: 'How B2B is counted', p: ['The invoice is net of VAT. Days off without an invoice shorten the year, counted as 252 working days. Full social contributions in 2026 are 1 926.76 PLN a month with sickness insurance, reduced ones 456.18 PLN. On a lump-sum tax the health contribution depends on yearly income: 498.35, 830.58 or 1 495.04 PLN a month. On the flat tax it is 4.9% of income, at least 432.54 PLN.', 'The lump-sum rate depends on what you do. Programming is usually taxed at 12%, some other services at 8.5%. Costs do not lower a lump-sum tax, but they still leave your pocket, so they are taken away from the result.'] },
        { h: 'What the figures leave out', p: ['Reliefs, joint tax returns, PPK, equipment bought once in a few years, the value of a pension and of paid sick leave. If one client sets your hours, place and way of work, the authorities may treat B2B as employment. Ask an accountant before you sign.'] },
      ],
      faq: [['How much more should I ask for on B2B?', 'Set your employment pay and read the invoice that gives the same take-home. Then add something for the risk: a shorter notice period, no sick pay, a gap between contracts.'], ['Why does the result for B2B depend on days off?', 'On a contract of employment leave is paid. On B2B a day without work is usually a day without income, unless your contract says otherwise.'], ['Are the rates up to date?', 'They are the rates for 2026. They change every January, and the calculator says which year it uses.']],
    },
    pl: {
      title: 'Kalkulator B2B czy umowa o pracę 2026', h1: 'Kalkulator: B2B czy umowa o pracę', description: 'Uproszczony kalkulator na 2026 rok: porównaj kwotę na rękę na B2B i na umowie o pracę, z formą podatku, ZUS, dniami wolnymi i kosztami.',
      lead: 'Ustaw obie kwoty i zobacz, ile zostaje po podatku, składkach, kosztach i dniach bez faktury.',
      sections: [
        { h: 'Jak liczona jest umowa o pracę', p: ['Od kwoty brutto kalkulator odejmuje składki emerytalną i rentową, razem 11,26% (do rocznego limitu 282 600 zł), chorobową 2,45% oraz zdrowotną, 9% tego, co zostaje. Podatek to 12% do 120 000 zł rocznego dochodu i 32% powyżej, pomniejszony o kwotę wolną, czyli 3600 zł w roku. Podstawowe koszty to 250 zł miesięcznie.'] },
        { h: 'Jak liczone jest B2B', p: ['Faktura jest podana bez VAT. Dni wolne bez faktury skracają rok liczony jako 252 dni robocze. Pełne składki społeczne w 2026 roku to 1926,76 zł miesięcznie z chorobową, a preferencyjne 456,18 zł. Na ryczałcie składka zdrowotna zależy od rocznego przychodu: 498,35, 830,58 lub 1495,04 zł miesięcznie. Na podatku liniowym wynosi 4,9% dochodu, co najmniej 432,54 zł.', 'Stawka ryczałtu zależy od tego, co robisz. Programowanie to zwykle 12%, niektóre inne usługi 8,5%. Koszty nie obniżają ryczałtu, ale i tak wychodzą z Twojej kieszeni, więc są odjęte od wyniku.'] },
        { h: 'Czego tu nie ma', p: ['Ulg, wspólnego rozliczenia, PPK, sprzętu kupowanego raz na kilka lat, wartości emerytury i płatnego chorobowego. Jeśli jeden klient wyznacza Ci godziny, miejsce i sposób pracy, urząd może uznać B2B za etat. Przed podpisaniem zapytaj księgową.'] },
      ],
      faq: [['Ile więcej żądać na B2B?', 'Ustaw swoją pensję z umowy o pracę i odczytaj fakturę, która daje tyle samo na rękę. Potem dodaj coś za ryzyko: krótsze wypowiedzenie, brak chorobowego, przerwę między umowami.'], ['Dlaczego wynik B2B zależy od dni wolnych?', 'Na umowie o pracę urlop jest płatny. Na B2B dzień bez pracy to zwykle dzień bez przychodu, chyba że umowa mówi inaczej.'], ['Czy stawki są aktualne?', 'To stawki na 2026 rok. Zmieniają się co roku w styczniu, a kalkulator podaje, którego roku używa.']],
    },
  },
  techs: {
    en: { title: 'Technologies in IT job adverts, explained', h1: 'Technologies in IT job adverts', description: 'Twelve technologies from IT job adverts: what is expected at each level, interview questions with answers, and example offers for each.', lead: 'What an advert means when it names a language or a framework, and how to prove you know it.' },
    pl: { title: 'Technologie w ogłoszeniach IT: wymagania', h1: 'Technologie w ogłoszeniach o pracę IT', description: 'Dwanaście technologii z ogłoszeń IT: wymagania na każdym poziomie, pytania rekrutacyjne z odpowiedziami i przykładowe oferty do każdej.', lead: 'Co ma na myśli ogłoszenie, gdy wymienia język lub framework, i jak pokazać, że to umiesz.' },
  },
  roles: {
    en: { title: 'IT roles: what people do and what is required', h1: 'IT roles and what they really do', description: 'Ten IT roles from frontend to project management: daily work, skills at each level, interview questions and a way to start in each.', lead: 'Names of positions say little. These pages say what the day looks like, what is asked for and where to begin.' },
    pl: { title: 'Zawody w IT: zadania, wymagania, start', h1: 'Zawody w IT i co się w nich robi', description: 'Dziesięć zawodów w IT, od frontendu po zarządzanie projektem: codzienna praca, wymagania na każdym poziomie, pytania na rozmowie i początek.', lead: 'Nazwa stanowiska mówi niewiele. Te strony mówią, jak wygląda dzień, czego się wymaga i od czego zacząć.' },
  },
  guides: {
    en: { title: 'Guides to looking for a job in IT', h1: 'Guides to looking for a job in IT', description: 'Practical guides: how to read an IT job advert, prepare for a technical interview, get a first job and talk about pay on B2B or employment.', lead: 'Four short guides for the four moments when most applications fall through.',
      sections: [
        { h: 'Which one to read first', p: ['If you send many applications and hear nothing, start with reading adverts: the fault often lies in the choice of offers, not in the CV. If you get invitations but no offers, go to the technical interview. If you change profession, begin with the first job in IT, which describes the order of work for a few months.', 'Read about pay before the first call, not after the last one. The question about expectations usually comes within the first ten minutes.'] },
        { h: 'How to use them with the board', p: ['Pick your skills on the board, find three offers that lack one skill and read them with the guide open. Then put the real adverts you find elsewhere into the application tracker, together with the date and the next step.'] },
      ] },
    pl: { title: 'Poradniki: jak szukać pracy w IT', h1: 'Poradniki: jak szukać pracy w IT', description: 'Praktyczne poradniki: jak czytać ogłoszenie IT, przygotować się do rozmowy technicznej, zdobyć pierwszą pracę i rozmawiać o pieniądzach.', lead: 'Cztery krótkie poradniki na cztery momenty, w których odpada najwięcej aplikacji.',
      sections: [
        { h: 'Od którego zacząć', p: ['Jeśli wysyłasz dużo aplikacji i nikt nie odpowiada, zacznij od czytania ogłoszeń: błąd często leży w wyborze ofert, a nie w CV. Jeśli są zaproszenia, ale nie ma ofert, przejdź do rozmowy technicznej. Przy zmianie zawodu najpierw przeczytaj o pierwszej pracy w IT, bo ten poradnik układa kolejność działań na kilka miesięcy.', 'O pieniądzach przeczytaj przed pierwszą rozmową, nie po ostatniej. Pytanie o oczekiwania pada zwykle w ciągu pierwszych dziesięciu minut.'] },
        { h: 'Jak łączyć je z tablicą', p: ['Zaznacz na tablicy swoje umiejętności, znajdź trzy oferty, w których brakuje jednej, i przeczytaj je z otwartym poradnikiem. Prawdziwe ogłoszenia znalezione gdzie indziej wpisz na listę aplikacji razem z datą i następnym krokiem.'] },
      ] },
  },
  about: {
    en: {
      title: 'About BitRecruit, a demo job board', h1: 'About BitRecruit', description: 'What is real and what is invented in BitRecruit, how the match and the figures are counted, where your data stays and who made the project.',
      lead: 'A job board built to show how looking for work could feel, with invented offers and tools that really work.',
      sections: [
        { h: 'What is invented', p: ['All offers, companies, people counts and amounts. The dates are counted back from today, so the board always looks alive. No page is marked for search engines as a job posting, because there is no job behind it.', 'If a real company has a similar name, it is a coincidence.'] },
        { h: 'What works for real', p: ['Search, filters, ranking by skills, comparison, the calculator and the application tracker. The texts about technologies and roles are written for people who really look for work and contain no invented statistics.'] },
        { h: 'Your data', p: ['Skills, saved offers and applications are kept in the storage of your browser. The site has no account, no analytics and no requests to other servers. After the first visit it also opens without a connection.'] },
        { h: 'How it is made', p: ['A static site: Next.js, React and TypeScript, exported to plain files. The code is open under the MIT licence, together with tests of the matching, the filters and the pay figures.'] },
      ],
    },
    pl: {
      title: 'O projekcie BitRecruit, pokazowej tablicy', h1: 'O projekcie BitRecruit', description: 'Co w BitRecruit jest prawdziwe, a co zmyślone, jak liczone są dopasowanie i kwoty, gdzie zostają Twoje dane i kto zrobił projekt.',
      lead: 'Tablica z ofertami, która pokazuje, jak może wyglądać szukanie pracy: zmyślone oferty i naprawdę działające narzędzia.',
      sections: [
        { h: 'Co jest zmyślone', p: ['Wszystkie oferty, firmy, liczby osób i kwoty. Daty są liczone wstecz od dzisiaj, więc tablica zawsze wygląda świeżo. Żadna strona nie jest oznaczona dla wyszukiwarek jako ogłoszenie o pracę, bo nie stoi za nią żadna praca.', 'Jeśli prawdziwa firma ma podobną nazwę, to przypadek.'] },
        { h: 'Co działa naprawdę', p: ['Wyszukiwanie, filtry, kolejność według umiejętności, porównywarka, kalkulator i lista aplikacji. Teksty o technologiach i zawodach są napisane dla osób, które naprawdę szukają pracy, i nie zawierają zmyślonych statystyk.'] },
        { h: 'Twoje dane', p: ['Umiejętności, zapisane oferty i aplikacje leżą w pamięci Twojej przeglądarki. Strona nie ma kont, statystyk ani zapytań do innych serwerów. Po pierwszej wizycie otwiera się także bez połączenia.'] },
        { h: 'Jak to jest zrobione', p: ['Statyczna strona: Next.js, React i TypeScript, wyeksportowana do zwykłych plików. Kod jest otwarty na licencji MIT, razem z testami dopasowania, filtrów i obliczeń.'] },
      ],
    },
  },
};
