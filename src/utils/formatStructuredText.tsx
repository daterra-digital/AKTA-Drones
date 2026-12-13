import { ReactNode } from 'react';
import { renderLeadInText } from '../components/ui/BrandPrimitives';
import { LangCode } from '../data/types';

export type StructuredTextMode = 'items' | 'clauses' | 'faq';

const LANG_CONJUNCTIONS: Record<LangCode, string[]> = {
  'en-GB': [' and ', ' & '],
  'pt-PT': [' e ', ' & '],
  'es-ES': [' y ', ' e ', ' & '],
  'it-IT': [' e ', ' ed ', ' & '],
  'fr-FR': [' et ', ' & '],
  'nl-BE': [' en ', ' & '],
  'pl-PL': [' oraz ', ' i ', ' & '],
  'el-CY': [' και ', ' & '],
  'cs-CZ': [' a ', ' i ', ' & '],
};

const FALLBACK_CONJUNCTIONS = [' and ', ' e ', ' y ', ' et ', ' en ', ' i ', ' oraz ', ' και ', ' a ', ' & '];

const LEGAL_OR_AUTHORITY_START =
  /^(Reg\.|Dir\.|Law|Lei|Ley|Loi|Legge|Wet|Ustawa|Zákon|Decree|Decreto|Ordinance|Portaria|Orden|Arrêté|Ordinanza|Besluit|Circular|Ofício|ANAC|DGAV|AESA|MAPA|DGAC|ENAC|BCAA|DGLV|ULC|DCA|ÚCL|ÚKZÚZ|EASA|FAA|ISO|SORA|UAS|PPP|PIORiN|ITEAF|REGANIP|ROPO)/i;

const RIGHT_PREPOSITION_START =
  /^(ao|à|às|aos|al|alle|au|aux|to|for|of|with|on|in|van|voor|aan|met|σε|για|με|προς|pro|na|přes)\s+/i;

const LEFT_INCOMPLETE_END =
  /\b(of|on|for|to|with|by|from|in|de|da|do|das|dos|en|transposing|implementing|transpondo|transposant|provádějící|wdrażające|ενσωμάτωσης|covering|including|regarding)$/i;

const ABBREVIATION_BEFORE_COMMA =
  /\b(?:e\.g|i\.e|p\.ej|ex|np|bijv|např|etc|incl|art|no|nr|reg|dir|π\.χ)\.\s*$/i;

const ABBREVIATION_BEFORE_PERIOD =
  /\b(?:e\.g|i\.e|p\.ej|ex|np|bijv|např|etc|art|arts|no|n\.º|nr|č|čl|reg|dir|dec|jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|dez|ene|gen|janv|sty|lis|gru|kvě|pro|led|ed|al|dr|st|fig|vol|vs|s|op|cit)\.\s*$/i;

function capitaliseFirst(value: string, lang?: LangCode): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  const first = trimmed.charAt(0);
  if (/[a-zà-žα-ω]/i.test(first)) {
    return first.toLocaleUpperCase(lang ?? 'en-GB') + trimmed.slice(1);
  }
  return trimmed;
}

function cleanBulletItem(value: string, lang?: LangCode): string {
  const cleaned = value
    .trim()
    .replace(/^[,;\s]+/, '')
    .replace(/[.;]+$/, '')
    .trim();
  return capitaliseFirst(cleaned, lang);
}

function splitTopLevelSemicolons(text: string): string[] {
  const parts: string[] = [];
  let current = '';
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      parenDepth += 1;
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
    } else if (ch === '[') {
      bracketDepth += 1;
    } else if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
    }

    const atTopLevel = parenDepth === 0 && bracketDepth === 0;
    const isSemicolon = ch === ';';
    const prevChar = i > 0 ? text[i - 1] : '';
    const nextChar = i + 1 < text.length ? text[i + 1] : '';
    const isGreekAnoTeleia =
      (ch === '·' || ch === '\u0387') &&
      prevChar !== '' &&
      !/\s/.test(prevChar) &&
      (nextChar === '' || /\s/.test(nextChar));

    if (atTopLevel && (isSemicolon || isGreekAnoTeleia)) {
      if (current.trim()) parts.push(current.trim());
      current = '';
      continue;
    }

    current += ch;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

interface CommaSegment {
  text: string;
  strippedLeadingConjunction: boolean;
}

