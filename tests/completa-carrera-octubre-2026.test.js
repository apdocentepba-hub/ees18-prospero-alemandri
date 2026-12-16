const fs = require('fs');
const path = require('path');
const assert = require('assert');

const root = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const strip = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&ordm;/g, 'º')
  .replace(/\s+/g, ' ')
  .trim();

const pagePath = path.join(root, 'mesas-completa-carrera-octubre-2026.html');
assert(fs.existsSync(pagePath), 'the October 2026 Completa Carrera schedule page must exist');

const page = read('mesas-completa-carrera-octubre-2026.html');
const text = strip(page);
const home = read('index.html');
const estudiantes = read('estudiantes-familias.html');

assert(text.includes('Mesas de examen Completa Carrera'), 'schedule page must identify Completa Carrera exams');
assert(text.includes('Octubre 2026'), 'schedule page must identify October 2026');
assert(text.includes('Turno Mañana'), 'schedule page must include morning shift');
assert(text.includes('Turno Tarde'), 'schedule page must include afternoon shift');
assert(text.includes('Materia Año Día Horario Profesor'), 'schedule tables must expose the five official columns');

const morningRows = [
  'LITERATURA 6º 5/10 7:30 TESOURO',
  'PORTUGUES III 6º 5/10 7:30 GIL',
  'TALLER DE PRODUCCION DE LENGUAJE 6º 5/10 9:50 DIMOLA',
  'AMBIENTE, DESARROLLO Y SOCIEDAD 6º 6/10 7:30 LUZZI',
  'CONSTRUCCION DE LA CIUDADANIA 1º 6/10 7:30 JAUME',
  'EDUCACION FISICA 6º 6/10 9:00 VIEYTES',
  'FISICA CLASICA Y MODERNA 6º 6/10 9:50 FILIPIAK',
  'GEOGRAFIA 4º 6/10 7:30 ALVARELLOS',
  'INTRODUCCIÒN A LA QUIMICA 5º 6/10 7:30 CANAY',
  'TALLER DE COMUN INST Y COMUNITARIA 6º 6/10 7:30 CARBONARO',
  'CS DE LA TIERRA 5º 7/10 7:30 LEAL',
  'GEOGRAFIA 5º 7/10 7:30 LEAL',
  'MATEMATICA 3º 7/10 7:30 PLATERO',
  'TRAB Y CIUDADANIA 6º 7/10 9:50 ACOSTA',
  'ARTE 6º 8/10 7:30 SUREDA',
  'EST INTERCULTURALES II 6º 8/10 9:50 FERRARE',
  'FISICA 5º 8/10 7:30 FRANCISCO',
  'INGLES 6º 8/10 7:30 REQUEIJO',
  'MATEMATICA 4º 9/10 7:30 BERDOTE',
  'MATEMATICA 6º 9/10 7:30 BERTOTTO'
];

const afternoonRows = [
  'BIOLOGIA 6º 5/10 15:20 LUZZI',
  'GEOGRAFIA 5º 5/10 15:20 WOHLGEMUTH',
  'FRANCES III 6º 6/10 16:20 LOMBAN',
  'FUNDAMENTOS DE LA QUIMICA 5º 6/10 15:20 CURA',
  'EST INTERCULTURALES I 5º 6/10 13:00 CORRADINO',
  'HISTORIA 4º/5º 7/10 13:00 GILIBERTO',
  'LITERATURA 6º 7/10 15:20 LYALL',
  'CS DE LA TIERRA 5º 8/10 13:00 AVILA',
  'FILOSOFIA 6º 8/10 13:00 CHARABATYN',
  'MATEMATICA 4º 8/10 15:20 MARTINEZ FIGUEREDO',
  'MATEMATICA 6º 8/10 13:00 BIBEL',
  'LITERATURA 5º 8/10 13:00 PEREZ',
  'OBS. DE COMUNICACIÒN, CULTURA Y SOCIEDAD 5º 9/10 15:20 MILLAN',
  'SOCIOLOGIA 5º 9/10 15:20 ENDRIGO',
  'TRABAJO Y CIUDADANIA 6º 9/10 13:00 LOPEZ'
];

for (const row of [...morningRows, ...afternoonRows]) {
  assert(text.includes(row), `schedule page must preserve official row: ${row}`);
}

assert(!/Imprimir|Guardar como PDF/i.test(text), 'schedule page must not include print/PDF controls');


