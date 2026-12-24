/* Texts shared by the sample offers: typical duties of each role and three ways of recruiting. Each offer takes a fixed part of them. */
import type { Locale, Offer, RoleId } from '@/lib/types';

const DUTIES: Record<RoleId, [en: string, pl: string][]> = {
  frontend: [
    ['Build screens from designs and suggest changes when something will not work on a phone', 'Budowanie ekranów z projektów i zgłaszanie zmian, gdy coś nie zadziała na telefonie'],
    ['Measure loading time and fix what slows a page down', 'Mierzenie czasu ładowania i usuwanie tego, co spowalnia stronę'],
    ['Check every new part with a keyboard and a screen reader', 'Sprawdzanie każdej nowej części z klawiaturą i czytnikiem ekranu'],
    ['Agree on the shape of data with backend developers before writing code', 'Ustalanie kształtu danych z zespołem backendu przed pisaniem kodu'],
    ['Review the code of two or three colleagues a day', 'Przeglądanie kodu dwóch lub trzech osób dziennie'],
    ['Write tests for the paths that bring money', 'Pisanie testów dla ścieżek, które przynoszą pieniądze'],
  ],
  backend: [
    ['Design endpoints and describe them so that nobody has to ask', 'Projektowanie endpointów i opisywanie ich tak, żeby nikt nie musiał pytać'],
    ['Read query plans and fix slow queries', 'Czytanie planów zapytań i naprawianie wolnych zapytań'],
    ['Change the database without stopping the service', 'Zmienianie bazy danych bez zatrzymywania usługi'],
    ['Write tests of errors and lost connections, not only of success', 'Pisanie testów błędów i zerwanych połączeń, nie tylko udanych ścieżek'],
    ['Take an on-call shift once in six weeks', 'Dyżur raz na sześć tygodni'],
    ['Split work into changes small enough to review in a quarter of an hour', 'Dzielenie pracy na zmiany, które da się sprawdzić w kwadrans'],
  ],
  fullstack: [
    ['Take a feature from the database to the screen', 'Prowadzenie funkcji od bazy danych po ekran'],
    ['Talk to the people who use the panel every day', 'Rozmowy z ludźmi, którzy codziennie używają panelu'],
    ['Keep types shared between the server and the browser', 'Utrzymywanie wspólnych typów między serwerem a przeglądarką'],
    ['Decide what belongs in a library and what does not', 'Decydowanie, co trafia do biblioteki, a co nie'],
    ['Watch errors after each release and fix them the same day', 'Śledzenie błędów po każdym wydaniu i naprawianie ich tego samego dnia'],
    ['Describe decisions in short notes next to the code', 'Opisywanie decyzji w krótkich notatkach obok kodu'],
  ],
  mobile: [
    ['Build screens that stay usable with one hand', 'Budowanie ekranów, które da się obsłużyć jedną ręką'],
    ['Keep the app working without a connection and synchronise it later', 'Utrzymywanie działania bez sieci i późniejsza synchronizacja'],
    ['Prepare releases and answer remarks from the stores', 'Przygotowywanie wydań i odpowiadanie na uwagi sklepów'],
    ['Lower the use of battery and data', 'Zmniejszanie zużycia baterii i danych'],
    ['Read crash reports and close the most frequent one each week', 'Czytanie raportów o awariach i usuwanie najczęstszej co tydzień'],
    ['Test on old phones as well as on the newest ones', 'Testowanie na starych telefonach, nie tylko na najnowszych'],
  ],
  devops: [
    ['Describe the whole infrastructure in code and review it like code', 'Opisywanie całej infrastruktury w kodzie i przeglądanie jej jak kodu'],
    ['Shorten the way from a commit to production', 'Skracanie drogi od commita do produkcji'],
    ['Set alerts that wake people only when it is needed', 'Ustawianie alertów, które budzą ludzi tylko wtedy, gdy trzeba'],
    ['Test restoring backups, not only making them', 'Testowanie odtwarzania kopii, a nie tylko ich robienia'],
    ['Lead short reviews after incidents without looking for the guilty', 'Prowadzenie krótkich podsumowań awarii bez szukania winnych'],
    ['Watch the bill for the cloud and cut what nobody uses', 'Pilnowanie rachunku za chmurę i wycinanie tego, czego nikt nie używa'],
  ],
  data: [
    ['Clean data and write down where it comes from', 'Czyszczenie danych i zapisywanie, skąd pochodzą'],
    ['Agree with the business on what exactly is being counted', 'Ustalanie z biznesem, co dokładnie jest liczone'],
    ['Check whether a simple rule would do before training a model', 'Sprawdzanie, czy wystarczy prosta reguła, zanim powstanie model'],
    ['Automate daily jobs and watch their quality', 'Automatyzowanie codziennych zadań i pilnowanie ich jakości'],
    ['Show results so that a person outside the team understands them', 'Pokazywanie wyników tak, żeby rozumiała je osoba spoza zespołu'],
    ['Protect personal data at every step', 'Ochrona danych osobowych na każdym etapie'],
  ],
  qa: [
    ['Look for risks while a feature is still being described', 'Szukanie ryzyka już wtedy, gdy funkcja jest dopiero opisywana'],
    ['Describe faults so that they can be repeated at once', 'Opisywanie błędów tak, żeby dało się je od razu odtworzyć'],
    ['Decide what is worth automating and what is not', 'Decydowanie, co warto automatyzować, a czego nie'],
    ['Remove unstable tests instead of repeating them', 'Usuwanie niestabilnych testów zamiast ich powtarzania'],
    ['Prepare test data without real personal details', 'Przygotowywanie danych testowych bez prawdziwych danych osobowych'],
    ['Give a clear yes or no before each release', 'Jasne tak lub nie przed każdym wydaniem'],
  ],
  security: [
    ['Model threats together with the team that builds the feature', 'Modelowanie zagrożeń razem z zespołem, który buduje funkcję'],
    ['Confirm that a found weakness can really be used', 'Potwierdzanie, że znaleziona słabość naprawdę da się wykorzystać'],
    ['Write reports with steps, risk and a way to repair', 'Pisanie raportów z krokami, ryzykiem i sposobem naprawy'],
    ['Check again after the repair', 'Ponowne sprawdzanie po naprawie'],
    ['Tune detection rules so that they raise fewer false alarms', 'Dostrajanie reguł wykrywania, żeby było mniej fałszywych alarmów'],
    ['Teach others with short examples from their own code', 'Uczenie innych na krótkich przykładach z ich własnego kodu'],
  ],
  design: [
    ['Talk to users before drawing the first screen', 'Rozmowy z użytkownikami przed narysowaniem pierwszego ekranu'],
    ['Draw all states: empty, loading, error and very long names', 'Projektowanie wszystkich stanów: pustego, ładowania, błędu i bardzo długich nazw'],
    ['Keep components in the library in order', 'Utrzymywanie porządku w bibliotece komponentów'],
    ['Test prototypes with five people and change them the same week', 'Testowanie prototypów z pięcioma osobami i poprawianie ich w tym samym tygodniu'],
    ['Explain decisions with what was seen, not with taste', 'Uzasadnianie decyzji tym, co zaobserwowano, a nie gustem'],
    ['Sit with developers until the screen is live', 'Praca z programistami, aż ekran trafi do użytkowników'],
  ],
  pm: [
    ['Keep one list of priorities that everybody can see', 'Utrzymywanie jednej, widocznej dla wszystkich listy priorytetów'],
    ['Write tasks with the reason for them, not only the content', 'Pisanie zadań z powodem, a nie tylko z treścią'],
    ['Tell the client bad news early', 'Wczesne przekazywanie klientowi złych wiadomości'],
    ['Remove meetings that decide nothing', 'Usuwanie spotkań, na których nic się nie rozstrzyga'],
    ['Plan from the pace of the last weeks and not from wishes', 'Planowanie według tempa ostatnich tygodni, a nie życzeń'],
    ['Check after the release whether the goal was reached', 'Sprawdzanie po wydaniu, czy osiągnięto cel'],
  ],
};

