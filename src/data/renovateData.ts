import countriesRaw from './countries.json';
import euTracksRaw from './euTracks.json';
import eventsRaw from './events.json';
import faqsRaw from './faqs.json';
import projectsRaw from './projects.json';
import videosRaw from './videos.json';
import {
  AktaEvent,
  ChecklistItemRecord,
  CountryRecord,
  EuTrackRecord,
  FaqRecord,
  GlossaryTermRecord,
  LangCode,
  LocalizedText,
  MicroVideoRecord,
  PartnerLanguage,
  ProjectRecord,
} from './types';

export * from './types';
export { UI_COPY } from './i18n';

export const PARTNER_LANGUAGES: PartnerLanguage[] = [
  { code: 'en-GB', shortTag: 'EN-GB', name: 'English (UK)' },
  { code: 'pt-PT', shortTag: 'PT-PT', name: 'Português (PT)' },
  { code: 'es-ES', shortTag: 'ES-ES', name: 'Español' },
  { code: 'it-IT', shortTag: 'IT-IT', name: 'Italiano' },
  { code: 'fr-FR', shortTag: 'FR-FR', name: 'Français' },
  { code: 'nl-BE', shortTag: 'NL-BE', name: 'Nederlands (BE)' },
  { code: 'pl-PL', shortTag: 'PL-PL', name: 'Polski' },
  { code: 'el-CY', shortTag: 'EL-CY', name: 'Ελληνικά (CY)' },
  { code: 'cs-CZ', shortTag: 'CS-CZ', name: 'Čeština' },
];

export const LANG_DEFAULT_JURISDICTION: Record<LangCode, string> = {
  'en-GB': 'EU',
  'pt-PT': 'PT',
  'es-ES': 'ES',
  'it-IT': 'IT',
  'fr-FR': 'FR',
  'nl-BE': 'BE',
  'pl-PL': 'PL',
  'el-CY': 'CY',
  'cs-CZ': 'CZ',
};

export function resolveText(text: LocalizedText, lang: LangCode): string {
  return text[lang] || text['en-GB'];
}

export const COUNTRIES: CountryRecord[] = countriesRaw as CountryRecord[];
export const EU_TRACKS: EuTrackRecord[] = euTracksRaw as EuTrackRecord[];
export const PROJECTS: ProjectRecord[] = projectsRaw as ProjectRecord[];
export const AKTA_EVENTS: AktaEvent[] = eventsRaw as AktaEvent[];
export const BRIEFING_VIDEOS: MicroVideoRecord[] = videosRaw as MicroVideoRecord[];
export const FAQS: FaqRecord[] = faqsRaw as FaqRecord[];

export function resolveDefaultLegalCheckCountry(_lang: LangCode): string {
  const individual = COUNTRIES.filter((c) => c.countryCode !== 'EU');
  return individual.some((c) => c.countryCode === 'PT')
    ? 'PT'
    : (individual[0]?.countryCode ?? 'PT');
}

