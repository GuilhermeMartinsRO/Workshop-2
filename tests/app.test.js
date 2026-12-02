const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function criarAplicacao() {
  const elementos = new Map();
  for (const id of ['inscricao-form', 'nome', 'idade', 'estudante', 'mensagem', 'total-inscritos', 'total-arrecadado', 'lista-inscritos']) {
    elementos.set(id, { value: '', checked: false, textContent: '', className: '', children: [], appendChild(item) { this.children.push(item); } });
  }
  const form = elementos.get('inscricao-form');
  form.addEventListener = (_evento, callback) => { form.enviar = callback; };
  form.reset = () => {
    elementos.get('nome').value = '';
    elementos.get('idade').value = '';
    elementos.get('estudante').checked = false;
  };
  elementos.get('nome').focus = () => {};
  const lista = elementos.get('lista-inscritos');
  Object.defineProperty(lista, 'innerHTML', { set() { lista.children = []; } });
  const document = { getElementById: (id) => elementos.get(id), createElement: () => ({ textContent: '' }) };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8'), { document });

  return {
    elementos,
    cadastrar(nome, idade, estudante = false) {
      elementos.get('nome').value = nome;
      elementos.get('idade').value = String(idade);
      elementos.get('estudante').checked = estudante;
      form.enviar({ preventDefault() {} });
    },
  };
}

test('rejeita participantes menores de 16 anos', () => {
  const app = criarAplicacao();
  app.cadastrar('Ana', 15);
  assert.equal(app.elementos.get('total-inscritos').textContent, '');
  assert.equal(app.elementos.get('lista-inscritos').children.length, 0);
  assert.match(app.elementos.get('mensagem').textContent, /16 anos/);
});

test('aplica desconto de 20% somente a estudantes', () => {
  const app = criarAplicacao();
  app.cadastrar('Ana', 16, true);
  app.cadastrar('Bruno', 20);
  const itens = app.elementos.get('lista-inscritos').children.map((item) => item.textContent);
  assert.match(itens[0], /R\$\s*80,00/);
  assert.match(itens[1], /R\$\s*100,00/);
  assert.equal(app.elementos.get('total-inscritos').textContent, 2);
});

test('atualiza o total arrecadado a cada inscrição confirmada', () => {
  const app = criarAplicacao();
  app.cadastrar('Ana', 20);
  assert.match(app.elementos.get('total-arrecadado').textContent, /R\$\s*100,00/);
  app.cadastrar('Bruno', 20, true);
  assert.match(app.elementos.get('total-arrecadado').textContent, /R\$\s*180,00/);
  app.cadastrar('Carla', 15);
  assert.match(app.elementos.get('total-arrecadado').textContent, /R\$\s*180,00/);
});
