const fs = require('fs');
const path = require('path');

const code = fs.readFileSync('/Users/arslansa/chisel-frontend/src/components/ui/Dropdown.jsx', 'utf8');

// Count opening and closing braces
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

for (let i = 0; i < code.length; i++) {
  const char = code[i];
  const nextChar = code[i + 1];
  
  if (char === '\n') {
    line++;
  }
  
  // Handle strings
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
        break;
      case ')':
        closeParen++;
        break;
      case '{':
        openBrace++;
        break;
      case '}':
        closeBrace++;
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

console.log('Line count:', code.split('\n').length);
console.log('Parens:', openParen, closeParen, openParen - closeParen);
console.log('Braces:', openBrace, closeBrace, openBrace - closeBrace);
console.log('Brackets:', openBracket, closeBracket, openBracket - closeBracket);