const currentName = 'mesas-completa-carrera-diciembre-2026.html';
const current = read(currentName);
const currentText = strip(current);
const tramites = read('tramites.html');
const sitemap = read('sitemap.xml');
assert(current.includes('mesas-completa-carrera-octubre-2026.html'), 'the October archive must remain accessible');
assert(text.includes('Período finalizado'), 'the archive must identify the October period as completed');
assert(currentText.includes('Diciembre 2026') && currentText.includes('Turno Mañana') && currentText.includes('Turno Tarde'));
assert(currentText.includes('23 mesas') && currentText.includes('21 mesas'));
assert(currentText.includes('Materia Año Día Horario Profesor'));
assert(!/Imprimir|Guardar como PDF/i.test(currentText));
for (const page of [home, estudiantes, tramites]) {
  assert(page.includes(currentName), 'the current schedule must be accessible');
  assert(!page.includes('se publicará próximamente.'), 'the pending schedule notice must be removed');
}
assert(sitemap.includes(currentName));
const expectedRows = [
  "GEOGRAFIA 4º/5º 22/12 7:30 WOLGEMUTH",
  "GEOGRAFIA 6º 22/12 7:30 OTERO",
  "BIOLOGIA, GENETICA Y SOCIEDAD 6º 22/12 7:30 LUZZI",
  "CONSTRUCCION DE LA CIUDADANIA 1º 22/12 7:30 CATOIRA",
  "TALLER DE PRODUCCIÒN EN LENG 6º 22/12 7:30 CARBONARO",
  "TALLER DE COMUNIC INSTITUC Y COMUNITA 6º 22/12 7:30 CARBONARO",
  "AMBIENTE, DESAR Y SOCIEDAD 6º 22/12 7:30 LOPEZ PEREZ",
  "MATEMATICA 4º/5º 22/12 7:30 VARGAS",
  "PORTUGUES II Y III 5º/6º 22/12 7:30 GIL",
  "INT. A LA FISICA 4º 22/12 9:50 FILIPIAK",
  "QUIMICA 5º 22/12 9:50 FILIPIAK",
  "HISTORIA 6º 22/12 7:30 VAZQUEZ",
  "MATEMATICA 6º 28/12 7:30 BASUALDO/GROSS",
  "LITERATURA 5º 28/12 7:30 ALFARO",
  "HISTORIA 5º 28/12 9:50 CHACON",
  "INGLES 5º/6º 28/12 7:30 VILLAGRA",
  "ESTUDIOS INTERC I 5º 28/12 7:30 VILLAGRA",
  "CS DE LA TIERRA 5º 28/12 7:30 LEAL",
  "ARTE 6º 28/12 7:30 GARCIA",
  "FILOSOFIA 6º 28/12 7:30 MILONE",
  "EDUCACION FISICA 6º 28/12 8:00 FERNANDEZ",
  "TRAB Y CIUDADNIA 6º 28/12 9:50 ACOSTA",
  "INT A LA QUIMICA 4º 28/12 9:50 CURA",
  "TALLER DE PROUDUC DEL LENGUAJE 6º 22/12 13:00 CARBONARO/ CROCE",
  "COMUN Y TRANFORMAC SOCIO-COM SIGLO XXI 6º 22/12 13:00 CARBONARO/ CROCE",
  "CS DE LA TIERRA 5º 22/12 13:00 AVILA",
  "FUND DE LA QUIMICA 5º 22/12 13:00 CURA",
  "FRANCES III 6º 22/12 13:00 LOMBAN",
  "SOCIOLOGIA 5º 22/12 15:00 LATRECCHIAMA",
  "FISICA 5º 22/12 13:00 LUJAN",
  "HISTORIA 4º 22/12 15:00 CRUZ",
  "MATEMATICA 4º/6º 22/12 13:00 MARTINEZ FIGUEREDO",
  "MATEMATICA 3º 22/12 13:00 CAMPOS",
  "LITERATURA 5º 22/12 13:00 ZURITA",
  "LITERATURA 6º 22/12 13:00 ALEGRETTI",
  "PROYECTO DE INVESTIG EN CS SOCIALES 6º 22/12 13:00 KASSMANN",
  "TRABAJO Y CIUDADANIA 6º 28/12 13:00 ACOSTA",
  "BIOLOGIA, GENETICA Y SOC 6º 28/12 15:00 LUZZI",
  "ARTE 6º 28/12 13:00 MATEOS",
  "AMBIENTE, DESAR Y SOC 6º 28/12 13:00 VENEGAS",
  "FILOSOFIA 6º 28/12 15:00 SOTO",
  "HISTORIA 5º 28/12 13:00 DESCALZO",
  "EDUCACION FISICA 6º 28/12 13:00 PEREZ",
  "GEOGRAFIA 2º 28/12 15:00 REYNOSO"
];
for (const row of expectedRows) {
  assert(currentText.includes(row), 'December schedule must preserve row: ' + row);
}
assert.strictEqual((current.match(/<tr><td data-label="Materia">/g) || []).length, 44);


for (const section of current.matchAll(/<section class="schedule-block" aria-labelledby="turno-(?:manana|tarde)">[\s\S]*?<\/section>/g)) {
  const datesAndTimes = [...section[0].matchAll(/<td data-label="Día">(\d+)\/(\d+)<\/td><td data-label="Horario">(\d+):(\d+)<\/td>/g)]
    .map((row) => Number(row[2])*1000000 + Number(row[1])*10000 + Number(row[3])*100 + Number(row[4]));
  assert(datesAndTimes.length > 0, 'schedule must include times');
  assert(datesAndTimes.every((value, i) => i === 0 || datesAndTimes[i-1] <= value), 'each shift must be sorted by date and time');
}

console.log('Completa Carrera archive and December schedule: all assertions passed');
