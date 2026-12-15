/** Short examples for the animated code editor on Home: each one is typed, kept, then deleted. */

export type TokenKind =
  | 'keyword'
  | 'string'
  | 'function'
  | 'comment'
  | 'number'
  | 'type'
  | 'tag'
  | 'attr'
  | 'plain'

export type Token = {
  kind: TokenKind
  text: string
}

type Syntax = 'js' | 'java' | 'html' | 'python'

export type CodeSnippet = {
  id: string
  fileName: string
  code: string
  tokens: Token[]
  length: number
  lines: number
}

type SyntaxRules = {
  keywords: Set<string>
  types: Set<string>
  /** Capitalised words (class names) are shown as types. */
  capitalisedTypes: boolean
  /** Source of the comment pattern, matched before anything inside the comment. */
  comment: string
  /** Extra patterns tried after strings and numbers, with the kind they produce. */
  extra: { source: string; kind: TokenKind }[]
}

const RULES: Record<Syntax, SyntaxRules> = {
  js: {
    keywords: new Set(['function', 'let', 'const', 'for', 'of', 'if', 'return']),
    types: new Set(),
    capitalisedTypes: true,
    comment: String.raw`\/\/[^\n]*`,
    extra: [],
  },
  java: {
    keywords: new Set(['public', 'private', 'class', 'return']),
    types: new Set(['int', 'void']),
    capitalisedTypes: true,
    comment: String.raw`\/\/[^\n]*`,
    extra: [],
  },
  html: {
    keywords: new Set(),
    types: new Set(),
    capitalisedTypes: false,
    comment: String.raw`<!--[\s\S]*?-->`,
    extra: [
      { source: String.raw`<\/?[A-Za-z][\w-]*|\/?>`, kind: 'tag' },
      { source: String.raw`#[0-9a-fA-F]{3,8}\b`, kind: 'number' },
      { source: String.raw`\.[A-Za-z][\w-]*`, kind: 'function' },
    ],
  },
  python: {
    keywords: new Set(['def', 'for', 'in', 'return']),
    types: new Set(),
    capitalisedTypes: false,
    comment: '#[^\\n]*',
    extra: [],
  },
}

const NUMBER = String.raw`\d+(?:\.\d+)?(?:px|rem|em)?\b`
const STRING = String.raw`"[^"\n]*"|'[^'\n]*'`
const WORD = String.raw`[A-Za-z_][\w-]*`

/** Splits source code into highlighted tokens. The tokens always join back into the source. */
function tokenize(code: string, syntax: Syntax): Token[] {
  const rules = RULES[syntax]
  // Groups: 1 comment, 2 string, 3 number, 4..n extra patterns, then word, then anything else.
  const groups = [
    rules.comment,
    STRING,
    NUMBER,
    ...rules.extra.map((item) => item.source),
    // Hyphens belong to a word only in HTML and CSS (for example `data-id`).
    syntax === 'html' ? WORD : String.raw`[A-Za-z_]\w*`,
    String.raw`\s+|[^\s]`,
  ]
  const pattern = new RegExp(groups.map((source) => `(${source})`).join('|'), 'g')
  const extraStart = 4
  const wordGroup = extraStart + rules.extra.length
  const tokens: Token[] = []

  for (const match of code.matchAll(pattern)) {
    const text = match[0]
    const next = code[(match.index ?? 0) + text.length]
    let kind: TokenKind = 'plain'

    if (match[1]) kind = 'comment'
    else if (match[2]) kind = 'string'
    else if (match[3]) kind = 'number'
    else if (match[wordGroup]) {
      if (rules.keywords.has(text)) kind = 'keyword'
      else if (rules.types.has(text) || (rules.capitalisedTypes && /^[A-Z]/.test(text))) kind = 'type'
      else if (next === '(') kind = 'function'
      else if (next === ':' || (syntax === 'html' && next === '=')) kind = 'attr'
    } else {
      for (let index = 0; index < rules.extra.length; index += 1) {
        if (match[extraStart + index]) kind = rules.extra[index].kind
      }
    }

    const previous = tokens[tokens.length - 1]
    if (previous && previous.kind === 'plain' && kind === 'plain') previous.text += text
    else tokens.push({ kind, text })
  }

  return tokens
}

function snippet(id: string, fileName: string, syntax: Syntax, code: string): CodeSnippet {
  return {
    id,
    fileName,
    code,
    tokens: tokenize(code, syntax),
    length: code.length,
    lines: code.split('\n').length,
  }
}

export const codeSnippets: CodeSnippet[] = [
  snippet(
    'javascript',
    'script.js',
    'js',
    `// Find the best score
function bestScore(scores) {
  let best = 0;
  for (const score of scores) {
    if (score > best) {
      best = score;
    }
  }
  return best;
}`,
  ),
  snippet(
    'java',
    'Counter.java',
    'java',
    `public class Counter {
  private int count = 0;

  public void increment() {
    count++;
  }

  public int total() {
    return count;
  }
}`,
  ),
  snippet(
    'html',
    'index.html',
    'html',
    `<button class="btn">
  Apply now
</button>
<style>
  .btn {
    padding: 12px 24px;
    color: white;
    background: #2557d6;
  }
</style>`,
  ),
  snippet(
    'python',
    'app.py',
    'python',
    `# Fibonacci numbers
def fibonacci(n):
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result

print(fibonacci(8))`,
  ),
]

export const CODE_LINES_MAX = Math.max(...codeSnippets.map((item) => item.lines))