function stripLeadingConjunction(value: string, lang?: LangCode): CommaSegment {
  const trimmed = value.trim();
  const prefixes = lang
    ? LANG_CONJUNCTIONS[lang].map((c) => c.trim())
    : ['and', 'e', 'y', 'et', 'oraz', 'και'];

  for (const conj of prefixes) {
    if (conj === '&') continue;
    const re = new RegExp(`^${conj}\\s+`, 'i');
    if (re.test(trimmed)) {
      return {
        text: trimmed.replace(re, '').trim(),
        strippedLeadingConjunction: true,
      };
    }
  }
  return { text: trimmed, strippedLeadingConjunction: false };
}

const STANDALONE_LAW_OR_REQ_MARKER =
  /(\d|\(|§|\b(?:Art|Reg|Dir|Act|Law|Code|Order|Decree|Circular|Directive|Regulation|Regulations|Rules|Plan|Legislation|Programme|Guideline|Standards|Notice|Permit|Approval|Inspection|Equipment|Registration|Insurance|Competency|Operator|Certificate|Card|Licence|License|Compliance|Monitor|Zones|Geo-zones|Lei|Ley|Loi|Legge|Wet|Ustawa|Zákon|Decreto|Portaria|Orden|Arrêté|Ordinanza|Besluit|Vyhláška|Oběžník|Okólnik|Rozporządzenie|Registo|Seguro|Cumprimento|Qualificação|Cartão|Operador|Registro|Licencia|Seguro|Permiso|Assicurazione|Patentino|Registrazione|Verzekering|Vergunning|Fytolicentie|Ubezpieczenie|Rejestracja|Świadectwo|Pojištění|Registrace|Osvědčení|Νόμος|Απόφαση|Εγκύκλιος|Κανονισμός|Ασφάλιση|Εγγραφή|Άδεια|Κάρτα|Ικανότητα)\b)/i;

const COMPOUND_TITLE_CONTINUATION =
  /^[^(;]*\b(?:Act|Law|Code|Order|Decree|Regulations|Rules|Wet|Ustawa|Zákon|FIFRA)\b/i;

function splitTopLevelCommas(segment: string, lang?: LangCode): CommaSegment[] {
  const rawParts: string[] = [];
  let current = '';
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (ch === '(') {
      parenDepth += 1;
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
    } else if (ch === '[') {
      bracketDepth += 1;
    } else if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
    }

    if (parenDepth === 0 && bracketDepth === 0 && ch === ',') {
      const prevChar = i > 0 ? segment[i - 1] : '';
      const nextChar = i + 1 < segment.length ? segment[i + 1] : '';
      const isDecimalComma = /\d/.test(prevChar) && /\d/.test(nextChar);
      const isAbbrev = ABBREVIATION_BEFORE_COMMA.test(current) || current.trim().length < 5;

      if (!isDecimalComma && !isAbbrev) {
        if (current.trim()) rawParts.push(current.trim());
        current = '';
        continue;
      }
    }

    current += ch;
  }

  if (current.trim()) rawParts.push(current.trim());

  // Re-merge comma segments that belong to a single compound statutory title (e.g. "Federal Insecticide, Fungicide, and Rodenticide Act (FIFRA)")
  const mergedParts: string[] = [];
  for (let i = 0; i < rawParts.length; i++) {
    const part = rawParts[i];
    if (mergedParts.length > 0) {
      const prev = mergedParts[mergedParts.length - 1];
      const prevLacksClosingTitle =
        !/[)\d]/.test(prev) &&
        !/\b(Act|Law|Code|Order|Decree|Regulations|Rules|Plan|Legislation|Lei|Ley|Loi|Legge|Wet|Ustawa|Zákon|Portaria|Registration|Insurance|Competency|Card|Licence|License|Operator)\b/i.test(
          prev
        );
      const isSingleNounContinuation = !/\s/.test(part) && part.length <= 14;
      const isPairedActEnd =
        /^(?:and|y|e|et|i|oraz|en)\s+/i.test(part) && COMPOUND_TITLE_CONTINUATION.test(part);
      const isPrepositionalTitleEnd =
        /\b(?:sobre|su|sur\s+les|o)\s+[^,;]+$/i.test(prev) && /\(FIFRA\)/i.test(part);

      if (
        (prevLacksClosingTitle && (isSingleNounContinuation || isPairedActEnd)) ||
        isPrepositionalTitleEnd
      ) {
        mergedParts[mergedParts.length - 1] = `${prev}, ${part}`;
        continue;
      }
    }
    mergedParts.push(part);
  }

  return mergedParts.map((part, idx) =>
    idx === 0
      ? { text: part, strippedLeadingConjunction: false }
      : stripLeadingConjunction(part, lang)
  );
}

