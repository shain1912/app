import { color } from "../../theme/tokens";
import type { CodeLine, Tok } from "./types";

// 가벼운 Python 구문 토크나이저 — 스펙은 평범한 코드 문자열만 주고, 색은 여기서.
const S = color.syntax;
const KW = new Set([
  "def", "return", "from", "import", "for", "in", "if", "elif", "else", "while", "class", "with", "as",
  "and", "or", "not", "lambda", "pass", "break", "continue", "try", "except", "finally", "raise", "yield",
  "True", "False", "None", "is", "global", "nonlocal", "assert", "del", "await", "async",
]);
const BUILTIN = new Set([
  "print", "len", "range", "enumerate", "int", "str", "float", "list", "dict", "set", "tuple", "open",
  "sorted", "map", "filter", "zip", "sum", "min", "max", "abs", "round", "type",
]);

export function tokenizePython(src: string): CodeLine[] {
  return src.replace(/\r/g, "").split("\n").map(tokenizeLine);
}

function tokenizeLine(line: string): Tok[] {
  const re = /(\s+|#.*$|"[^"]*"|'[^']*'|\d+\.?\d*|[A-Za-z_]\w*|.)/g;
  const parts: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(line)) !== null) {
    parts.push(m[0]);
    if (m.index === re.lastIndex) re.lastIndex++; // 빈 매치 방지
  }
  const toks: Tok[] = parts.map((t, i) => {
    if (/^\s+$/.test(t)) return { t, c: S.ident };
    if (t.startsWith("#")) return { t, c: S.comment };
    if (/^["']/.test(t)) return { t, c: S.string };
    if (/^\d/.test(t)) return { t, c: S.num };
    if (/^[A-Za-z_]\w*$/.test(t)) {
      if (KW.has(t)) return { t, c: S.keyword };
      let j = i + 1;
      while (j < parts.length && /^\s+$/.test(parts[j])) j++;
      const isFunc = parts[j] === "(" || BUILTIN.has(t);
      return { t, c: isFunc ? S.func : S.ident };
    }
    return { t, c: S.ident };
  });
  return toks.length ? toks : [{ t: "", c: S.ident }];
}
