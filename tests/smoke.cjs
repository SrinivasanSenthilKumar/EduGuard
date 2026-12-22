const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const elements = {};
const storage = new Map();
const context = vm.createContext({
  document: {
    querySelector: selector => elements[selector] ??= {},
    body: { style: { setProperty() {} } }
  },
  localStorage: {
    getItem: key => storage.get(key),
    setItem: (key,value) => storage.set(key,value)
  }
});
const run = code => vm.runInContext(code, context);
run(html.split('<script>')[1].split('</script>')[0]);
for (const role of ['Parent','Teacher','Student','Principal']) {
  for (let person=0; person<6; person++) {
    for (let page=0; page<7; page++) {
      run(`role='${role}';person=${person};go(${page})`);
      assert.ok(elements['#view'].innerHTML.length);
    }
  }
}
run("person=0;role='Teacher';go(1);publish({type:'Homework',title:'Practice',text:'Fractions',date:'2027-01-08',min:20});go(6)");
assert.match(elements['#view'].innerHTML,/65 min/);
run("role='Student';go(1);answer(0,{answer:'0.7'});role='Teacher';review(0,{state:'3',note:'Try again'})");
assert.ok(run('pending(0).includes(db.work[0])'));
run("role='Student';answer(0,{answer:'0.75'});role='Teacher';review(0,{state:'2',note:'Correct'})");
assert.equal(run('pending(0).includes(db.work[0])'),false);
assert.equal(run('db.work[0].answers[1].state'),0);
assert.equal(run('rate(db.students[2])'),65);
assert.ok(storage.size);
console.log('Passed 168 view combinations, workload, revision, verification, attendance and storage checks.');