function isValidConjunctionSplit(left: string, right: string, conj: string): boolean {
  const leftClean = left.trim();
  const rightClean = right.trim().replace(/[.;]+$/, '').trim();

  if (!leftClean || !rightClean) return false;
  if (LEFT_INCOMPLETE_END.test(leftClean)) return false;
  if (RIGHT_PREPOSITION_START.test(rightClean)) return false;

  // Prevent splitting compound statutory titles like "Plant Protection Products and Biocides Act" or "Ley Federal sobre Insecticidas, Fungicidas y Rodenticidas (FIFRA)"
  if (
    !STANDALONE_LAW_OR_REQ_MARKER.test(leftClean) &&
    COMPOUND_TITLE_CONTINUATION.test(rightClean)
  ) {
    return false;
  }
  const rightWithoutTrailingParen = rightClean.replace(/\s*\([^)]*\)$/, '').trim();
  if (leftClean.includes(',') && !/\s/.test(rightWithoutTrailingParen)) {
    return false;
  }

  // Prevent Spanish/French preposition "en" ("in Category...") or Romance preposition "a" when language wasn't supplied
  if (conj === ' en ' && /^(Categor|Catégor|vigueur|aplicación)/i.test(rightClean)) {
    return false;
  }
  if (
    conj === ' a ' &&
    /^(la|las|los|o|os|Diret|Direct)/i.test(rightClean)
  ) {
    return false;
  }

  const leftStrong =
    leftClean.length >= 12 || LEGAL_OR_AUTHORITY_START.test(leftClean);
  const rightStrong =
    (rightClean.length >= 12 && (/\s/.test(rightClean) || rightClean.length >= 13)) ||
    LEGAL_OR_AUTHORITY_START.test(rightClean);

  return leftStrong && rightStrong;
}

function splitTopLevelConjunctionOnce(segment: string, lang?: LangCode): string[] {
  const conjunctions = lang ? LANG_CONJUNCTIONS[lang] : FALLBACK_CONJUNCTIONS;
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (ch === '(') {
      parenDepth += 1;
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
    } else if (ch === '[') {
      bracketDepth += 1;
    } else if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
    }

    if (parenDepth !== 0 || bracketDepth !== 0) continue;

    for (const conj of conjunctions) {
      const slice = segment.slice(i, i + conj.length);
      if (slice.toLowerCase() === conj.toLowerCase()) {
        const left = segment.slice(0, i);
        const right = segment.slice(i + conj.length);
        if (isValidConjunctionSplit(left, right, conj)) {
          return [left.trim(), right.trim()];
        }
      }
    }
  }

  return [segment];
}

function splitTopLevelSentences(text: string): string[] {
  const sentences: string[] = [];
  let current = '';
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') {
      parenDepth += 1;
    } else if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
    } else if (ch === '[') {
      bracketDepth += 1;
    } else if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
    }

    current += ch;

    if (parenDepth === 0 && bracketDepth === 0 && ch === '.') {
      const rest = text.slice(i + 1);
      const matchNext = /^\s+([A-ZÀ-ŽΑ-Ω])/.exec(rest);
      if (matchNext && !ABBREVIATION_BEFORE_PERIOD.test(current)) {
        sentences.push(current.trim());
        current = '';
      }
    }
  }

  if (current.trim()) sentences.push(current.trim());
  return sentences;
}

