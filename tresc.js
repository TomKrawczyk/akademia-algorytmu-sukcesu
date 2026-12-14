window.ACADEMY = {
  id: 'algorytm',
  icon: '◆',
  kicker: 'Algorytm sukcesu',
  title: 'Akademia Algorytmu Sukcesu',
  subtitle: 'Sprzedaż jako rachunek, nie jako nastrój. Lejek, konwersje, prawo wielkich liczb, kalkulacja odwrotna i mierniki, które naprawdę mówią, gdzie jest problem. Kurs dla tych, którzy chcą wiedzieć, ile muszą zrobić — a nie mieć nadzieję, że wyjdzie.',
  chips: ['Lejek', 'Konwersje', 'Prawo wielkich liczb', 'KPI'],
  stats: [{ b: '8', l: 'modułów' }, { b: '4', l: 'etapy lejka' }, { b: '90', l: 'dni planu' }],
  intro: [
    { t: 'p', v: 'Wynik sprzedażowy nie jest wypadkową talentu i szczęścia. Jest iloczynem trzech rzeczy, z których każdą można zmierzyć i poprawić: liczby prób, jakości konwersji i wartości transakcji. Ten kurs uczy, jak te trzy elementy policzyć, a potem systematycznie podnosić.' },
    { t: 'p', v: 'Nie chodzi o to, żeby zamienić sprzedaż w tabelkę. Chodzi o to, żeby wiedzieć, kiedy masz zły tydzień, a kiedy zły proces — bo to dwie różne rzeczy i wymagają różnych reakcji.' }
  ],
  parts: [
    {
      name: 'Część I — Arytmetyka wyniku',
      modules: [
        {
          n: '01',
          title: 'Sprzedaż to proces liczbowy',
          lede: 'Trzy dźwignie, które składają się na każdy wynik — i dlaczego większość ludzi pcha tylko jedną.',
          blocks: [
            { t: 'p', v: 'Każdy wynik sprzedażowy można rozłożyć na trzy czynniki: <b>liczba okazji</b> (ile razy próbujesz), <b>konwersja</b> (jaki procent prób zamienia się w umowę) i <b>wartość</b> (ile zarabiasz na jednej umowie). Wynik to ich iloczyn.' },
            { t: 'tiles', items: [
              { big: 'Aktywność', lbl: 'ile rozmów, spotkań, ofert — na tydzień' },
              { big: 'Konwersja', lbl: 'jaki procent przechodzi dalej na każdym etapie' },
              { big: 'Wartość', lbl: 'średnia wartość i marża jednej transakcji' }
            ] },
            { t: 'p', v: 'Kiedy wynik spada, reakcja domyślna jest zawsze taka sama: więcej aktywności. Czasem to właściwe. Ale jeśli problem leży w konwersji, więcej aktywności oznacza więcej strat czasu — i szybsze wypalenie. Zanim dodasz pracy, sprawdź, która dźwignia jest naprawdę słaba.' },
            { t: 'h', v: 'Test trzech dźwigni' },
            { t: 'tbl', head: ['Objaw', 'Prawdopodobna dźwignia', 'Ruch'], rows: [
              ['mało rozmów, dobra konwersja', 'aktywność', 'więcej prób, lepsza lista'],
              ['dużo rozmów, słaba konwersja', 'konwersja', 'jakość otwarcia i diagnozy'],
              ['dobra konwersja, niska wartość', 'wartość', 'większe transakcje, wyższa marża'],
              ['wszystko przeciętne', 'proces', 'jeden etap do poprawy na kwartał']
            ] },
            { t: 'quote', v: 'Nie da się poprawić wszystkiego naraz. Da się poprawić jedną rzecz na kwartał — i po roku mieć inny wynik.' }
          ],
          key: [
            'Wynik = aktywność × konwersja × wartość.',
            'Więcej pracy nie naprawi słabej konwersji.',
            'Poprawiaj jedną dźwignię na kwartał.'
          ],
          quiz: {
            q: 'Masz dużo rozmów, ale mało umów. Którą dźwignię poprawiasz?',
            opts: ['Aktywność', 'Konwersję', 'Wartość', 'Wszystkie naraz'],
            a: 1,
            why: 'Więcej rozmów przy tej samej konwersji da proporcjonalnie więcej strat. Najpierw popraw jakość rozmów, potem zwiększaj wolumen.'
          }
        },
        {
          n: '02',
          title: 'Lejek: etapy i konwersje',
          lede: 'Cztery etapy, ich definicje i jeden przykład policzony od góry do dołu.',
          blocks: [
            { t: 'p', v: 'Lejek jest użyteczny tylko wtedy, gdy każdy etap ma jasną definicję. „Spotkanie” raz oznacza rozmowę przez telefon, raz wizytę na obiekcie — i wtedy dane kłamią. Definicje muszą być tak konkretne, żeby dwóch handlowców zakwalifikowało ten sam przypadek tak samo.' },
            { t: 'h', v: 'Cztery etapy i ich definicje' },
            { t: 'tbl', head: ['Etap', 'Definicja operacyjna', 'Dowód'], rows: [
              ['Kontakt', 'rozmowa z decydentem lub osobą wpływającą, > 2 min', 'notatka w CRM'],
              ['Spotkanie / wizja', 'spotkanie z ustalonym celem i obecnym decydentem', 'data w kalendarzu'],
              ['Oferta', 'dokument z ceną wysłany po diagnozie', 'wersja i data'],
              ['Umowa', 'podpisany dokument lub wpłata zaliczki', 'skan / przelew']
            ] },
            { t: 'p', v: 'Przykład dla jednego handlowca w miesiącu: 300 prób telefonicznych, 120 kontaktów, 36 spotkań, 20 ofert, 5 umów. Konwersje: próba→kontakt 40%, kontakt→spotkanie 30%, spotkanie→oferta 56%, oferta→umowa 25%.' },
            { t: 'psy', v: '<b>Dlaczego to działa:</b> rozbicie wyniku na etapy zamienia „sprzedaż mi nie idzie” w konkretne zdanie: „mam problem z zamianą spotkań w oferty”. A problem z definicją i etapem da się naprawić — z poczuciem niemocy nie.' },
            { t: 'warn', v: '<b>Nie porównuj konwersji między handlowcami bez porównania list.</b> Jeden dzwoni do ciepłych leadów, drugi do bazy z 2019 roku. Różnica konwersji będzie wynikać z listy, nie z umiejętności.' }
          ],
          key: [
            'Każdy etap potrzebuje definicji operacyjnej i dowodu.',
            'Konwersje liczone per etap pokazują, gdzie jest problem.',
            'Porównuj handlowców tylko przy porównywalnych listach.'
          ],
          quiz: {
            q: 'Po co etapom lejka przypisywać „dowód” (notatka, data, dokument)?',
            opts: ['Dla porządku', 'Żeby dane były porównywalne i nie zależały od interpretacji', 'Żeby raportować do zarządu', 'Żeby zwiększyć liczbę etapów'],
            a: 1,
            why: 'Bez dowodu każdy handlowiec liczy inaczej, a statystyka przestaje opisywać rzeczywistość. Dowód czyni etap weryfikowalnym.'
          }
        },
        {
          n: '03',
          title: 'Prawo wielkich liczb w praktyce',
          lede: 'Jak odróżnić zły tydzień od złej metody — i dlaczego 20 prób nic nie mówi.',
          blocks: [
            { t: 'p', v: 'Przy małej liczbie prób wynik jest zdominowany przez losowość. Jeśli twoja realna skuteczność to 20%, to przy 10 próbach możesz mieć 0 umów i nie znaczy to, że metoda nie działa. Przy 100 próbach 0 umów znaczy już bardzo wiele.' },
            { t: 'h', v: 'Ile prób, żeby cokolwiek powiedzieć' },
            { t: 'tbl', head: ['Liczba prób', 'Co można wnioskować'], rows: [
              ['10', 'nic — to szum'],
              ['30', 'kierunek, bardzo niepewny'],
              ['100', 'przybliżony poziom konwersji'],
              ['300+', 'porównanie metod i handlowców']
            ] },
            { t: 'p', v: 'Praktyczny wniosek: nie zmieniaj metody po dwóch nieudanych dniach. Ustal minimalną próbę (np. 100 kontaktów), po której oceniasz wynik. Inaczej będziesz zmieniał strategię co tydzień i nigdy nie dowiesz się, co działa.' },
            { t: 'psy', v: '<b>Błąd małej próby:</b> mózg szuka wzorców nawet tam, gdzie ich nie ma. Trzy nieudane telefony z rzędu uruchamiają wniosek „dziś nikt nie odbiera”, a to tylko wariancja. Zapisywanie wyników chroni przed tym lepiej niż silna wola.' },
            { t: 'warn', v: '<b>Wariancja działa w obie strony.</b> Trzy umowy z rzędu nie znaczą, że znalazłeś genialną metodę. Mogłeś po prostu trafić na ciepłą listę. Zanim uznasz metodę za odkrycie, powtórz ją na kolejnej setce.' }
          ],
          key: [
            'Mała próba to szum, nie sygnał.',
            'Ustal minimalną próbę przed oceną metody.',
            'Sukces z małej próby też bywa przypadkiem.'
          ],
          quiz: {
            q: 'Po 12 telefonach masz zero spotkań. Co robisz?',
            opts: ['Zmieniasz skrypt', 'Kontynuujesz do ustalonej minimalnej próby (np. 100) i wtedy oceniasz', 'Zmieniasz branżę', 'Wnioskujesz, że telefonowanie nie działa'],
            a: 1,
            why: '12 prób to szum statystyczny. Zmiana metody na takiej podstawie prowadzi do ciągłego zmieniania wszystkiego i braku wniosków.'
          }
        }
      ]
    },
    {
      name: 'Część II — Planowanie',
      modules: [
        {
          n: '04',
          title: 'Kalkulacja odwrotna',
          lede: 'Od celu do liczby rozmów dziennie — konkretny rachunek krok po kroku.',
          blocks: [
            { t: 'p', v: 'Kalkulacja odwrotna to najprostsze i najbardziej niedoceniane narzędzie w sprzedaży. Zamiast pytać „ile uda się zrobić”, pytasz „ile trzeba zrobić, żeby osiągnąć cel” — i schodzisz w dół lejka.' },
            { t: 'h', v: 'Przykład: cel 100 000 zł sprzedaży miesięcznie' },
            { t: 'tbl', head: ['Etap', 'Założenie', 'Wynik'], rows: [
              ['Cel', '100 000 zł / mies.', '—'],
              ['Średnia wartość umowy', '20 000 zł', '5 umów'],
              ['Oferta → umowa', '25%', '20 ofert'],
              ['Spotkanie → oferta', '60%', '34 spotkania'],
              ['Kontakt → spotkanie', '30%', '112 kontaktów'],
              ['Próba → kontakt', '40%', '280 prób'],
              ['Dni robocze', '21', '13 prób i 5 kontaktów dziennie']
            ] },
            { t: 'p', v: 'Ten rachunek zmienia charakter pracy. „Muszę sprzedać za 100 tysięcy” to stres bez planu. „Muszę wykonać 13 prób dziennie” to zadanie, które da się odhaczyć. Pierwsze zależy od klientów, drugie od ciebie.' },
            { t: 'psy', v: '<b>Dlaczego to działa psychologicznie:</b> kontrola przenosi się z wyniku (którego nie kontrolujesz) na aktywność (którą kontrolujesz). To jedna z niewielu technik, która realnie zmniejsza lęk przed dzwonieniem.' },
            { t: 'warn', v: '<b>Założenia trzeba sprawdzić.</b> Kalkulacja z sufitu daje fałszywe poczucie precyzji. Weź własne dane z ostatnich trzech miesięcy, a jeśli ich nie ma — przyjmij ostrożne i zweryfikuj po miesiącu.' }
          ],
          key: [
            'Zejdź od celu do dziennej aktywności przez konwersje.',
            'Kontrola przenosi się z wyniku na aktywność.',
            'Założenia bierz z własnych danych, nie z optymizmu.'
          ],
          quiz: {
            q: 'Cel: 6 umów, konwersja oferta→umowa 30%. Ile ofert potrzebujesz?',
            opts: ['12', '20', '30', '60'],
            a: 1,
            why: '6 / 0,30 = 20 ofert. To prosta kalkulacja odwrotna: dzielisz cel przez konwersję etapu.'
          }
        },
        {
          n: '05',
          title: 'KPI: wyprzedzające i opóźnione',
          lede: 'Dlaczego liczba umów nie mówi ci nic o tym, co robić w poniedziałek.',
          blocks: [
            { t: 'p', v: 'Wskaźniki opóźnione (lagging) pokazują wynik, który już się stał: sprzedaż, marża, liczba umów. Są ważne, ale nie wpływają na przyszłość — nie da się ich „poprawić” w tym tygodniu. Wskaźniki wyprzedzające (leading) opisują działania, które ten wynik tworzą: liczba kontaktów, jakość rozmów, liczba ofert po diagnozie.' },
            { t: 'tbl', head: ['Wskaźnik', 'Typ', 'Czy możesz go zmienić dziś?'], rows: [
              ['Sprzedaż miesięczna', 'opóźniony', 'nie'],
              ['Liczba umów', 'opóźniony', 'nie'],
              ['Liczba kontaktów z decydentem', 'wyprzedzający', 'tak'],
              ['Rozmowy > 2 min', 'wyprzedzający', 'tak'],
              ['Oferty wysłane po diagnozie', 'wyprzedzający', 'tak'],
              ['Terminy potwierdzone w 24h', 'wyprzedzający', 'tak']
            ] },
            { t: 'p', v: 'Dobra tablica wyników ma dwa lub trzy wskaźniki wyprzedzające i jeden opóźniony. Więcej niż pięć liczb oznacza, że nikt na nie nie patrzy.' },
            { t: 'h', v: 'Jak dobrać swoje dwa wskaźniki' },
            { t: 'ol', v: [
              'znajdź etap lejka z najsłabszą konwersją',
              'wybierz działanie, które na ten etap wpływa bezpośrednio',
              'ustal tygodniową normę (liczbę, nie procent)',
              'sprawdzaj raz w tygodniu, nie codziennie'
            ] },
            { t: 'warn', v: '<b>Nie mierz wszystkiego, co da się zmierzyć.</b> Wskaźniki, które nie zmieniają decyzji, są kosztem: czas na raportowanie i złudzenie kontroli. Lepiej dwa trafne niż dziesięć przypadkowych.' }
          ],
          key: [
            'Wskaźniki opóźnione opisują przeszłość, wyprzedzające tworzą przyszłość.',
            'Dwa, trzy wyprzedzające plus jeden opóźniony — to wystarczy.',
            'Wybierz wskaźnik pod najsłabszy etap lejka.'
          ],
          quiz: {
            q: 'Który wskaźnik jest wyprzedzający?',
            opts: ['Marża kwartalna', 'Liczba kontaktów z decydentem', 'Liczba podpisanych umów', 'Sprzedaż roczna'],
            a: 1,
            why: 'Kontakty z decydentem to działanie, które możesz zwiększyć w tym tygodniu i które przełoży się na wynik później. Pozostałe opisują stan już osiągnięty.'
          }
        }
      ]
    },
    {
      name: 'Część III — Dane i iteracja',
      modules: [
        {
          n: '06',
          title: 'Dane, które kłamią',
          lede: 'Sześć sposobów, w jakie CRM i raporty mówią nieprawdę — i jak temu zapobiec.',
          blocks: [
            { t: 'p', v: 'Najgorszy raport to taki, któremu się wierzy, a który jest nieprawdziwy. W sprzedaży zdarza się to regularnie, bo dane wprowadza człowiek, który ma własny interes w tym, jak wyglądają.' },
            { t: 'tbl', head: ['Problem', 'Jak się objawia', 'Zapobieganie'], rows: [
              ['etapy „na wyrost”', 'wszystko jest na etapie „oferta”', 'definicje + dowód etapu'],
              ['duplikaty', 'jeden klient liczony trzy razy', 'dedup po NIP i telefonie'],
              ['brak przegranych', 'zero „utraconych”, wszyscy „w trakcie”', 'obowiązkowy powód przegranej'],
              ['stare rekordy', 'lejki pełne spraw sprzed roku', 'automatyczne wygaszanie po 90 dniach'],
              ['selekcja', 'raportujemy tylko udane kampanie', 'zapis wszystkich prób, także nieudanych'],
              ['ręczne poprawki', 'liczby nie zgadzają się z systemem', 'jedno źródło prawdy']
            ] },
            { t: 'h', v: 'Zasada jednego źródła' },
            { t: 'p', v: 'Każda liczba, którą raportujesz, musi pochodzić z jednego miejsca — systemu, nie Excela obok systemu. Jeśli dane są w dwóch miejscach, prędzej czy później będą się różnić, a wtedy nikt nie wie, którym wierzyć.' },
            { t: 'psy', v: '<b>Selekcja wyników:</b> pamiętamy udane przypadki i zapominamy nieudane. To dlatego „moja metoda działa” bywa prawdą o trzech rozmowach i nieprawdą o trzydziestu. Zapis wszystkich prób jest lekarstwem na pamięć.' },
            { t: 'warn', v: '<b>Nie karz za dane.</b> Jeśli handlowiec wie, że wpisanie „utracone” pogorszy jego ocenę, nigdy tego nie wpisze. System, który karze za prawdę, produkuje fikcję.' }
          ],
          key: [
            'Etapy na wyrost i brak przegranych to najczęstsze źródła fikcji w CRM.',
            'Jedno źródło prawdy: system, nie Excel obok systemu.',
            'Jeśli karzesz za dane, dostajesz fikcję.'
          ],
          quiz: {
            q: 'W CRM nikt nie ma etapu „utracone”. Co to oznacza?',
            opts: ['Wszyscy klienci są aktywni', 'Dane są zafałszowane — najprawdopodobniej handlowcy boją się wpisywać porażki', 'Doskonała skuteczność', 'Błąd systemu'],
            a: 1,
            why: 'W realnej sprzedaży zawsze jest część przegranych. Ich brak oznacza, że etap nie jest używany, a lejek pokazuje nieprawdę.'
          }
        },
        {
          n: '07',
          title: 'Testowanie i iteracja',
          lede: 'Jak zmieniać jedną rzecz naraz i wiedzieć, czy zadziałała.',
          blocks: [
            { t: 'p', v: 'Iteracja to nie „próbujemy różnych rzeczy”. To kontrolowana zmiana jednej zmiennej, z pomiarem przed i po. Jeśli zmienisz skrypt, listę i porę dzwonienia w jednym tygodniu, nie dowiesz się, co zadziałało.' },
            { t: 'h', v: 'Cykl w czterech krokach' },
            { t: 'ol', v: [
              '<b>Zmier</b> — zapisz stan wyjściowy: konwersja na wybranym etapie',
              '<b>Zmień jedną rzecz</b> — np. tylko pierwsze zdanie otwarcia',
              '<b>Zbierz próbę</b> — minimum 100 kontaktów albo dwa tygodnie',
              '<b>Porównaj i zdecyduj</b> — zostaw, odrzuć, powtórz test'
            ] },
            { t: 'h', v: 'Co warto testować w pierwszej kolejności' },
            { t: 'ul', v: [
              'pierwsze zdanie otwarcia (największy wpływ na długość rozmowy)',
              'pytanie diagnostyczne (wpływ na jakość spotkań)',
              'sposób domknięcia: dwa terminy vs pytanie otwarte',
              'porę dzwonienia i dzień tygodnia',
              'temat maila follow-up'
            ] },
            { t: 'psy', v: '<b>Efekt Hawthorne’a:</b> samo mierzenie zmienia zachowanie. Handlowiec, który wie, że liczy się długość rozmów, zaczyna prowadzić dłuższe rozmowy — niekoniecznie lepsze. Dlatego mierz wynik etapu, nie tylko samą aktywność.' },
            { t: 'quote', v: 'Nie potrzebujesz lepszej metody. Potrzebujesz sposobu, żeby sprawdzić, która metoda jest lepsza.' }
          ],
          key: [
            'Jedna zmienna na test, minimum 100 kontaktów lub dwa tygodnie.',
            'Testuj w pierwszej kolejności otwarcie i domknięcie.',
            'Sam pomiar zmienia zachowanie — mierz wyniki etapów, nie tylko aktywność.'
          ],
          quiz: {
            q: 'Zmieniasz skrypt, listę i porę dzwonienia w jednym tygodniu. Co zyskujesz?',
            opts: ['Więcej danych', 'Nic — nie dowiesz się, co zadziałało', 'Lepszy wynik', 'Szybszy wniosek'],
            a: 1,
            why: 'Przy kilku zmianach naraz nie da się przypisać efektu do przyczyny. Test traci wartość informacyjną.'
          }
        },
        {
          n: '08',
          title: 'Plan 90 dni z liczbami',
          lede: 'Cel, aktywność, przegląd — i konkretny harmonogram pierwszego kwartału.',
          blocks: [
            { t: 'p', v: 'Plan sprzedażowy, który działa, ma trzy cechy: jest liczbowy, jest tygodniowy i ma jedno miejsce, w którym się go sprawdza. Poniżej szkielet do wypełnienia własnymi danymi.' },
            { t: 'h', v: 'Miesiąc 1 — pomiar bez zmian' },
            { t: 'ul', v: [
              'zapisuj wszystkie próby, nie tylko udane',
              'policz konwersje na czterech etapach lejka',
              'ustal definicje etapów i dowody',
              'efekt: wiesz, gdzie jest najsłabsze ogniwo'
            ] },
            { t: 'h', v: 'Miesiąc 2 — jedna zmiana' },
            { t: 'ul', v: [
              'wybierz jeden etap i jedną zmianę',
              'ustal minimalną próbę (100 kontaktów)',
              'nie zmieniaj niczego innego przez cały miesiąc',
              'efekt: wiesz, czy zmiana działa'
            ] },
            { t: 'h', v: 'Miesiąc 3 — skalowanie' },
            { t: 'ul', v: [
              'zostaw to, co zadziałało, odrzuć resztę',
              'przelicz kalkulację odwrotną na nowych konwersjach',
              'ustal normę dzienną i tygodniową',
              'efekt: masz proces, nie serię prób'
            ] },
            { t: 'h', v: 'Tygodniowy przegląd w pięciu liczbach' },
            { t: 'tbl', head: ['Liczba', 'Pytanie'], rows: [
              ['próby', 'czy wykonałem normę?'],
              ['kontakty > 2 min', 'czy otwarcie działa?'],
              ['umówione kroki', 'czy domykam?'],
              ['oferty po diagnozie', 'czy prezentuję za wcześnie?'],
              ['umowy', 'jaki jest wynik?']
            ] },
            { t: 'quote', v: 'Algorytm sukcesu nie jest sekretem. Jest nim konsekwencja w liczeniu i cierpliwość w testowaniu.' }
          ],
          key: [
            'Miesiąc 1: pomiar. Miesiąc 2: jedna zmiana. Miesiąc 3: skalowanie.',
            'Tygodniowy przegląd w pięciu liczbach.',
            'Konsekwencja w liczeniu waży więcej niż genialna metoda.'
          ],
          quiz: {
            q: 'Co robisz w pierwszym miesiącu planu 90 dni?',
            opts: ['Zmieniasz skrypt', 'Mierzysz konwersje i ustalasz definicje etapów, bez zmian', 'Zwiększasz aktywność o 50%', 'Zatrudniasz kogoś'],
            a: 1,
            why: 'Bez pomiaru stanu wyjściowego nie wiesz, czy późniejsza zmiana cokolwiek dała. Pierwszy miesiąc jest diagnostyczny.'
          }
        }
      ]
    }
  ]
};
