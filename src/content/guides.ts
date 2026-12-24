/* Guides in both languages: reading adverts, the technical interview, a first job and talking about pay. */
import type { GuideId } from '@/lib/routes';
import type { Locale } from '@/lib/types';
import type { Guide } from './types';

export const GUIDES: Record<GuideId, Record<Locale, Guide>> = {
  advert: {
    en: {
      title: 'How to read an IT job advert', h1: 'How to read an IT job advert', short: 'Reading a job advert', icon: 'fileText',
      description: 'What the phrases in IT job adverts mean, which requirements are real, what pay ranges leave out, and ten questions to ask before you apply.',
      lead: 'An advert is written in a hurry, often from an older one. Read it as a set of hints and check them with questions.',
      sections: [
        { h: 'Required, welcome and copied', p: ['The first three or four requirements usually describe the work. The further down the list, the more things were added "just in case". If you meet the first four and about half of the rest, apply.', 'A requirement that does not fit the others, such as Photoshop in a backend advert, was probably copied. Ask about it; the answer tells you who wrote the text.'] },
        { h: 'Phrases and what may stand behind them', table: { head: ['In the advert', 'Possible meaning', 'What to ask'], rows: [['Dynamic environment', 'Priorities change often', 'What changed in the plan last month?'], ['Independent person', 'There may be nobody to ask', 'Who will introduce me during the first weeks?'], ['Young team', 'Few experienced people', 'Who reviews the architecture?'], ['Support of existing systems', 'Mostly repairs', 'What share of time is new work?'], ['Competitive pay', 'No range given', 'What is the range for this role?'], ['Occasional overtime', 'It happens regularly', 'When was the last time and how was it paid?']] } },
        { h: 'What a pay range does not say', p: ['A B2B amount is an invoice without paid leave, sick pay or contributions. An employment amount is gross, with those things inside. The two cannot be compared directly.', 'A very wide range usually covers two levels. Ask which part of it concerns you and what decides about it.'] },
        { h: 'Ten questions before you apply', list: ['What will I do in the first month?', 'How many people are in the team and who leads it?', 'How often do you release and who presses the button?', 'What does recruitment look like and how long does it take?', 'Is there a home task and how long is it?', 'Which days are spent in the office, and who decides?', 'Is there on-call duty and how is it paid?', 'What is the range on each contract?', 'Why is this position open?', 'What would you like to be different in the team in a year?'] },
      ],
      faq: [['Should I apply if I do not meet everything?', 'Yes, when you meet the main requirements and can show it. State openly what you do not know and how you are learning it.'], ['Is it worth asking about the range at once?', 'Yes. It saves an hour on both sides, and a calm question about money makes a good impression.']],
      action: { text: 'On the board you see for every offer which required skills you have and which are missing.', label: 'Compare adverts with my skills', page: 'offers' },
    },
    pl: {
      title: 'Jak czytać ogłoszenie o pracę w IT', h1: 'Jak czytać ogłoszenie o pracę w IT', short: 'Czytanie ogłoszeń', icon: 'fileText',
      description: 'Co znaczą zwroty z ogłoszeń IT, które wymagania są prawdziwe, czego nie mówią widełki i dziesięć pytań, które warto zadać przed wysłaniem CV.',
      lead: 'Ogłoszenie powstaje w pośpiechu, często na podstawie starszego. Czytaj je jak zbiór wskazówek i sprawdzaj pytaniami.',
      sections: [
        { h: 'Wymagane, mile widziane i skopiowane', p: ['Pierwsze trzy lub cztery wymagania zwykle opisują pracę. Im dalej na liście, tym więcej rzeczy dopisanych „na wszelki wypadek”. Jeśli spełniasz pierwsze cztery i mniej więcej połowę reszty, wysyłaj.', 'Wymaganie niepasujące do pozostałych, na przykład Photoshop w ogłoszeniu na backend, pewnie zostało skopiowane. Zapytaj o nie; odpowiedź powie, kto pisał tekst.'] },
        { h: 'Zwroty i to, co może się za nimi kryć', table: { head: ['W ogłoszeniu', 'Możliwe znaczenie', 'O co zapytać'], rows: [['Dynamiczne środowisko', 'Priorytety często się zmieniają', 'Co zmieniło się w planie w zeszłym miesiącu?'], ['Osoba samodzielna', 'Może nie być kogo zapytać', 'Kto wprowadzi mnie w pierwszych tygodniach?'], ['Młody zespół', 'Mało doświadczonych osób', 'Kto ocenia architekturę?'], ['Wsparcie istniejących systemów', 'Głównie poprawki', 'Jaka część czasu to nowe rzeczy?'], ['Atrakcyjne wynagrodzenie', 'Brak widełek', 'Jakie są widełki na tym stanowisku?'], ['Sporadyczne nadgodziny', 'Zdarzają się regularnie', 'Kiedy były ostatnio i jak zapłacono?']] } },
        { h: 'Czego nie mówią widełki', p: ['Kwota na B2B to faktura bez płatnego urlopu, chorobowego i składek. Kwota na umowie o pracę to brutto, w którym te rzeczy już są. Nie da się ich porównać wprost.', 'Bardzo szerokie widełki obejmują zwykle dwa poziomy. Zapytaj, która ich część dotyczy Ciebie i co o tym decyduje.'] },
        { h: 'Dziesięć pytań przed wysłaniem CV', list: ['Co będę robić w pierwszym miesiącu?', 'Ile osób jest w zespole i kto nim kieruje?', 'Jak często wdrażacie i kto naciska przycisk?', 'Jak wygląda rekrutacja i ile trwa?', 'Czy jest zadanie domowe i jak długie?', 'W które dni pracuje się w biurze i kto o tym decyduje?', 'Czy są dyżury i jak są płatne?', 'Jakie są widełki na każdej umowie?', 'Dlaczego to miejsce jest wolne?', 'Co za rok ma wyglądać w zespole inaczej?'] },
      ],
      faq: [['Czy aplikować, jeśli nie spełniam wszystkiego?', 'Tak, gdy spełniasz główne wymagania i możesz to pokazać. Napisz otwarcie, czego nie znasz i jak się tego uczysz.'], ['Czy od razu pytać o widełki?', 'Tak. To oszczędza godzinę obu stronom, a spokojne pytanie o pieniądze robi dobre wrażenie.']],
      action: { text: 'Na tablicy przy każdej ofercie widać, które wymagane umiejętności masz, a których brakuje.', label: 'Porównaj ogłoszenia z moimi umiejętnościami', page: 'offers' },
    },
  },
  interview: {
    en: {
      title: 'Technical interview in IT: how to prepare', h1: 'Technical interview in IT: how to prepare', short: 'The technical interview', icon: 'messageCircle',
      description: 'Stages of a technical interview, a plan for the last week, how to think aloud, what to say when you do not know, and questions worth asking back.',
      lead: 'An interview checks how you think together with others. Knowledge helps, but it is the way to an answer that is remembered.',
      sections: [
        { h: 'What the stages check', table: { head: ['Stage', 'What they want to know', 'How to prepare'], rows: [['First call', 'Whether pay, contract and dates fit', 'Your amount, notice period and two sentences about yourself'], ['Technical talk', 'Whether you understand what you use', 'Three stories about problems from your own projects'], ['Live task', 'How you work and take hints', 'Small tasks solved aloud, with a clock'], ['Home task', 'Order, tests, description', 'A limit of time agreed beforehand'], ['Meeting with the team', 'Whether people want to work with you', 'Questions about their daily work']] } },
        { h: 'A plan for the last week', list: ['Day 1: read the advert again and mark what you can prove', 'Day 2: write down three projects: the problem, your part, the result, a mistake', 'Day 3: repeat the basics of the language from the first requirement', 'Day 4: solve two tasks aloud, record yourself and listen', 'Day 5: databases and the network, because they come up in nearly every role', 'Day 6: use the company\'s product and note two remarks', 'Day 7: check the camera, prepare questions, rest'] },
        { h: 'When you do not know', p: ['Say so at once, and then say what you do know near it: "I have not used Kafka. From a queue I would expect that a message may come twice, so I would check its number."', 'Silence is the worst answer, and guessing with a confident face the second worst. Interviewers notice both.'] },
        { h: 'A live task step by step', list: ['Repeat the task in your own words', 'Ask about limits: how much data, what can be empty', 'Say the simplest solution, even a slow one', 'Write it, talking about what you do', 'Check it on a small example and an edge case', 'Only then talk about making it faster'] },
      ],
      faq: [['Do I have to agree to a home task?', 'No. You can propose your own public project or a paid task. Up to three hours is fair; a week of work for free is not.'], ['When may I ask about the result?', 'At the end ask when they will answer. If that day passes, write one short message on the next working day.']],
      action: { text: 'Write the date of the interview, the questions and the next step in the tracker, so that nothing slips.', label: 'Open the tracker', page: 'tracker' },
    },
    pl: {
      title: 'Rozmowa techniczna w IT: jak się przygotować', h1: 'Rozmowa techniczna w IT: jak się przygotować', short: 'Rozmowa techniczna', icon: 'messageCircle',
      description: 'Etapy rozmowy technicznej, plan na ostatni tydzień, myślenie na głos, co powiedzieć, gdy nie wiesz, i pytania, które warto zadać firmie.',
      lead: 'Rozmowa sprawdza, jak myślisz razem z innymi. Wiedza pomaga, ale zapamiętuje się drogę do odpowiedzi.',
      sections: [
        { h: 'Co sprawdzają kolejne etapy', table: { head: ['Etap', 'Czego chcą się dowiedzieć', 'Jak się przygotować'], rows: [['Pierwsza rozmowa', 'Czy pasują pieniądze, umowa i terminy', 'Twoja kwota, okres wypowiedzenia i dwa zdania o sobie'], ['Rozmowa techniczna', 'Czy rozumiesz to, czego używasz', 'Trzy historie o problemach z własnych projektów'], ['Zadanie na żywo', 'Jak pracujesz i przyjmujesz podpowiedzi', 'Małe zadania rozwiązywane na głos, z zegarem'], ['Zadanie domowe', 'Porządek, testy, opis', 'Limit czasu ustalony z góry'], ['Spotkanie z zespołem', 'Czy ludzie chcą z Tobą pracować', 'Pytania o ich codzienną pracę']] } },
        { h: 'Plan na ostatni tydzień', list: ['Dzień 1: przeczytaj ogłoszenie jeszcze raz i zaznacz, co możesz udowodnić', 'Dzień 2: spisz trzy projekty: problem, Twoja część, wynik, błąd', 'Dzień 3: powtórz podstawy języka z pierwszego wymagania', 'Dzień 4: rozwiąż dwa zadania na głos, nagraj się i posłuchaj', 'Dzień 5: bazy danych i sieć, bo pojawiają się prawie wszędzie', 'Dzień 6: użyj produktu firmy i zapisz dwie uwagi', 'Dzień 7: sprawdź kamerę, przygotuj pytania, odpocznij'] },
        { h: 'Gdy nie wiesz', p: ['Powiedz to od razu, a potem dodaj, co wiesz blisko tego: „Nie pracuję z Kafką. Po kolejce spodziewam się, że wiadomość może przyjść dwa razy, więc sprawdzam jej numer”.', 'Najgorszą odpowiedzią jest cisza, a drugą w kolejności zgadywanie z pewną miną. Rozmówcy zauważają jedno i drugie.'] },
        { h: 'Zadanie na żywo krok po kroku', list: ['Powtórz treść własnymi słowami', 'Zapytaj o granice: ile danych, co może być puste', 'Podaj najprostsze rozwiązanie, choćby wolne', 'Napisz je, mówiąc, co robisz', 'Sprawdź na małym przykładzie i na przypadku skrajnym', 'Dopiero potem mów o przyspieszaniu'] },
      ],
      faq: [['Czy muszę zgodzić się na zadanie domowe?', 'Nie. Możesz zaproponować własny publiczny projekt albo zadanie płatne. Do trzech godzin to uczciwa prośba, tydzień pracy za darmo już nie.'], ['Kiedy zapytać o wynik?', 'Na koniec zapytaj, kiedy odpowiedzą. Jeśli ten dzień minie, napisz jedną krótką wiadomość następnego dnia roboczego.']],
      action: { text: 'Zapisz na liście termin rozmowy, pytania i następny krok, żeby nic nie umknęło.', label: 'Otwórz listę aplikacji', page: 'tracker' },
    },
  },
  first: {
    en: {
      title: 'First IT job without experience', h1: 'How to get a first IT job without experience', short: 'A first job in IT', icon: 'trophy',
      description: 'A realistic plan for a first job in IT: choosing a role, one finished project, how many applications to send and what to write in them.',
      lead: 'Junior places are few and candidates many. What works is one direction, one finished thing and steady, well noted applications.',
      sections: [
        { h: 'Choose one direction for three months', p: ['Look through twenty junior adverts in your area and count what repeats. Choose the role that has at least a few places and work you can imagine doing on a Tuesday afternoon.', 'Experience from another job is an advantage: a nurse in a medical software company or an accountant in a company making invoices understands users better than most programmers.'] },
        { h: 'One finished project beats five courses', list: ['It solves somebody\'s real problem, even a small one', 'It works at a public address and has no example data left by accident', 'The description says why, for whom, and what is still missing', 'The history of changes shows normal work and not one big upload', 'You can explain every line, also the ones you asked for help with'] },
        { h: 'Where to look, apart from job boards', table: { head: ['Way', 'Why it works', 'What to do'], rows: [['Internships and apprenticeships', 'The company expects to teach', 'Apply in the first days, places go fast'], ['Support and testing roles', 'You learn the product from inside', 'Ask how many people moved on to other teams'], ['Local companies without an IT page', 'Less competition', 'Write to a named person about one concrete problem'], ['Meetings and communities', 'Recommendations shorten the way', 'Show the project and ask for remarks, not for a job']] } },
        { h: 'A rhythm of applications', p: ['Five well prepared applications a week give more than fifty identical ones. In each change the first two sentences and the order of projects.', 'After thirty applications without an answer change the CV or the project. After five interviews without an offer change the way you prepare. To know where you stand, note every application with its date.'] },
      ],
      faq: [['Is a bootcamp enough?', 'It gives order and pace, but the certificate itself convinces few people. What you build afterwards counts.'], ['Should I work for free to begin with?', 'A short, clearly described internship may make sense. Unpaid work on a company\'s product for months does not.']],
      action: { text: 'See junior offers and check which skill would open the most of them.', label: 'Show junior offers', page: 'offers', query: '?level=1' },
    },
    pl: {
      title: 'Pierwsza praca w IT bez doświadczenia', h1: 'Jak zdobyć pierwszą pracę w IT bez doświadczenia', short: 'Pierwsza praca w IT', icon: 'trophy',
      description: 'Realny plan na pierwszą pracę w IT: wybór zawodu, jeden skończony projekt, ile aplikacji wysyłać i co w nich pisać.',
      lead: 'Miejsc dla juniorów jest mało, a kandydatów wielu. Działa jeden kierunek, jedna skończona rzecz i regularne, dobrze notowane aplikacje.',
      sections: [
        { h: 'Wybierz jeden kierunek na trzy miesiące', p: ['Przejrzyj dwadzieścia ogłoszeń dla juniorów w swojej okolicy i policz, co się powtarza. Wybierz zawód, w którym jest choć kilka miejsc i pracę, którą wyobrażasz sobie we wtorek po południu.', 'Doświadczenie z innego zawodu to zaleta: pielęgniarka w firmie z oprogramowaniem medycznym albo księgowa w firmie od faktur rozumie użytkowników lepiej niż większość programistów.'] },
        { h: 'Jeden skończony projekt zamiast pięciu kursów', list: ['Rozwiązuje czyjś prawdziwy problem, choćby mały', 'Działa pod publicznym adresem i nie ma przypadkowo zostawionych danych testowych', 'Opis mówi po co, dla kogo i czego jeszcze brakuje', 'Historia zmian pokazuje zwykłą pracę, a nie jedno wielkie wgranie', 'Potrafisz wyjaśnić każdą linię, także tę, przy której ktoś Ci pomógł'] },
        { h: 'Gdzie szukać poza portalami', table: { head: ['Droga', 'Dlaczego działa', 'Co zrobić'], rows: [['Staże i praktyki', 'Firma zakłada, że będzie uczyć', 'Aplikuj w pierwszych dniach, miejsca szybko znikają'], ['Wsparcie i testowanie', 'Poznajesz produkt od środka', 'Zapytaj, ile osób przeszło do innych zespołów'], ['Lokalne firmy bez strony o IT', 'Mniejsza konkurencja', 'Napisz do konkretnej osoby o jednym konkretnym problemie'], ['Spotkania i społeczności', 'Polecenie skraca drogę', 'Pokaż projekt i poproś o uwagi, a nie o pracę']] } },
        { h: 'Rytm wysyłania', p: ['Pięć dobrze przygotowanych aplikacji w tygodniu daje więcej niż pięćdziesiąt jednakowych. W każdej zmień pierwsze dwa zdania i kolejność projektów.', 'Po trzydziestu aplikacjach bez odpowiedzi zmień CV lub projekt. Po pięciu rozmowach bez oferty zmień sposób przygotowania. Żeby wiedzieć, gdzie jesteś, zapisuj każdą aplikację z datą.'] },
      ],
      faq: [['Czy bootcamp wystarczy?', 'Daje porządek i tempo, ale sam certyfikat przekonuje niewielu. Liczy się to, co zbudujesz potem.'], ['Czy na początek pracować za darmo?', 'Krótki, jasno opisany staż może mieć sens. Miesiące bezpłatnej pracy nad produktem firmy nie.']],
      action: { text: 'Zobacz oferty dla juniorów i sprawdź, która umiejętność otwiera ich najwięcej.', label: 'Pokaż oferty dla juniorów', page: 'offers', query: '?level=1' },
    },
  },
  negotiate: {
    en: {
      title: 'IT salary negotiation: B2B and employment', h1: 'IT salary negotiation step by step', short: 'Talking about pay', icon: 'coin',
      description: 'How to prepare an amount, answer the question about expectations, compare B2B with an employment contract and negotiate more than money.',
      lead: 'Negotiation begins before the first call, when you count what you need and what the offer really contains.',
      sections: [
        { h: 'Prepare three numbers', list: ['The amount below which you say no, counted from your costs', 'The amount you will be glad about, based on ranges in adverts for the same level', 'The amount you say first, a little above the second one and easy to justify'] },
        { h: 'The question about expectations', p: ['If the advert has a range, refer to it: "The upper half of the range fits my experience with payments." If there is none, ask for it before you name an amount.', 'Give one amount and one type of contract, for example "18 000 PLN net on an invoice, with 20 paid days off". Without the contract the number means nothing.'] },
        { h: 'What to compare besides the amount', table: { head: ['Item', 'Employment contract in Poland', 'B2B'], rows: [['Days off', '20 or 26 paid days by law', 'Only what the contract gives'], ['Sickness', 'Sick pay by law', 'Benefit from voluntary insurance, counted from a low base'], ['Notice', 'Set by law, from two weeks to three months', 'Any, agreed in the contract'], ['Equipment', 'Given by the company', 'Often your own cost, sometimes provided'], ['Contributions', 'Counted from the whole pay', 'Usually from the lowest base, so a lower pension'], ['Responsibility', 'Limited by law', 'As in the contract, so read the limit']] } },
        { h: 'When the company says no', p: ['Ask what would have to happen for the amount to be possible and when it may be discussed again. Write the date down in the contract or an e-mail.', 'You can also ask for things other than money: paid days off on B2B, a shorter notice period, a training budget, work from home on fixed days.'] },
      ],
      faq: [['Should I say how much I earn now?', 'You do not have to. Answer with what you expect in the new role.'], ['Is it safe to negotiate after an offer?', 'A calm request with reasons rarely ends the talks. Threatening with another offer that does not exist does.']],
      action: { text: 'Count both contracts on your own amounts, with days off and costs.', label: 'Open the calculator', page: 'calculator' },
    },
    pl: {
      title: 'Negocjowanie wynagrodzenia w IT: B2B i UoP', h1: 'Negocjowanie wynagrodzenia w IT krok po kroku', short: 'Rozmowa o pieniądzach', icon: 'coin',
      description: 'Jak przygotować kwotę, odpowiedzieć na pytanie o oczekiwania, porównać B2B z umową o pracę i negocjować nie tylko pieniądze.',
      lead: 'Negocjacje zaczynają się przed pierwszą rozmową, gdy liczysz, ile potrzebujesz i co naprawdę zawiera oferta.',
      sections: [
        { h: 'Przygotuj trzy liczby', list: ['Kwota, poniżej której odmawiasz, policzona z Twoich kosztów', 'Kwota, która Cię ucieszy, oparta na widełkach z ogłoszeń dla tego samego poziomu', 'Kwota, którą mówisz jako pierwszą, trochę wyższa od drugiej i łatwa do uzasadnienia'] },
        { h: 'Pytanie o oczekiwania', p: ['Jeśli ogłoszenie ma widełki, odnieś się do nich: „Górna połowa widełek pasuje do mojego doświadczenia z płatnościami”. Jeśli ich nie ma, zapytaj o nie, zanim podasz kwotę.', 'Podaj jedną kwotę i jeden rodzaj umowy, na przykład „18 000 zł netto na fakturze, z 20 płatnymi dniami wolnymi”. Bez umowy liczba nic nie znaczy.'] },
        { h: 'Co porównać poza kwotą', table: { head: ['Element', 'Umowa o pracę', 'B2B'], rows: [['Dni wolne', '20 lub 26 płatnych dni z ustawy', 'Tylko to, co daje umowa'], ['Choroba', 'Wynagrodzenie i zasiłek z ustawy', 'Zasiłek z dobrowolnego ubezpieczenia, od niskiej podstawy'], ['Wypowiedzenie', 'Z ustawy, od dwóch tygodni do trzech miesięcy', 'Dowolne, zapisane w umowie'], ['Sprzęt', 'Zapewnia firma', 'Często Twój koszt, czasem zapewniony'], ['Składki', 'Liczone od całej pensji', 'Zwykle od najniższej podstawy, więc niższa emerytura'], ['Odpowiedzialność', 'Ograniczona ustawą', 'Taka jak w umowie, więc sprawdź limit']] } },
        { h: 'Gdy firma mówi „nie”', p: ['Zapytaj, co musi się stać, żeby ta kwota była możliwa, i kiedy można do tego wrócić. Zapisz datę w umowie albo w wiadomości.', 'Możesz też poprosić o coś innego niż pieniądze: płatne dni wolne na B2B, krótsze wypowiedzenie, budżet na szkolenia, stałe dni pracy z domu.'] },
      ],
      faq: [['Czy muszę mówić, ile teraz zarabiam?', 'Nie. Odpowiedz, czego oczekujesz na nowym stanowisku.'], ['Czy negocjowanie po otrzymaniu oferty jest bezpieczne?', 'Spokojna prośba z uzasadnieniem rzadko kończy rozmowy. Kończy je straszenie inną ofertą, której nie ma.']],
      action: { text: 'Policz obie umowy na własnych kwotach, z dniami wolnymi i kosztami.', label: 'Otwórz kalkulator', page: 'calculator' },
    },
  },
};
