const editor = document.getElementById('editor');
const consoleEl = document.getElementById('console');
const SAMPLE = `owner main

import c all

struct Person {
    name
    age
}

f"greet" paras(person) return[string] {
    return "hello, {person.name}"
}

f"main" paras() {
    var p = Person{name: "Nova", age: 21}
    io.print(greet(p))
    io.print("Noxium on Android (editor mode)")
}

main()
`;

function log(msg){ consoleEl.textContent = msg; }
function load(){
  const saved = localStorage.getItem('noxide_mobile_main_nox');
  editor.value = saved || SAMPLE;
  log(saved ? 'Loaded saved file.' : 'Loaded sample.');
}
function save(){
  localStorage.setItem('noxide_mobile_main_nox', editor.value);
  log('Saved locally on device.');
}
function copy(){
  navigator.clipboard?.writeText(editor.value).then(()=>log('Copied to clipboard.')).catch(()=>{
    editor.select(); document.execCommand('copy'); log('Copied to clipboard.');
  });
}
function fresh(){ editor.value = SAMPLE; log('New sample loaded (not saved).'); }

document.getElementById('btnSave').addEventListener('click', save);
document.getElementById('btnSample').addEventListener('click', fresh);
document.getElementById('btnCopy').addEventListener('click', copy);
document.getElementById('btnNew').addEventListener('click', ()=>{ editor.value='owner main\n\nimport c all\n\nf"main" paras() {\n    io.print("Hello, world!")\n}\n\nmain()\n'; log('New file.'); });
editor.addEventListener('input', ()=>{ localStorage.setItem('noxide_mobile_main_nox', editor.value); });
load();