const PROCESS: Record<Locale, string[][]> = {
  en: [
    ['A call of 20 minutes about pay, contract and start date', 'A technical talk about a piece of your own code, 60 minutes', 'A meeting with the team and an answer within three working days'],
    ['A short form, with no letter needed', 'A paid task for one evening, or your public project in its place', 'A talk about the task and an offer in the same week'],
    ['A call with the person who will lead you', 'Work in a pair on a real problem, 90 minutes', 'A decision the next day, with reasons in either case'],
  ],
  pl: [
    ['Rozmowa telefoniczna, 20 minut: pieniądze, umowa i termin startu', 'Rozmowa techniczna o fragmencie Twojego kodu, 60 minut', 'Spotkanie z zespołem i odpowiedź w ciągu trzech dni roboczych'],
    ['Krótki formularz, bez listu motywacyjnego', 'Płatne zadanie na jeden wieczór albo Twój publiczny projekt zamiast niego', 'Rozmowa o zadaniu i oferta w tym samym tygodniu'],
    ['Rozmowa z osobą, która będzie Cię prowadzić', 'Praca w parze nad prawdziwym problemem, 90 minut', 'Decyzja następnego dnia, w obu przypadkach z uzasadnieniem'],
  ],
};

/** Stable number from the offer's address, so its texts never change between visits. */
const seed = (offer: Offer) => [...offer.id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) >>> 0, 7);

export function dutiesOf(offer: Offer, locale: Locale): string[] {
  const list = DUTIES[offer.role];
  const start = seed(offer) % list.length;
  return [0, 1, 2, 3].map((step) => list[(start + step) % list.length][locale === 'en' ? 0 : 1]);
}
export const processOf = (offer: Offer, locale: Locale): string[] => PROCESS[locale][seed(offer) % 3];