export const CHECKLIST_ITEMS: ChecklistItemRecord[] = [
  {
    id: 'chk-derogation',
    category: 'legal_label',
    title: {
      'en-GB': 'National Aerial Derogation or Trial Permit Valid',
      'pt-PT': 'Derrogação Aérea Nacional ou Licença Experimental Válida',
      'es-ES': 'Excepción Aérea Nacional o Permiso Experimental Válido',
      'it-IT': 'Deroga Aerea Nazionale o Permesso Sperimentale Valido',
      'fr-FR': 'Dérogation Aérienne Nationale ou Permis Expérimental Valide',
      'nl-BE': 'Geldige Nationale Afwijking Luchtbespuiting of Proefvergunning',
      'pl-PL': 'Ważne Krajowe Odstępstwo dla Oprysku z Powietrza lub Zezwolenie Doświadczalne',
      'el-CY': 'Έγκυρη Εθνική Παρέκκλιση Αεροψεκασμού ή Πειραματική Άδεια',
      'cs-CZ': 'Platná Národní Výjimka pro Leteckou Aplikaci nebo Pokusné Povolení',
    },
    detail: {
      'en-GB':
        'Confirm an active Member State derogation, annual plan, or R&D permit and fulfil prior notification rules.',
      'pt-PT':
        'Confirmar derrogação nacional ativa, plano anual ou licença de I&D e cumprir a notificação prévia.',
      'es-ES':
        'Confirmar una excepción nacional vigente, plan anual o permiso de I+D y cumplir los plazos de aviso previo.',
      'it-IT':
        'Confermare una deroga nazionale attiva, un piano annuale o un permesso R&S e rispettare il preavviso.',
      'fr-FR':
        'Confirmer une dérogation nationale active, un plan annuel ou un permis R&D et respecter la déclaration préalable.',
      'nl-BE':
        'Bevestig een actieve nationale afwijking, jaarplan of O&O-vergunning en voldoe aan de voorafgaande meldplicht.',
      'pl-PL':
        'Potwierdź aktywne krajowe odstępstwo, plan roczny lub pozwolenie B+R oraz spełnij wymóg wcześniejszego zgłoszenia.',
      'el-CY':
        'Επιβεβαιώστε ενεργή εθνική παρέκκλιση, ετήσιο σχέδιο ή άδεια Ε&Α και τηρήστε τις υποχρεώσεις προηγούμενης κοινοποίησης.',
      'cs-CZ':
        'Ověřte platnou národní výjimku, roční plán či povolení VaV a splňte povinnosti předběžného ohlášení.',
    },
    refCode: 'Dir. 2009/128/EC',
  },
  {
    id: 'chk-ppp-label',
    category: 'legal_label',
    title: {
      'en-GB': 'PPP Explicitly Authorised for Aerial / UAS Use',
      'pt-PT': 'PPP Explicitamente Autorizado para Uso Aéreo / UAS',
      'es-ES': 'Producto Fitosanitario Autorizado Explícitamente para Uso Aéreo / UAS',
      'it-IT': 'Prodotto Fitosanitario Espressamente Autorizzato per Uso Aereo / UAS',
      'fr-FR': 'Produit Phytopharmaceutique Explicitement Autorisé par Voie Aérienne / UAS',
      'nl-BE': 'Gewasbeschermingsmiddel Uitdrukkelijk Toegelaten voor Luchtbespuiting / UAS',
      'pl-PL': 'Środek Ochrony Roślin Wyraźnie Dopuszczony do Oprysku z Powietrza / UAS',
      'el-CY': 'Φυτοπροστατευτικό Προϊόν Ρητά Εγκεκριμένο για Αεροψεκασμό / UAS',
      'cs-CZ': 'Přípravek na Ochranu Rostlin Výslovně Povolený pro Leteckou Aplikaci / UAS',
    },
    detail: {
      'en-GB':
        'Verify the plant protection product label or national derogation list covers UAS application and approved dose rates.',
      'pt-PT':
        'Confirmar que o rótulo do PPP ou a lista nacional autoriza aplicação por UAS e a dose aprovada.',
      'es-ES':
        'Verificar que la etiqueta del producto fitosanitario o la lista nacional autoriza la aplicación con UAS y su dosis.',
      'it-IT':
        'Verificare che l’etichetta del prodotto fitosanitario o la lista nazionale autorizzi l’impiego con UAS e la dose ammessa.',
      'fr-FR':
        'Vérifier que l’étiquette du produit phytopharmaceutique ou la liste nationale couvre l’application par UAS et la dose autorisée.',
      'nl-BE':
        'Controleer of het etiket van het gewasbeschermingsmiddel of de nationale lijst UAS-bespuiting en de toegelaten dosis dekt.',
      'pl-PL':
        'Sprawdź, czy etykieta środka ochrony roślin lub krajowy wykaz obejmuje aplikację UAS i zatwierdzone dawki.',
      'el-CY':
        'Βεβαιωθείτε ότι η ετικέτα του φυτοπροστατευτικού προϊόντος ή ο εθνικός κατάλογος καλύπτει εφαρμογή με UAS και εγκεκριμένες δόσεις.',
      'cs-CZ':
        'Ověřte, zda etiketa přípravku na ochranu rostlin nebo národní seznam povoluje aplikaci pomocí UAS a schválené dávky.',
    },
    refCode: 'Reg. (EC) 1107/2009',
  },
  {
    id: 'chk-sora',
    category: 'aviation_geozones',
    title: {
      'en-GB': 'Specific Category Operational Authorisation (OA / PDRA / LUC)',
      'pt-PT': 'Autorização Operacional de Categoria Específica (OA / PDRA / LUC)',
      'es-ES': 'Autorización Operacional en Categoría Específica (OA / PDRA / LUC)',
      'it-IT': 'Autorizzazione Operativa in Categoria Specifica (OA / PDRA / LUC)',
      'fr-FR': 'Autorisation d’Exploitation en Catégorie Spécifique (OA / PDRA / LUC)',
      'nl-BE': 'Operationele Vergunning in de Specifieke Categorie (OA / PDRA / LUC)',
      'pl-PL': 'Zezwolenie na Operację w Kategorii Szczególnej (OA / PDRA / LUC)',
      'el-CY': 'Επιχειρησιακή Άδεια στην Ειδική Κατηγορία (OA / PDRA / LUC)',
      'cs-CZ': 'Oprávnění k Provozu ve Specifické Kategorii (OA / PDRA / LUC)',
    },
    detail: {
      'en-GB':
        'Hold valid national civil aviation authorisation under SORA / SORA 2.5 covering spraying payloads.',
      'pt-PT':
        'Deter autorização válida da autoridade aeronáutica ao abrigo do SORA / SORA 2.5 para pulverização.',
      'es-ES':
        'Contar con autorización aeronáutica nacional válida bajo SORA / SORA 2.5 que cubra equipos de pulverización.',
      'it-IT':
        'Possedere autorizzazione aeronautica nazionale valida ai sensi di SORA / SORA 2.5 per carichi di irrorazione.',
      'fr-FR':
        'Détenir une autorisation nationale valide de l’aviation civile sous SORA / SORA 2.5 couvrant la pulvérisation.',
      'nl-BE':
        'Beschikken over een geldige nationale luchtvaartvergunning onder SORA / SORA 2.5 voor spuitapparatuur.',
      'pl-PL':
        'Posiadanie ważnego krajowego zezwolenia lotniczego w ramach SORA / SORA 2.5 obejmującego opryski.',
      'el-CY':
        'Κατοχή έγκυρης εθνικής αεροπορικής άδειας βάσει SORA / SORA 2.5 που καλύπτει εξοπλισμό ψεκασμού.',
      'cs-CZ':
        'Platné národní letecké oprávnění podle SORA / SORA 2.5 zahrnující postřiková zařízení.',
    },
    refCode: 'Reg. (EU) 2019/947 · SORA 2.5',
  },
  {
    id: 'chk-geozones',
    category: 'aviation_geozones',
    title: {
      'en-GB': 'Airspace Geo-Zones, NOTAMs & Controlled Ground Area Checked',
      'pt-PT':
        'Geozonas do Espaço Aéreo, NOTAMs e Área Controlada no Solo Verificados',
      'es-ES': 'Zonas Geográficas UAS, NOTAM y Área Terrestre Controlada Verificados',
      'it-IT': 'Zone Geografiche UAS, NOTAM e Area a Terra Controllata Verificate',
      'fr-FR': 'Zones Géographiques UAS, NOTAM et Zone Contrôlée au Sol Vérifiés',
      'nl-BE': 'UAS-Geografische Zones, NOTAMs en Gecontroleerd Grondgebied Gecheckt',
      'pl-PL': 'Strefy Geograficzne UAS, NOTAM i Kontrolowany Obszar Naziemny Sprawdzone',
      'el-CY': 'Γεωγραφικές Ζώνες UAS, NOTAM και Ελεγχόμενη Περιοχή Εδάφους Ελεγμένα',
      'cs-CZ': 'Zeměpisné Zóny UAS, NOTAM a Kontrolovaná Pozemní Oblast Ověřeny',
    },
    detail: {
      'en-GB':
        'Sync official national UAS geographical zones and secure ground access paths around the parcel.',
      'pt-PT':
        'Sincronizar geozonas UAS oficiais e controlar o acesso terrestre no perímetro da parcela.',
      'es-ES':
        'Sincronizar zonas geográficas UAS oficiales y asegurar los accesos terrestres en torno a la parcela.',
      'it-IT':
        'Sincronizzare le zone geografiche UAS ufficiali e mettere in sicurezza gli accessi a terra intorno alla parcella.',
      'fr-FR':
        'Synchroniser les zones géographiques UAS officielles et sécuriser les accès au sol autour de la parcelle.',
      'nl-BE':
        'Synchroniseer officiële nationale UAS-geografische zones en beveilig de grondtoegang rond het perceel.',
      'pl-PL':
        'Zsynchronizuj oficjalne krajowe strefy geograficzne UAS i zabezpiecz dostęp naziemny wokół działki.',
      'el-CY':
        'Συγχρονίστε τις επίσημες εθνικές γεωγραφικές ζώνες UAS και ασφαλίστε τις προσβάσεις εδάφους γύρω από το τεμάχιο.',
      'cs-CZ':
        'Synchronizujte oficiální národní zeměpisné zóny UAS a zajistěte pozemní přístupy kolem pozemku.',
    },
    refCode: 'EUROCAE ED-318',
  },
  {
    id: 'chk-credentials',
    category: 'aviation_geozones',
    title: {
      'en-GB': 'Dual Pilot & Phytosanitary Applicator Credentials',
      'pt-PT': 'Credenciais Duplas de Piloto e Aplicador Fitossanitário',
      'es-ES': 'Doble Acreditación de Piloto y Aplicador Fitosanitario',
      'it-IT': 'Doppia Abilitazione di Pilota e Applicatore Fitosanitario',
      'fr-FR': 'Double Qualification de Télépilote et d’Applicateur Phytosanitaire',
      'nl-BE': 'Dubbele Kwalificatie van Piloot en Fytosanitair Toepasser',
      'pl-PL': 'Podwójne Uprawnienia Pilota i Wykonawcy Zabiegów ŚOR',
      'el-CY': 'Διπλά Πιστοποιητικά Χειριστή και Εφαρμοστή Φυτοπροστατευτικών',
      'cs-CZ': 'Dvojí Oprávnění Pilota a Odborné Způsobilosti pro POR',
    },
    detail: {
      'en-GB':
        'Verify valid remote pilot Specific Category competency and national PPP applicator certification.',
      'pt-PT':
        'Confirmar competência de piloto remoto em Categoria Específica e cartão nacional de aplicador.',
      'es-ES':
        'Verificar competencia válida de piloto remoto en Categoría Específica y carné nacional de aplicador.',
      'it-IT':
        'Verificare l’abilitazione di pilota remoto in Categoria Specifica e il patentino fitosanitario nazionale.',
      'fr-FR':
        'Vérifier la compétence de télépilote en Catégorie Spécifique et la certification nationale d’applicateur.',
      'nl-BE':
        'Verifieer de bekwaamheid als piloot op afstand in de Specifieke Categorie en de nationale fytolicentie.',
      'pl-PL':
        'Potwierdź kompetencje pilota w Kategorii Szczególnej oraz krajowe zaświadczenie stosowania ŚOR.',
      'el-CY':
        'Επιβεβαιώστε έγκυρη ικανότητα χειριστή Ειδικής Κατηγορίας και εθνικό πιστοποιητικό εφαρμοστή φυτοπροστατευτικών.',
      'cs-CZ':
        'Ověřte platnou způsobilost pilota ve Specifické kategorii a národní osvědčení pro nakládání s POR.',
    },
    refCode: 'ISO 23665 · National Law',
  },
  {
    id: 'chk-equipment',
    category: 'safety_weather',
    title: {
      'en-GB': 'Approved Drift-Reducing Nozzles & Calibration Verified',
      'pt-PT': 'Bicos Antideriva Aprovados e Calibração Verificados',
      'es-ES': 'Boquillas Antideriva Aprobadas y Calibración Verificadas',
      'it-IT': 'Ugelli Antideriva Approvati e Taratura Verificata',
      'fr-FR': 'Buses Anti-Dérive Agréées et Calibrage Vérifiés',
      'nl-BE': 'Goedgekeurde Driftreducerende Doppen & Kalibratie Geverifieerd',
      'pl-PL': 'Zatwierdzone Rozpylacze Antyznoszeniowe i Kalibracja Sprawdzone',
      'el-CY': 'Εγκεκριμένα Ακροφύσια Μείωσης Παρασυρμού & Βαθμονόμηση Ελεγμένα',
      'cs-CZ': 'Schválené Protiúletové Trysky a Kalibrace Ověřeny',
    },
    detail: {
      'en-GB':
        'Confirm nozzle type, droplet spectrum, flow calibration, and terrain-following sensors match permit specifications.',
      'pt-PT':
        'Confirmar tipo de bico, espetro de gota, caudal calibrado e sensores de terreno conforme a autorização.',
      'es-ES':
        'Confirmar tipo de boquilla, espectro de gotas, caudal calibrado y sensores de seguimiento del terreno según el permiso.',
      'it-IT':
        'Confermare tipo di ugello, spettro delle gocce, portata tarata e sensori di quota rispetto alle specifiche del permesso.',
      'fr-FR':
        'Confirmer le type de buse, le spectre de gouttelettes, le débit calibré et les capteurs de suivi de terrain selon l’autorisation.',
      'nl-BE':
        'Bevestig doptype, druppelspectrum, debietkalibratie en terreinvolgsensoren conform de vergunning.',
      'pl-PL':
        'Potwierdź typ rozpylacza, widmo kropel, kalibrację wydatku i czujniki wysokości terenu zgodnie z zezwoleniem.',
      'el-CY':
        'Επιβεβαιώστε τύπο ακροφυσίου, φάσμα σταγονιδίων, βαθμονόμηση παροχής και αισθητήρες εδάφους βάσει της άδειας.',
      'cs-CZ':
        'Ověřte typ trysky, spektrum velikosti kapek, kalibraci průtoku a výškové senzory podle podmínek povolení.',
    },
    refCode: 'ISO 23117',
  },
  {
    id: 'chk-weather-buffers',
    category: 'safety_weather',
    title: {
      'en-GB': 'Mandatory Buffer Zones & Local Weather Suitability Logged',
      'pt-PT':
        'Zonas Tampão Obrigatórias e Condições Meteorológicas Registadas',
      'es-ES': 'Bandas de Seguridad Obligatorias y Condiciones Meteorológicas Registradas',
      'it-IT': 'Fasce di Rispetto Obbligatorie e Condizioni Meteo Registrate',
      'fr-FR': 'Zones Non Traitées (ZNT) Obligatoires et Conditions Météorologiques Relevées',
      'nl-BE': 'Verplichte Bufferzones & Lokale Weersomstandigheden Geregistreerd',
      'pl-PL': 'Obowiązkowe Strefy Buforowe i Warunki Pogodowe Zapisane',
      'el-CY': 'Υποχρεωτικές Ζώνες Ανάσχεσης & Καιρικές Συνθήκες Καταγεγραμμένες',
      'cs-CZ': 'Povinná Ochranná Pásma a Místní Počasí Zaznamenány',
    },
    detail: {
      'en-GB':
        'Mark statutory watercourse and bystander buffers and record wind/humidity within authorised permit conditions.',
      'pt-PT':
        'Delimitar zonas tampão hídricas/transeuntes e registar vento e humidade dentro dos limites da licença.',
      'es-ES':
        'Delimitar las bandas de seguridad hídricas y para transeúntes y registrar viento y humedad dentro de los límites autorizados.',
      'it-IT':
        'Delimitare le fasce di rispetto idriche e per gli astanti e registrare vento e umidità entro i limiti autorizzati.',
      'fr-FR':
        'Baliser les zones non traitées (ZNT) aquatiques et riverains et consigner vent et humidité dans les limites du permis.',
      'nl-BE':
        'Markeer wettelijke bufferzones bij waterlopen en omstanders en registreer wind en luchtvochtigheid binnen de vergunningsgrenzen.',
      'pl-PL':
        'Wyznacz ustawowe strefy buforowe od wód i osób postronnych oraz zapisz wiatr i wilgotność w granicach pozwolenia.',
      'el-CY':
        'Οριοθετήστε τις νόμιμες ζώνες ανάσχεσης υδάτων/παρευρισκομένων και καταγράψτε άνεμο και υγρασία εντός των ορίων της άδειας.',
      'cs-CZ':
        'Vyznačte zákonná ochranná pásma od vodních toků a osob a zaznamenejte vítr i vlhkost v limitech povolení.',
    },
    refCode: 'National Permit · Safety',
  },
];

