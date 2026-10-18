const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('style.css', 'utf8');
const script = fs.readFileSync('script.js', 'utf8');

assert(/class="saldo"/.test(html), 'HTML deve conter o container de saldo com a classe "saldo".');
assert(/\.saldo\s*\{/.test(css), 'O CSS deve definir estilos para .saldo.');
assert(!/onclick=/.test(script), 'A remoção de transações não deve usar onclick inline.');

console.log('Teste de validação do projeto: OK');
