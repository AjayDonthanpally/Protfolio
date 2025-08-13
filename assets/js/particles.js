const codeContainer = document.getElementById('code-bg');

const codeSymbols = [
  // HTML tags & syntax
  '<div>', '</div>', '<span>', '</span>', '<a>', '</a>', '<p>', '</p>', '<h1>', '</h1>', '<ul>', '</ul>', '<li>', '</li>', '<img>', '<input>',
  '<', '>', '</', '/>', '=', '"', "'", '{', '}', ':', ';', ',', 

  // CSS properties and units
  'color', 'background', 'font-size', 'margin', 'padding', 'border', 'width', 'height', 'display',
  '#fff', '#000', 'rgba(0,0,0,0.5)', 'px', '%', 'em', 'rem',

  // JavaScript / programming operators
  '+', '-', '*', '/', '%', '==', '===', '!=', '!==', '<=', '>=', '<', '>',
  '&&', '||', '!', '?', ':', '=>',

  // Programming keywords
  'var', 'let', 'const', 'function', 'return', 'if', 'else', 'for', 'while', 'class', 'new', 'try', 'catch', 'throw',

  // Hacker / coding themed words and phrases
  'error', 'debug', 'compile', 'syntax', 'stack overflow', 'exception', 'null pointer', 'injection', 'payload', 'shellcode',
  'runtime', 'variable', 'boolean', 'loop', 'algorithm', 'recursion', 'API', 'IDE', 'git', 'commit', 'push', 'fork',
  'binary', 'hexadecimal', 'byte', 'bit', 'buffer', 'overflow', 'root', 'admin', 'exploit', 'breach', 'encrypt', 'decrypt',
  'malware', 'phishing', 'firewall', 'proxy', 'token', 'hash', 'well coder', 'script kiddie', 'hacktivist', 'payload',
  'zero day', 'backdoor', 'daemon', 'botnet',

  // CS theory / automata related
  'finite automata', 'Turing machine', 'state transition', 'freezing', 'pushdown automaton', 'regex', 'context-free grammar',

  // Emojis related to coding/tech
  '💻', '🖥️', '👨‍💻', '👩‍💻', '🐞', '⚙️', '🛠️', '🔒', '📟', '🧑‍💻', '🔧', '🧪', '🧬', '🔥', '🧑‍🚀'
];

// Helper: generate a random binary string of length between 4-12
function randomBinary() {
  const length = 4 + Math.floor(Math.random() * 9);
  let result = '';
  for(let i=0; i < length; i++) {
    result += Math.random() < 0.5 ? '0' : '1';
  }
  return result;
}

function createCodeSymbol() {
  const symbol = document.createElement('div');
  symbol.classList.add('code-symbol');

  // 20% chance to show random binary string
  if (Math.random() < 0.2) {
    symbol.textContent = randomBinary();
  } else {
    symbol.textContent = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
  }

  symbol.style.left = Math.random() * 100 + 'vw';

  const duration = 8 + Math.random() * 10;
  symbol.style.animationDuration = `${duration}s`;

  symbol.style.fontSize = `${12 + Math.random() * 12}px`;
  symbol.style.transform = `rotate(${Math.random() * 360}deg)`;

  codeContainer.appendChild(symbol);

  setTimeout(() => {
    codeContainer.removeChild(symbol);
  }, duration * 1000);
}

setInterval(createCodeSymbol, 250);
