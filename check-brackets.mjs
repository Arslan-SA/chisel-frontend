import fs from 'fs';

const code = fs.readFileSync('/Users/arslansa/chisel-frontend/src/components/ui/Dropdown.jsx', 'utf8');

let openParen = 0;
let closeParen = 0;
let openBrace = 0;
let closeBrace = 0;
let openBracket = 0;
let closeBracket = 0;
let inString = false;
let stringChar = '';
let inTemplate = false;
let line = 1;
let col = 1;

const locations = [];

for (let i = 0; i < code.length; i++) {
  const char = code[i];
  const nextChar = code[i + 1];
  
  if (char === '\n') {
    line++;
    col = 1;
  } else {
    col++;
  }
  
  if ((char === '"' || char === "'" || char === '`') && code[i - 1] !== '\\') {
    if (!inString && !inTemplate) {
      inString = true;
      stringChar = char;
    } else if (inString && char === stringChar) {
      inString = false;
      stringChar = '';
    }
  }
  
  if (char === '`') {
    inTemplate = !inTemplate;
  }
  
  if (!inString && !inTemplate) {
    switch (char) {
      case '(':
        openParen++;
        locations.push({ type: '(', line, col, index: i });
        break;
      case ')':
        closeParen++;
        locations.push({ type: ')', line, col, index: i });
        break;
      case '{':
        openBrace++;
        locations.push({ type: '{', line, col, index: i });
        break;
      case '}':
        closeBrace++;
        locations.push({ type: '}', line, col, index: i });
        break;
      case '[':
        openBracket++;
        break;
      case ']':
        closeBracket++;
        break;
    }
  }
}

console.log('Parens:', openParen, closeParen, openParen - closeParen);
console.log('Braces:', openBrace, closeBrace, openBrace - closeBrace);
console.log('Brackets:', openBracket, closeBracket, openBracket - closeBracket);

// Find unmatched open parens and braces
const unmatched = locations.filter(l => {
  const idx = locations.indexOf(l);
  const matching = locations.slice(idx + 1).find(l2 => 
    (l.type === '(' && l2.type === ')') || 
    (l.type === '{' && l2.type === '}')
  );
  return !matching;
});

console.log('\nUnmatched:', unmatched.slice(0, 20));