export const GLOSSARY_TERMS: GlossaryTermRecord[] = [
  {
    id: 'gl-sud',
    code: 'SUD',
    title: {
      'en-GB': 'Sustainable Use of Pesticides Directive',
      'pt-PT': 'Diretiva do Uso Sustentável dos Pesticidas',
      'es-ES': 'Directiva de Uso Sostenible de los Plaguicidas',
      'it-IT': 'Direttiva sull’Uso Sostenibile dei Pesticidi',
      'fr-FR': 'Directive sur l’Utilisation Durable des Pesticides',
      'nl-BE': 'Richtlijn Duurzaam Gebruik van Pesticiden',
      'pl-PL': 'Dyrektywa o Zrównoważonym Stosowaniu Pestycydów',
      'el-CY': 'Οδηγία για την Ορθολογική Χρήση Γεωργικών Φαρμάκων',
      'cs-CZ': 'Směrnice o Udržitelném Používání Pesticidů',
    },
    summary: {
      'en-GB':
        'Directive 2009/128/EC; Article 9 prohibits aerial spraying by default unless national derogations apply.',
      'pt-PT':
        'Diretiva 2009/128/CE; o Artigo 9.º proíbe a pulverização aérea por defeito salvo derrogação nacional.',
      'es-ES':
        'Directiva 2009/128/CE; el Artículo 9 prohíbe la pulverización aérea por defecto salvo excepciones nacionales.',
      'it-IT':
        'Direttiva 2009/128/CE; l’Articolo 9 vieta l’irrorazione aerea per difetto salvo deroghe nazionali.',
      'fr-FR':
        'Directive 2009/128/CE ; l’Article 9 interdit la pulvérisation aérienne par défaut sauf dérogation nationale.',
      'nl-BE':
        'Richtlijn 2009/128/EG; Artikel 9 verbiedt luchtbespuiting standaard tenzij een nationale afwijking geldt.',
      'pl-PL':
        'Dyrektywa 2009/128/WE; Artykuł 9 domyślnie zakazuje oprysków z powietrza poza krajowymi odstępstwami.',
      'el-CY':
        'Οδηγία 2009/128/ΕΚ· το Άρθρο 9 απαγορεύει εξ ορισμού τον αεροψεκασμό εκτός εάν ισχύουν εθνικές παρεκκλίσεις.',
      'cs-CZ':
        'Směrnice 2009/128/ES; článek 9 obecně zakazuje leteckou aplikaci, pokud neplatí národní výjimky.',
    },
    refCode: 'Dir. 2009/128/EC',
  },
  {
    id: 'gl-omnibus',
    code: 'Omnibus X',
    title: {
      'en-GB': 'EU Simplification Proposal (Art. 9a)',
      'pt-PT': 'Proposta de Simplificação UE (Art. 9.º-A)',
      'es-ES': 'Propuesta de Simplificación UE (Art. 9 bis)',
      'it-IT': 'Proposta di Semplificazione UE (Art. 9 bis)',
      'fr-FR': 'Proposition de Simplification UE (Art. 9 bis)',
      'nl-BE': 'EU-Vereenvoudigingsvoorstel (Art. 9 bis)',
      'pl-PL': 'Unijny Wniosek Uproszczeniowy (Art. 9a)',
      'el-CY': 'Πρόταση Απλούστευσης ΕΕ (Άρθρο 9α)',
      'cs-CZ': 'Návrh Zjednodušení EU (čl. 9a)',
    },
    summary: {
      'en-GB':
        'Proposed legislative mechanism enabling Member States to exempt certain drone spraying where risk is ≤ ground equipment.',
      'pt-PT':
        'Proposta legislativa que permite isenções por Estado-Membro quando o risco é ≤ ao de equipamento terrestre.',
      'es-ES':
        'Mecanismo legislativo propuesto que permite a los Estados miembros eximir ciertos usos de drones cuando el riesgo sea ≤ al equipo terrestre.',
      'it-IT':
        'Meccanismo legislativo proposto per consentire agli Stati membri di esentare specifici usi dei droni con rischio ≤ alle macchine terrestri.',
      'fr-FR':
        'Mécanisme législatif proposé permettant aux États membres d’exempter certains usages de drones lorsque le risque est ≤ au matériel terrestre.',
      'nl-BE':
        'Voorgesteld wetgevingsmechanisme waarmee lidstaten bepaalde dronebespuitingen kunnen vrijstellen als het risico ≤ grondapparatuur is.',
      'pl-PL':
        'Proponowany mechanizm umożliwiający państwom członkowskim wyłączenie wybranych oprysków dronem, gdy ryzyko jest ≤ sprzęt naziemny.',
      'el-CY':
        'Προτεινόμενος νομοθετικός μηχανισμός που επιτρέπει στα κράτη μέλη εξαιρέσεις για drones όταν ο κίνδυνος είναι ≤ του επίγειου εξοπλισμού.',
      'cs-CZ':
        'Navrhovaný legislativní mechanismus umožňující členským státům vyjmout vybraný postřik drony, je-li riziko ≤ pozemní technice.',
    },
    refCode: 'COM(2025) 1021',
  },
  {
    id: 'gl-sora',
    code: 'SORA 2.5',
    title: {
      'en-GB': 'Specific Operations Risk Assessment (EASA)',
      'pt-PT': 'Avaliação de Risco de Operações Específicas (EASA)',
      'es-ES': 'Evaluación del Riesgo de Operaciones Específicas (EASA)',
      'it-IT': 'Valutazione del Rischio delle Operazioni Specifiche (EASA)',
      'fr-FR': 'Évaluation des Risques d’Opérations Spécifiques (EASA)',
      'nl-BE': 'Specifieke Operationele Risicobeoordeling (EASA)',
      'pl-PL': 'Ocena Ryzyka Operacji Szczególnych (EASA)',
      'el-CY': 'Αξιολόγηση Κινδύνου Ειδικών Λειτουργιών (EASA)',
      'cs-CZ': 'Posouzení Rizik Specifických Operací (EASA)',
    },
    summary: {
      'en-GB':
        'European aviation methodology required for UAS spraying operations or aircraft >25 kg MTOM in the Specific Category.',
      'pt-PT':
        'Metodologia aeronáutica europeia exigida para operações de pulverização ou aeronaves >25 kg MTOM.',
      'es-ES':
        'Metodología aeronáutica europea exigida para operaciones de pulverización UAS o aeronaves >25 kg MTOM en Categoría Específica.',
      'it-IT':
        'Metodologia aeronautica europea richiesta per operazioni di irrorazione UAS o aeromobili >25 kg MTOM in Categoria Specifica.',
      'fr-FR':
        'Méthodologie aéronautique européenne requise pour les opérations de pulvérisation UAS ou aéronefs >25 kg MTOM en Catégorie Spécifique.',
      'nl-BE':
        'Europese luchtvaartmethodiek vereist voor UAS-bespuiting of luchtvaartuigen >25 kg MTOM in de Specifieke Categorie.',
      'pl-PL':
        'Europejska metodyka lotnicza wymagana dla oprysków UAS lub statków >25 kg MTOM w Kategorii Szczególnej.',
      'el-CY':
        'Ευρωπαϊκή αεροπορική μεθοδολογία που απαιτείται για επιχειρήσεις ψεκασμού UAS ή αεροσκάφη >25 kg MTOM στην Ειδική Κατηγορία.',
      'cs-CZ':
        'Evropská letecká metodika vyžadovaná pro postřikové operace UAS nebo stroje >25 kg MTOM ve Specifické kategorii.',
    },
    refCode: 'Reg. (EU) 2019/947',
  },
  {
    id: 'gl-ulv',
    code: 'ULV',
    title: {
      'en-GB': 'Ultra-Low Volume Application',
      'pt-PT': 'Aplicação de Ultrabaixo Volume',
      'es-ES': 'Aplicación a Ultrabajo Volumen (ULV)',
      'it-IT': 'Applicazione a Volume Ultra-Basso (ULV)',
      'fr-FR': 'Application à Ultra-Bas Volume (ULV)',
      'nl-BE': 'Toepassing in Ultralaag Volume (ULV)',
      'pl-PL': 'Aplikacja Ultraniskoobjętościowa (ULV)',
      'el-CY': 'Εφαρμογή Υπέρ-Χαμηλού Όγκου (ULV)',
      'cs-CZ': 'Ultranízkoobjemová Aplikace (ULV)',
    },
    summary: {
      'en-GB':
        'High-concentration, low-carrier-volume spraying typical of agricultural UAS, requiring careful evaporation and droplet control.',
      'pt-PT':
        'Pulverização de baixo volume de calda típica de UAS agrícolas, exigindo controlo rigoroso de gota e evaporação.',
      'es-ES':
        'Pulverización de alta concentración y muy bajo volumen de caldo típica de UAS agrícolas, que exige control de gotas y evaporación.',
      'it-IT':
        'Irrorazione ad alta concentrazione e bassissimo volume d’acqua tipica dei droni agricoli, che richiede controllo di gocce ed evaporazione.',
      'fr-FR':
        'Pulvérisation à forte concentration et très faible volume de bouillie typique des UAS agricoles, nécessitant un contrôle strict des gouttes et de l’évaporation.',
      'nl-BE':
        'Bespuiting met hoge concentratie en laag spuitvolume eigen aan landbouwdrones, wat strikte controle van druppels en verdamping vereist.',
      'pl-PL':
        'Oprysk o wysokim stężeniu i małej objętości cieczy użytkowej typowy dla dronów rolniczych, wymagający kontroli kropel i parowania.',
      'el-CY':
        'Ψεκασμός υψηλής συγκέντρωσης και χαμηλού όγκου ψεκαστικού υγρού τυπικός των γεωργικών UAS, που απαιτεί έλεγχο εξάτμισης και σταγονιδίων.',
      'cs-CZ':
        'Postřik o vysoké koncentraci a nízkém objemu jíchy typický pro zemědělské UAS, vyžadující kontrolu odparu a kapek.',
    },
    refCode: 'ISO / EFSA Scope',
  },
  {
    id: 'gl-downwash',
    code: 'Downwash',
    title: {
      'en-GB': 'Rotor Downwash Airflow',
      'pt-PT': 'Fluxo Descendente dos Rotores',
      'es-ES': 'Flujo Descendente de los Rotores',
      'it-IT': 'Flusso Discendente dei Rotori',
      'fr-FR': 'Souffle Descendant des Rotors',
      'nl-BE': 'Neerwaartse Luchtstroom van Rotoren',
      'pl-PL': 'Strumień Zaśmigłowy Wirników',
      'el-CY': 'Καθοδική Ροή Αέρα Στροφείων',
      'cs-CZ': 'Sestupný Proud Vzduchu od Rotorů',
    },
    summary: {
      'en-GB':
        'Vertical wake generated by drone rotors that drives droplets toward the canopy while creating complex turbulence.',
      'pt-PT':
        'Esteira de ar descendente gerada pelos rotores que direciona as gotas para a copa e gera turbulência complexa.',
      'es-ES':
        'Estela vertical generada por los rotores del dron que impulsa las gotas hacia la copa generando turbulencias complejas.',
      'it-IT':
        'Scia verticale generata dai rotori del drone che spinge le gocce verso la chioma creando al contempo turbolenza complessa.',
      'fr-FR':
        'Sillage vertical généré par les rotors du drone qui entraîne les gouttelettes vers la canopée tout en créant une turbulence complexe.',
      'nl-BE':
        'Verticale luchtwerveling van dronerotoren die druppels naar het gewas stuwt en tegelijk complexe turbulentie opwekt.',
      'pl-PL':
        'Pionowy strumień powietrza wytwarzany przez wirniki drona, który kieruje krople ku roślinom i tworzy złożoną turbulencję.',
      'el-CY':
        'Κατακόρυφη ροή που παράγεται από τους έλικες του drone και ωθεί τα σταγονίδια προς το φύλλωμα δημιουργώντας πολύπλοκη τύρβη.',
      'cs-CZ':
        'Vertikální proudění vytvářené rotory dronu, které směřuje kapky do porostu a současně vyvolává složitou turbulenci.',
    },
    refCode: 'Aerodynamics · WP4',
  },
  {
    id: 'gl-drift',
    code: 'Spray Drift',
    title: {
      'en-GB': 'Off-Target Spray Drift',
      'pt-PT': 'Deriva (Arrastamento) Fora do Alvo',
      'es-ES': 'Deriva Fuera del Objetivo',
      'it-IT': 'Deriva di Irrorazione Fuori Bersaglio',
      'fr-FR': 'Dérive de Pulvérisation Hors Cible',
      'nl-BE': 'Spuitdrift buiten Doelgebied',
      'pl-PL': 'Znoszenie Cieczy Użytkowej poza Cel',
      'el-CY': 'Διασπορά / Παρασυρμός Ψεκαστικού Νέφους',
      'cs-CZ': 'Úlet Postřiku mimo Cílovou Plochu',
    },
    summary: {
      'en-GB':
        'Movement of airborne spray droplets outside the treated crop area during or shortly after application.',
      'pt-PT':
        'Deslocação de gotas pulverizadas para fora da zona alvo durante ou imediatamente após a aplicação.',
      'es-ES':
        'Desplazamiento aéreo de gotas pulverizadas fuera de la zona tratada durante o poco después de la aplicación.',
      'it-IT':
        'Spostamento nell’aria di gocce irrorate al di fuori dell’area trattata durante o subito dopo l’applicazione.',
      'fr-FR':
        'Déplacement dans l’air des gouttelettes de pulvérisation hors de la parcelle traitée pendant ou juste après l’application.',
      'nl-BE':
        'Verplaatsing door de lucht van spuitdruppels buiten het behandelde perceel tijdens of kort na bespuiting.',
      'pl-PL':
        'Przemieszczanie się kropel cieczy użytkowej poza obszar opryskiwanej uprawy w trakcie zabiegu lub tuż po nim.',
      'el-CY':
        'Μετακίνηση αιωρούμενων σταγονιδίων ψεκασμού εκτός της ψεκαζόμενης καλλιέργειας κατά ή αμέσως μετά την εφαρμογή.',
      'cs-CZ':
        'Pohyb rozptýlených kapek postřiku vzduchem mimo ošetřovaný porost během aplikace nebo krátce po ní.',
    },
    refCode: 'ISO 23117-1',
  },
  {
    id: 'gl-iso23117',
    code: 'ISO 23117',
    title: {
      'en-GB': 'UAS Spraying Test Standards',
      'pt-PT': 'Normas de Ensaio de Pulverização UAS',
      'es-ES': 'Normas de Ensayo de Pulverización con UAS',
      'it-IT': 'Norme di Prova per Irrorazione con UAS',
      'fr-FR': 'Normes d’Essai de Pulvérisation par UAS',
      'nl-BE': 'Testnormen voor UAS-Bespuiting',
      'pl-PL': 'Normy Badań Opryskiwania z UAS',
      'el-CY': 'Πρότυπα Δοκιμών Ψεκασμού UAS',
      'cs-CZ': 'Zkušební Normy pro Postřik pomocí UAS',
    },
    summary: {
      'en-GB':
        'ISO 23117-1 and 23117-2 define standardised field test procedures for environmental spray drift and swath uniformity.',
      'pt-PT':
        'As normas ISO 23117-1 e 23117-2 definem métodos de campo para medir deriva ambiental e uniformidade de faixa.',
      'es-ES':
        'Las normas ISO 23117-1 y 23117-2 definen procedimientos normalizados en campo para medir deriva ambiental y uniformidad de pasada.',
      'it-IT':
        'Le norme ISO 23117-1 e 23117-2 definiscono procedure di prova in campo per la deriva ambientale e l’uniformità di distribuzione.',
      'fr-FR':
        'Les normes ISO 23117-1 et 23117-2 définissent les protocoles d’essai au champ pour la dérive environnementale et l’uniformité de répartition.',
      'nl-BE':
        'ISO 23117-1 en 23117-2 leggen gestandaardiseerde veldproeven vast voor milieudrift en verdelingsuniformiteit.',
      'pl-PL':
        'Normy ISO 23117-1 i 23117-2 określają polowe procedury pomiaru znoszenia cieczy i równomierności rozkładu.',
      'el-CY':
        'Τα πρότυπα ISO 23117-1 και 23117-2 καθορίζουν τυποποιημένες δοκιμές πεδίου για τον παρασυρμό και την ομοιομορφία κάλυψης.',
      'cs-CZ':
        'Normy ISO 23117-1 a 23117-2 stanovují standardizované polní zkoušky úletu postřiku a rovnoměrnosti záběru.',
    },
    refCode: 'ISO/TC 23/SC 6',
  },
  {
    id: 'gl-iso23665',
    code: 'ISO 23665',
    title: {
      'en-GB': 'Unmanned Aircraft Pilot Training',
      'pt-PT': 'Formação de Pilotos de Aeronaves Não Tripuladas',
      'es-ES': 'Formación de Pilotos de Aeronaves No Tripuladas',
      'it-IT': 'Formazione dei Piloti di Aeromobili a Pilotaggio Remoto',
      'fr-FR': 'Formation des Télépilotes d’Aéronefs Sans Équipage',
      'nl-BE': 'Opleiding voor Piloten van Onbemande Luchtvaartuigen',
      'pl-PL': 'Szkolenie Pilotów Bezzałogowych Statków Powietrznych',
      'el-CY': 'Εκπαίδευση Χειριστών Μη Επανδρωμένων Αεροσκαφών',
      'cs-CZ': 'Výcvik Pilotů Bezpilotních Letadel',
    },
    summary: {
      'en-GB':
        'International standard specifying competency and training frameworks for remote pilots.',
      'pt-PT':
        'Norma internacional que especifica requisitos de competência e formação para pilotos remotos.',
      'es-ES':
        'Norma internacional que especifica requisitos de competencia y marcos formativos para pilotos remotos.',
      'it-IT':
        'Norma internazionale che specifica i requisiti di competenza e i percorsi formativi per piloti remoti.',
      'fr-FR':
        'Norme internationale précisant les exigences de compétence et de formation pour les télépilotes.',
      'nl-BE':
        'Internationale norm die bekwaamheids- en opleidingskaders voor piloten op afstand vastlegt.',
      'pl-PL':
        'Międzynarodowa norma określająca wymagania kompetencyjne i szkoleniowe dla pilotów zdalnych.',
      'el-CY':
        'Διεθνές πρότυπο που καθορίζει πλαίσια ικανοτήτων και εκπαίδευσης για χειριστές εξ αποστάσεως.',
      'cs-CZ':
        'Mezinárodní norma stanovující požadavky na způsobilost a výcvik dálkově řídících pilotů.',
    },
    refCode: 'ISO 23665',
  },
  {
    id: 'gl-droplet-spectrum',
    code: 'µm · ASABE',
    title: {
      'en-GB': 'Droplet Size Spectrum',
      'pt-PT': 'Espectro de Tamanho de Gotas',
      'es-ES': 'Espectro de Tamaño de Gotas',
      'it-IT': 'Spettro Dimensionale delle Gocce',
      'fr-FR': 'Spectre Granulométrique des Gouttelettes',
      'nl-BE': 'Druppelgroottespectrum',
      'pl-PL': 'Widmo Wielkości Kropel',
      'el-CY': 'Φάσμα Μεγέθους Σταγονιδίων',
      'cs-CZ': 'Spektrum Velikosti Kapek',
    },
    summary: {
      'en-GB':
        'The range and distribution of droplet diameters (µm) produced by a nozzle or rotary atomiser, expressed by volume or number (e.g., ASABE S572.2 categories from Extremely Fine to Ultra Coarse). A balanced spectrum optimises canopy coverage while minimising fine driftable fractions.',
      'pt-PT':
        'Gama e distribuição dos diâmetros das gotas (µm) produzidas por um bico ou atomizador rotativo, expressa em volume ou número (ex.: categorias ASABE S572.2 de Extremamente Fina a Ultra Grossa). Um espectro equilibrado otimiza a cobertura da copa e minimiza a fração fina sujeita a deriva.',
      'es-ES':
        'Rango y distribución de diámetros de gota (µm) generados por una boquilla o atomizador rotativo, expresados en volumen o número (p. ej., categorías ASABE S572.2 de Extremadamente Fina a Ultra Gruesa). Un espectro equilibrado optimiza la cobertura foliar y minimiza las fracciones finas susceptibles de deriva.',
      'it-IT':
        'Intervallo e distribuzione dei diametri delle gocce (µm) prodotti da un ugello o atomizzatore rotativo, espressi in volume o numero (es. categorie ASABE S572.2 da Estremamente Fine a Ultra Grossolana). Uno spettro bilanciato ottimizza la copertura riducendo la frazione fine soggetta a deriva.',
      'fr-FR':
        'Gamme et répartition des diamètres de gouttelettes (µm) produites par une buse ou un atomiseur rotatif, exprimées en volume ou en nombre (ex. catégories ASABE S572.2 d’Extrêmement Fine à Ultra Grossière). Un spectre équilibré optimise la couverture tout en limitant la fraction fine dérivante.',
      'nl-BE':
        'Bereik en verdeling van druppeldiameters (µm) geproduceerd door een spuitdop of roterende verstuiver, uitgedrukt in volume of aantal (bv. ASABE S572.2 van Extreem Fijn tot Ultra Grof). Een evenwichtig spectrum optimaliseert bladbedekking en minimaliseert fijne driftgevoelige fracties.',
      'pl-PL':
        'Zakres i rozkład średnic kropel (µm) wytwarzanych przez rozpylacz lub atomizer rotacyjny, wyrażony objętościowo lub liczbowo (np. kategorie ASABE S572.2 od Bardzo Drobnych po Ultra Grube). Zrównoważone widmo poprawia pokrycie i ogranicza drobną frakcję podatną na znoszenie.',
      'el-CY':
        'Εύρος και κατανομή διαμέτρων σταγονιδίων (µm) που παράγονται από ακροφύσιο ή περιστροφικό νεφελοποιητή, κατ’ όγκο ή αριθμό (π.χ. κατηγορίες ASABE S572.2). Ένα ισορροπημένο φάσμα βελτιστοποιεί την κάλυψη μειώνοντας το λεπτό κλάσμα παρασυρμού.',
      'cs-CZ':
        'Rozsah a rozložení průměrů kapek (µm) vytvářených tryskou nebo rotačním rozprašovačem podle objemu či počtu (např. kategorie ASABE S572.2 od Extrémně jemných po Ultra hrubé). Vyvážené spektrum zlepšuje pokrytí a omezuje jemnou úletovou frakci.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-air-induction',
    code: 'Venturi',
    title: {
      'en-GB': 'Air Induction Nozzle',
      'pt-PT': 'Bico de Indução de Ar',
      'es-ES': 'Boquilla de Inyección de Aire',
      'it-IT': 'Ugello a Iniezione d’Aria',
      'fr-FR': 'Buse à Injection d’Air',
      'nl-BE': 'Luchtinjectiedop',
      'pl-PL': 'Rozpylacz Eżektorowy',
      'el-CY': 'Ακροφύσιο Έγχυσης Αέρα',
      'cs-CZ': 'Injektorová Tryska',
    },
    summary: {
      'en-GB':
        'A hydraulic nozzle that uses accelerated liquid flow (Venturi effect) to draw external air into the spray liquid, producing larger, air-filled droplets that resist wind displacement and reduce off-target spray drift.',
      'pt-PT':
        'Bico hidráulico antideriva que utiliza o fluxo acelerado do líquido (efeito Venturi) para aspirar ar exterior e misturá-lo na calda, gerando gotas maiores com inclusão de ar que resistem ao vento e reduzem a deriva (arrastamento).',
      'es-ES':
        'Boquilla hidráulica antideriva que aprovecha el flujo acelerado del líquido (efecto Venturi) para aspirar aire exterior y mezclarlo en el caldo, formando gotas más gruesas con burbujas de aire que resisten el viento y reducen la deriva.',
      'it-IT':
        'Ugello idraulico antideriva che sfrutta il flusso accelerado del liquido (effetto Venturi) per aspirare aria esterna nella miscela, generando gocce più grandi aerate che resistono al vento e riducono la deriva.',
      'fr-FR':
        'Buse hydraulique anti-dérive utilisant l’accélération du liquide (effet Venturi) pour aspirer de l’air extérieur dans la bouillie, formant des gouttes plus grosses chargées d’air qui résistent au vent et réduisent la dérive.',
      'nl-BE':
        'Hydraulische driftreducerende spuitdop die via het venturi-effect buitenlucht in de spuitvloeistof aanzuigt en zo grotere, met lucht gevulde druppels vormt die windweerstand bieden en spuitdrift beperken.',
      'pl-PL':
        'Rozpylacz hydrauliczny wykorzystujący efekt Venturiego do zasysania powietrza z zewnątrz, co tworzy większe, napowietrzone krople odporne na wiatr i ograniczające znoszenie cieczy użytkowej.',
      'el-CY':
        'Υδραυλικό ακροφύσιο μείωσης διασποράς που αξιοποιεί το φαινόμενο Venturi για την αναρρόφηση εξωτερικού αέρα στο υγρό, παράγοντας μεγαλύτερα αεριζόμενα σταγονίδια που αντιστέκονται στον άνεμο και μειώνουν τη διασπορά / παρασυρμό.',
      'cs-CZ':
        'Hydraulická protiúletová tryska využívající Venturiho efekt k nasávání vnějšího vzduchu do jíchy, čímž vznikají větší provzdušněné kapky odolnější proti větru a omezující úlet postřiku.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-sdrt',
    code: 'SDRT',
    title: {
      'en-GB': 'Spray Drift Reduction Technology (SDRT)',
      'pt-PT': 'Tecnologia de Redução de Deriva (TRD)',
      'es-ES': 'Tecnología de Reducción de Deriva (TRD)',
      'it-IT': 'Tecnologia di Riduzione della Deriva (SDRT)',
      'fr-FR': 'Technologie de Réduction de la Dérive (SDRT)',
      'nl-BE': 'Driftreducerende Techniek (DRT)',
      'pl-PL': 'Technika Redukująca Znoszenie (SDRT)',
      'el-CY': 'Τεχνολογία Μείωσης Διασποράς (SDRT)',
      'cs-CZ': 'Zařízení Omezující Úlet (SDRT)',
    },
    summary: {
      'en-GB':
        'Nozzles, atomisers, or spraying configurations engineered and verified to reduce off-target spray drift or drift potential compared with a standard reference spraying system.',
      'pt-PT':
        'Bicos, atomizadores ou configurações de pulverização concebidos e validados para reduzir a deriva ou o potencial de deriva face a um sistema de pulverização de referência.',
      'es-ES':
        'Boquillas, atomizadores o configuraciones de pulverización diseñados y verificados para reducir la deriva o el potencial de deriva frente a un sistema de referencia estándar.',
      'it-IT':
        'Ugelli, atomizzatori o configurazioni progettati e verificati per ridurre la deriva o il potenziale di deriva rispetto a un sistema irrorante di riferimento.',
      'fr-FR':
        'Buses, atomiseurs ou configurations conçus et validés pour réduire la dérive ou le potentiel de dérive par rapport à un système de pulvérisation de référence.',
      'nl-BE':
        'Spuitdoppen, verstuivers of configuraties die zijn ontworpen en geverifieerd om drift of driftpotentieel te verlagen ten opzichte van een referentiespuit.',
      'pl-PL':
        'Rozpylacze, atomizery lub konfiguracje opryskiwaczy zaprojektowane i potwierdzone jako ograniczające znoszenie cieczy względem systemu referencyjnego.',
      'el-CY':
        'Ακροφύσια, νεφελοποιητές ή διαμορφώσεις ψεκασμού που έχουν σχεδιαστεί και επαληθευτεί για να μειώνουν τον παρασυρμό σε σύγκριση με σύστημα αναφοράς.',
      'cs-CZ':
        'Trysky, rozprašovače nebo sestavy navržené a ověřené pro snížení úletu postřiku oproti standardnímu referenčnímu postřikovači.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-buffer-zone',
    code: 'Buffer Zone',
    title: {
      'en-GB': 'Spray Buffer Zone',
      'pt-PT': 'Zona Tampão de Pulverização',
      'es-ES': 'Banda de Seguridad (Zona Tampón)',
      'it-IT': 'Fascia di Rispetto',
      'fr-FR': 'Zone Non Traitée (ZNT)',
      'nl-BE': 'Bufferzone',
      'pl-PL': 'Strefa Buforowa',
      'el-CY': 'Ζώνη Ανάσχεσης',
      'cs-CZ': 'Ochranné Pásmo (Ochranná Vzdálenost)',
    },
    summary: {
      'en-GB':
        'The mandatory unsprayed distance between the downwind edge of the treated swath and the nearest boundary of a sensitive area (surface water, residential zones, or non-target habitats), specified on product labels or national derogation permits.',
      'pt-PT':
        'Distância obrigatória não pulverizada entre o limite a sotavento da faixa tratada e a fronteira mais próxima de uma zona sensível (águas superficiais, áreas habitadas ou habitats sensíveis), definida no rótulo do PPP ou na autorização nacional.',
      'es-ES':
        'Distancia obligatoria sin pulverizar entre el borde a sotavento de la banda tratada y el límite más cercano de una zona sensible (aguas superficiales, viviendas o hábitats), fijada en la etiqueta o excepción nacional.',
      'it-IT':
        'Distanza obbligatoria non trattata tra il margine sottovento della fascia irrorata e il confine di un’area sensibile (corpi idrici, aree residenziali o habitat), indicata in etichetta o nella deroga nazionale.',
      'fr-FR':
        'Distance obligatoire non traitée entre le bord sous le vent de la bande pulvérisée et la limite d’une zone sensible (eaux de surface, habitations, habitats), définie par l’étiquette ou la dérogation nationale.',
      'nl-BE':
        'De verplichte onbespoten afstand tussen de benedenwindse rand van het behandelde perceel en een gevoelig gebied (oppervlaktewater, woningen of natuur), vastgelegd op het etiket of in de vergunning.',
      'pl-PL':
        'Obowiązkowa nieopryskiwana odległość między zawietrzną krawędzią zabiegu a granicą obszaru wrażliwego (wody powierzchniowe, zabudowania, siedliska), określona w etykiecie lub zezwoleniu.',
      'el-CY':
        'Η υποχρεωτική αψέκαστη απόσταση μεταξύ του υπήνεμου ορίου της ψεκαζόμενης λωρίδας και ευαίσθητων περιοχών (επιφανειακά ύδατα, κατοικίες, ενδιαιτήματα), όπως ορίζεται στην ετικέτα ή στην εθνική άδεια.',
      'cs-CZ':
        'Povinná neošetřená vzdálenost mezi závětrným okrajem záběru a hranicí citlivé oblasti (povrchové vody, obydlené zóny, stanoviště), stanovená na etiketě nebo v národním povolení.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-thermal-inversion',
    code: 'Inversion',
    title: {
      'en-GB': 'Thermal Inversion',
      'pt-PT': 'Inversão Térmica',
      'es-ES': 'Inversión Térmica',
      'it-IT': 'Inversione Termica',
      'fr-FR': 'Inversion Thermique',
      'nl-BE': 'Thermische Inversie',
      'pl-PL': 'Inwersja Termiczna',
      'el-CY': 'Θερμική Αναστροφή',
      'cs-CZ': 'Teplotní Inverze',
    },
    summary: {
      'en-GB':
        'An atmospheric condition—typically occurring at dawn or dusk—where a layer of warmer air traps cooler air near the ground. Fine spray droplets remain suspended in stable air layers and can travel unpredictably over long distances, requiring immediate suspension of spraying.',
      'pt-PT':
        'Condição atmosférica — frequente ao amanhecer ou ao anoitecer — em que uma camada de ar mais quente retém ar frio junto ao solo. As gotas finas permanecem em suspensão e deslocam-se de forma imprevisível a longas distâncias, exigindo a suspensão imediata da aplicação.',
      'es-ES':
        'Condición atmosférica — habitual al amanecer o atardecer — en la que una capa de aire cálido atrapa aire frío junto al suelo. Las gotas finas quedan en suspensión y pueden desplazarse largas distancias, obligando a suspender de inmediato la pulverización.',
      'it-IT':
        'Condizione atmosferica — frequente all’alba o al tramonto — in cui uno strato d’aria calda intrappola aria fredda al suolo. Le gocce fini restano sospese spostandosi su lunghe distanze e impongono l’interruzione immediata dell’irrorazione.',
      'fr-FR':
        'Condition atmosphérique — fréquente à l’aube ou au crépuscule — où une couche d’air chaud piège l’air froid près du sol. Les gouttelettes fines restent en suspension sur de longues distances, exigeant l’arrêt immédiat de la pulvérisation.',
      'nl-BE':
        'Atmosferische toestand — vaak bij zonsopgang of zonsondergang — waarbij warmere lucht koude lucht aan de grond vasthoudt. Fijne druppels blijven zweven en kunnen onvoorspelbaar ver afdrijven, waardoor spuiten meteen moet stoppen.',
      'pl-PL':
        'Zjawisko atmosferyczne — częste o świcie lub zmierzchu — gdy warstwa cieplejszego powietrza zatrzymuje chłodne przy gruncie. Drobne krople pozostają zawieszone i przemieszczają się na duże odległości, co wymaga natychmiastowego przerwania oprysku.',
      'el-CY':
        'Ατμοσφαιρική συνθήκη — συχνή την αυγή ή το σούρουπο — όπου θερμότερος αέρας παγιδεύει ψυχρότερο αέρα κοντά στο έδαφος. Τα λεπτά σταγονίδια παραμένουν αιωρούμενα σε μεγάλες αποστάσεις, απαιτώντας άμεση διακοπή του ψεκασμού.',
      'cs-CZ':
        'Atmosférický stav — typický za úsvitu či soumraku — kdy vrstva teplejšího vzduchu drží chladnější vzduch u země. Jemné kapky zůstávají ve vznosu a šíří se na velké vzdálenosti, což vyžaduje okamžité přerušení aplikace.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-spot-application',
    code: 'Spot Spraying',
    title: {
      'en-GB': 'Spot Application',
      'pt-PT': 'Aplicação Localizada',
      'es-ES': 'Aplicación Localizada',
      'it-IT': 'Trattamento Localizzato',
      'fr-FR': 'Traitement Localisé',
      'nl-BE': 'Pleksgewijze Toepassing',
      'pl-PL': 'Zabieg Punktowy',
      'el-CY': 'Τοπική Εφαρμογή',
      'cs-CZ': 'Bodová Aplikace',
    },
    summary: {
      'en-GB':
        'The targeted application of a plant protection product exclusively to specific infested patches or individual plants within a field, guided by sensors or prescription maps to reduce total chemical input and environmental exposure.',
      'pt-PT':
        'Aplicação dirigida de um produto fitofarmacêutico exclusivamente sobre focos localizados ou plantas individuais numa parcela, guiada por sensores ou mapas de prescrição para reduzir a quantidade total aplicada e o impacto ambiental.',
      'es-ES':
        'Aplicación dirigida de un producto fitosanitario exclusivamente sobre rodales afectados o plantas concretas en una parcela, guiada por sensores o mapas de prescripción para reducir el insumo total y el impacto ambiental.',
      'it-IT':
        'Applicazione mirata di un prodotto fitosanitario esclusivamente su focolai infestati o singole piante in campo, guidata da sensori o mappe di prescrizione per ridurre l’apporto chimico complessivo e l’impatto ambientale.',
      'fr-FR':
        'Application ciblée d’un produit phytopharmaceutique uniquement sur des foyers infestés ou des plantes individuelles, guidée par capteurs ou cartes de préconisation afin de réduire les quantités appliquées et l’exposition environnementale.',
      'nl-BE':
        'Gerichte toepassing van een gewasbeschermingsmiddel uitsluitend op aangetaste plekken of individuele planten, gestuurd door sensoren of taakkaarten om het totale middelengebruik en de milieubelasting te verlagen.',
      'pl-PL':
        'Celowana aplikacja środka ochrony roślin wyłącznie na wybrane ogniska agrofagów lub pojedyncze rośliny, prowadzona za pomocą czujników lub map zaleceń w celu ograniczenia zużycia substancji i wpływu na środowisko.',
      'el-CY':
        'Στοχευμένη εφαρμογή φυτοπροστατευτικού προϊόντος αποκλειστικά σε προσβεβλημένες εστίες ή μεμονωμένα φυτά, καθοδηγούμενη από αισθητήρες ή χάρτες συνταγής για τη μείωση της συνολικής ποσότητας και της περιβαλλοντικής έκθεσης.',
      'cs-CZ':
        'Cílená aplikace přípravku na ochranu rostlin výhradně na napadená ohniska nebo jednotlivé rostliny podle senzorů či předpisových map za účelem snížení celkové spotřeby a zátěže prostředí.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-vra',
    code: 'VRA',
    title: {
      'en-GB': 'Variable Rate Application (VRA)',
      'pt-PT': 'Aplicação a Taxa Variável (VRA)',
      'es-ES': 'Aplicación a Dosis Variable (VRA)',
      'it-IT': 'Applicazione a Rateo Variabile (VRA)',
      'fr-FR': 'Application à Dose Modulée (VRA)',
      'nl-BE': 'Variabele Doseringstoepassing (VRA)',
      'pl-PL': 'Zmienne Dawkowanie (VRA)',
      'el-CY': 'Εφαρμογή Μεταβλητής Δόσης (VRA)',
      'cs-CZ': 'Variabilní Dávkování (VRA)',
    },
    summary: {
      'en-GB':
        'A precision agriculture technique that dynamically adjusts the applied volume or dose across different management zones or canopy densities within a parcel based on prescription maps or real-time sensor data.',
      'pt-PT':
        'Técnica de agricultura de precisão que ajusta dinamicamente o volume de calda ou a dose aplicada nas diferentes zonas de gestão ou densidades de copa de uma parcela, com base em mapas de prescrição ou sensores em tempo real.',
      'es-ES':
        'Técnica de agricultura de precisión que ajusta dinámicamente el volumen o la dosis aplicada en distintas zonas de manejo o densidades de copa dentro de una parcela mediante mapas de prescripción o sensores en tiempo real.',
      'it-IT':
        'Tecnica di agricoltura di precisione che adegua dinamicamente il volume o la dose applicata alle diverse zone di gestione o densità della chioma tramite mappe di prescrizione o sensori in tempo reale.',
      'fr-FR':
        'Technique d’agriculture de précision qui adapte dynamiquement le volume ou la dose appliquée selon les zones de gestion ou la densité du couvert grâce aux cartes de préconisation ou capteurs en temps réel.',
      'nl-BE':
        'Precisielandbouwtechniek die het spuitvolume of de dosering dynamisch aanpast per beheerzone of bladmassa op basis van taakkaarten of realtime sensorgegevens.',
      'pl-PL':
        'Technika rolnictwa precyzyjnego dynamicznie dostosowująca objętość cieczy lub dawkę do stref zarządzania i gęstości łanu na podstawie map zaleceń lub czujników w czasie rzeczywistym.',
      'el-CY':
        'Τεχνική γεωργίας ακριβείας που προσαρμόζει δυναμικά τον όγκο ή τη δόση εφαρμογής ανά ζώνη διαχείρισης ή πυκνότητα κόμης με βάση χάρτες συνταγής ή αισθητήρες πραγματικού χρόνου.',
      'cs-CZ':
        'Technika precizního zemědělství, která dynamicky upravuje aplikovaný objem či dávku v jednotlivých zónách nebo podle hustoty porostu na základě předpisových map či senzorů.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-rtk',
    code: 'RTK',
    title: {
      'en-GB': 'RTK (Real-Time Kinematics)',
      'pt-PT': 'RTK (Cinemática em Tempo Real)',
      'es-ES': 'RTK (Cinemática en Tiempo Real)',
      'it-IT': 'RTK (Real-Time Kinematics)',
      'fr-FR': 'RTK (Cinématique en Temps Réel)',
      'nl-BE': 'RTK (Real-Time Kinematics)',
      'pl-PL': 'RTK (Kinematyka w Czasie Rzeczywistym)',
      'el-CY': 'RTK (Κινηματική Πραγματικού Χρόνου)',
      'cs-CZ': 'RTK (Kinematika v Reálném Čase)',
    },
    summary: {
      'en-GB':
        'A satellite positioning correction technique using a fixed base station or network corrections to achieve centimetre-level horizontal and vertical accuracy, critical for maintaining constant terrain-following flight height and swath alignment.',
      'pt-PT':
        'Técnica de correção de posicionamento por satélite que utiliza uma estação base fixa ou rede de correções para atingir precisão centimétrica horizontal e vertical, essencial para manter altura constante sobre o terreno e alinhamento de faixas.',
      'es-ES':
        'Técnica de corrección satelital que emplea una estación base fija o red de correcciones para lograr precisión centimétrica horizontal y vertical, clave para mantener la altura constante sobre el terreno y alinear pasadas.',
      'it-IT':
        'Tecnica di correzione satellitare che usa una stazione base fissa o rete per ottenere precisione centimetrica orizzontale e verticale, essenziale per quota costante sul terreno e allineamento delle passate.',
      'fr-FR':
        'Technique de correction satellitaire utilisant une station de base ou un réseau pour obtenir une précision centimétrique, essentielle au maintien d’une hauteur constante et à l’alignement des passages.',
      'nl-BE':
        'Satellietplaatsbepaling met een vast basisstation of netwerkcorrecties voor centimeternauwkeurigheid horizontaal en verticaal, cruciaal voor constante terreinvolghoogte en spooraansluiting.',
      'pl-PL':
        'Technika korekcji pozycjonowania satelitarnego ze stacji bazowej lub sieci zapewniająca centymetrową dokładność w poziomie i pionie, kluczowa dla stałej wysokości nad terenem i równoległości przelotów.',
      'el-CY':
        'Τεχνική διόρθωσης δορυφορικού εντοπισμού μέσω σταθερού σταθμού βάσης ή δικτύου για ακρίβεια εκατοστού, κρίσιμη για σταθερό ύψος πτήσης και ευθυγράμμιση λωρίδων.',
      'cs-CZ':
        'Korekční metoda družicové navigace využívající pevnou základnovou stanici nebo síť pro centimetrovou přesnost, zásadní pro stálou výšku nad terénem a návaznost záběrů.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-canopy-lai',
    code: 'Canopy · LAI',
    title: {
      'en-GB': 'Canopy & Leaf Area Index (LAI)',
      'pt-PT': 'Copa & Índice de Área Foliar (LAI)',
      'es-ES': 'Copa e Índice de Área Foliar (LAI)',
      'it-IT': 'Chioma e Indice di Area Fogliare (LAI)',
      'fr-FR': 'Canopée et Indice de Surface Foliaire (LAI)',
      'nl-BE': 'Bladerdek & Bladoppervlakte-index (LAI)',
      'pl-PL': 'Korona Roślin i Wskaźnik Powierzchni Liści (LAI)',
      'el-CY': 'Κόμη & Δείκτης Φυλλικής Επιφάνειας (LAI)',
      'cs-CZ': 'Porost a Index Listové Plochy (LAI)',
    },
    summary: {
      'en-GB':
        'Canopy refers to the aboveground foliage and branches of the crop; Leaf Area Index (LAI) is the ratio of total one-sided leaf area to ground area. Both govern rotor downwash penetration, spray retention, and volume adjustment in 3D specialty crops.',
      'pt-PT':
        'A copa corresponde ao conjunto aéreo de folhagem e ramos da cultura; o Índice de Área Foliar (LAI) é a razão entre a área foliar total (numa face) e a área de solo ocupada. Ambos determinam a penetração do fluxo downwash, a retenção da calda e o ajuste de volume em culturas 3D.',
      'es-ES':
        'La copa abarca el follaje y ramas aéreas del cultivo; el Índice de Área Foliar (LAI) es la relación entre la superficie foliar total de una cara y la superficie del suelo. Ambos condicionan la penetración del downwash, la retención y el ajuste de volumen en cultivos 3D.',
      'it-IT':
        'La chioma indica il fogliame e i rami aerei della coltura; l’Indice di Area Fogliare (LAI) è il rapporto tra superficie fogliare totale (un lato) e superficie del suolo. Entrambi regolano la penetrazione del downwash, la ritenzione e la regolazione del volume.',
      'fr-FR':
        'La canopée désigne le feuillage et les rameaux aériens ; l’Indice de Surface Foliaire (LAI) est le rapport entre la surface foliaire totale (une face) et la surface au sol. Tous deux déterminent la pénétration du souffle, la rétention et l’adaptation des volumes en cultures 3D.',
      'nl-BE':
        'Het bladerdek omvat het bovengrondse loof en de takken; de Leaf Area Index (LAI) is de verhouding tussen eenzijdig bladoppervlak en grondoppervlak. Beide bepalen de penetratie van rotor-downwash, druppelretentie en spuitvolume in 3D-teelten.',
      'pl-PL':
        'Korona obejmuje nadziemne ulistnienie i pędy uprawy; wskaźnik LAI to stosunek całkowitej jednostronnej powierzchni liści do powierzchni gruntu. Oba parametry decydują o penetracji strumienia zaśmigłowego, retencji cieczy i doborze dawki w uprawach 3D.',
      'el-CY':
        'Η κόμη αφορά το υπέργειο φύλλωμα και τους κλάδους της καλλιέργειας· ο Δείκτης LAI είναι ο λόγος της μονόπλευρης φυλλικής επιφάνειας προς την επιφάνεια εδάφους. Καθορίζουν τη διείσδυση του downwash, τη συγκράτηση και τη ρύθμιση όγκου σε 3D καλλιέργειες.',
      'cs-CZ':
        'Porost (koruna) označuje nadzemní olistění a větve plodiny; index LAI je poměr jednostranné plochy listů k ploše půdy. Oba určují průnik proudění rotorů, zachycení postřiku a úpravu dávky u 3D speciálních plodin.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
  {
    id: 'gl-ppe',
    code: 'PPE',
    title: {
      'en-GB': 'Personal Protective Equipment (PPE)',
      'pt-PT': 'Equipamento de Proteção Individual (EPI)',
      'es-ES': 'Equipo de Protección Individual (EPI)',
      'it-IT': 'Dispositivi di Protezione Individuale (DPI)',
      'fr-FR': 'Équipement de Protection Individuelle (EPI)',
      'nl-BE': 'Persoonlijke Beschermingsmiddelen (PBM)',
      'pl-PL': 'Środki Ochrony Indywidualnej (ŚOI)',
      'el-CY': 'Μέσα Ατομικής Προστασίας (ΜΑΠ)',
      'cs-CZ': 'Osobní Ochranné Pracovní Prostředky (OOPP)',
    },
    summary: {
      'en-GB':
        'Certified protective clothing, chemical-resistant gloves, goggles/face shields, and respirators designed to prevent dermal, ocular, or inhalation exposure during PPP mixing, tank loading, spraying, and equipment cleaning.',
      'pt-PT':
        'Vestuário de proteção certificado, luvas resistentes a produtos químicos, óculos/viseiras e respiradores concebidos para prevenir a exposição dérmica, ocular ou inalatória durante a preparação da calda, enchimento do depósito, aplicação e limpeza do equipamento.',
      'es-ES':
        'Ropa de protección certificada, guantes resistentes a productos químicos, gafas o pantallas faciales y mascarillas respiratorias para evitar exposición dérmica, ocular o inhalatoria durante la mezcla, carga del depósito, aplicación y limpieza.',
      'it-IT':
        'Indumenti protettivi certificati, guanti resistenti agli agenti chimici, occhiali o visiere e respiratori progettati per prevenire l’esposizione cutanea, oculare o inalatoria durante miscelazione, riempimento del serbatoio, irrorazione e pulizia.',
      'fr-FR':
        'Vêtements de protection certifiés, gants résistants aux produits chimiques, lunettes/visières et appareils respiratoires destinés à prévenir l’exposition cutanée, oculaire ou respiratoire lors de la préparation de la bouillie, du remplissage de la cuve, de la pulvérisation et du nettoyage.',
      'nl-BE':
        'Gecertificeerde beschermkledij, chemisch bestendige handschoenen, veiligheidsbrillen/gelaatsschermen en ademhalingsbescherming om huid-, oog- of inhalatieblootstelling tijdens mengen, vullen, spuiten en reinigen te voorkomen.',
      'pl-PL':
        'Certyfikowana odzież ochronna, rękawice chemoodporne, gogle lub przyłbice oraz półmaski filtrujące chroniące przed narażeniem skórnym, ocznym i inhalacyjnym podczas sporządzania cieczy, napełniania zbiornika, oprysku i mycia sprzętu.',
      'el-CY':
        'Πιστοποιημένος προστατευτικός ρουχισμός, γάντια ανθεκτικά σε χημικά, γυαλιά/προσωπίδες και αναπνευστήρες για την πρόληψη δερματικής, οφθαλμικής ή εισπνευστικής έκθεσης κατά την ανάμειξη, πλήρωση, ψεκασμό και καθαρισμό.',
      'cs-CZ':
        'Certifikovaný ochranný oděv, chemicky odolné rukavice, ochranné brýle či štíty a respirátory určené k prevenci kožní, oční a inhalační expozice při míchání jíchy, plnění nádrže, aplikaci a čištění zařízení.',
    },
    refCode: 'RENOVATE Project Glossary (GA 101134024)',
  },
];