export function splitTopLevel(
  text: string,
  mode: 'items' | 'clauses',
  lang?: LangCode
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  if (mode === 'clauses') {
    const semiParts = splitTopLevelSemicolons(trimmed);
    if (semiParts.length >= 2) {
      return semiParts
        .map((part) => cleanBulletItem(part, lang))
        .filter(Boolean);
    }

    if (trimmed.length > 220) {
      const sentences = splitTopLevelSentences(trimmed);
      if (sentences.length >= 2) {
        return sentences.map((s) => capitaliseFirst(s.trim(), lang)).filter(Boolean);
      }
    }

    return [trimmed];
  }

  // mode === 'items'
  const semiParts = splitTopLevelSemicolons(trimmed);
  const commaSegments: CommaSegment[] = [];
  for (const semiPart of semiParts) {
    commaSegments.push(...splitTopLevelCommas(semiPart, lang));
  }

  const finalItems: string[] = [];
  for (const seg of commaSegments) {
    if (seg.strippedLeadingConjunction) {
      finalItems.push(seg.text);
    } else {
      finalItems.push(...splitTopLevelConjunctionOnce(seg.text, lang));
    }
  }

  const cleanedItems = finalItems
    .map((item) => cleanBulletItem(item, lang))
    .filter(Boolean);

  if (cleanedItems.length < 2) {
    return [trimmed];
  }

  return cleanedItems;
}

interface ParsedFaqAnswer {
  lead?: string;
  items: string[];
}

function parseFaqEnumeration(text: string, lang?: LangCode): ParsedFaqAnswer | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  // Match "(1) ... (2) ..." or "1) ... 2) ..." at top level
  const markerRegex = /(?:^|\s)(\(\d+\)|\b\d+\))\s+/g;
  const matches: { index: number; markerStart: number; contentStart: number }[] = [];
  let m: RegExpExecArray | null;

  while ((m = markerRegex.exec(trimmed)) !== null) {
    const fullMatch = m[0];
    const token = m[1];
    const markerStart = m.index + fullMatch.indexOf(token);
    const contentStart = m.index + fullMatch.length;
    matches.push({ index: m.index, markerStart, contentStart });
  }

  if (matches.length < 2) return null;

  const lead = trimmed.slice(0, matches[0].markerStart).trim();
  const rawItems: string[] = [];

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].contentStart;
    const end = i + 1 < matches.length ? matches[i + 1].markerStart : trimmed.length;
    let piece = trimmed.slice(start, end).trim();

    // Remove trailing conjunctions/delimiters before next numbered point (e.g., ", and", ", e", ", oraz", ", και")
    if (i + 1 < matches.length) {
      piece = piece
        .replace(/[,;\s]+(?:and|e|y|et|en|oraz|i|και|a)\s*$/i, '')
        .replace(/[,;\s]+$/i, '')
        .trim();
    }

    const cleaned = cleanBulletItem(piece, lang);
    if (cleaned) rawItems.push(cleaned);
  }

  if (rawItems.length < 2) return null;
  return { lead: lead || undefined, items: rawItems };
}

export function BulletList({
  items,
  className = '',
  renderItem,
}: {
  items: string[];
  className?: string;
  renderItem?: (item: string) => ReactNode;
}) {
  return (
    <ul
      className={`space-y-1.5 font-body text-xs sm:text-sm text-ink-muted leading-relaxed ${className}`}
    >
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full bg-ink-muted/65 mt-2 shrink-0"
            aria-hidden="true"
          />
          <span className="min-w-0 flex-1">
            {renderItem ? renderItem(item) : renderLeadInText(item)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function StructuredText({
  text,
  mode,
  lang,
  className = '',
}: {
  text: string;
  mode: StructuredTextMode;
  lang?: LangCode;
  className?: string;
}) {
  const trimmed = text.trim();
  if (!trimmed) return null;

  if (mode === 'faq') {
    const parsedFaq = parseFaqEnumeration(trimmed, lang);
    if (parsedFaq) {
      return (
        <div className={`flex flex-col gap-2 ${className}`}>
          {parsedFaq.lead && (
            <p className="font-body text-xs sm:text-sm text-ink leading-relaxed">
              {parsedFaq.lead}
            </p>
          )}
          <BulletList items={parsedFaq.items} />
        </div>
      );
    }

    return (
      <p className={`font-body text-xs sm:text-sm text-ink leading-relaxed ${className}`}>
        {renderLeadInText(trimmed)}
      </p>
    );
  }

  const parts = splitTopLevel(trimmed, mode, lang);
  if (parts.length >= 2) {
    return <BulletList items={parts} className={className} />;
  }

  return (
    <p className={`font-body text-xs sm:text-sm text-ink-muted leading-relaxed ${className}`}>
      {renderLeadInText(parts[0] ?? trimmed)}
    </p>
  );
}
