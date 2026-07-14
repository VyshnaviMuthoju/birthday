const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
const scriptPath = path.join(root, 'script.js');

if (!fs.existsSync(htmlPath)) {
  console.error('index.html not found');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const scriptContent = fs.existsSync(scriptPath) ? fs.readFileSync(scriptPath, 'utf8') : '';

const dom = new JSDOM(html, { runScripts: 'dangerously', resources: 'usable', url: 'http://localhost' });
const { window } = dom;

const logs = [];
const origConsole = window.console;
window.console = {
  log: (...a) => { logs.push({ type: 'log', text: a.join(' ') }); origConsole.log(...a); },
  error: (...a) => { logs.push({ type: 'error', text: a.join(' ') }); origConsole.error(...a); },
  warn: (...a) => { logs.push({ type: 'warn', text: a.join(' ') }); origConsole.warn(...a); },
  info: (...a) => { logs.push({ type: 'info', text: a.join(' ') }); origConsole.info(...a); }
};

global.window = window;
global.document = window.document;

go();

async function go(){
  try{
    if(scriptContent) {
      window.eval(scriptContent);
    }
  }catch(e){
    console.error('Script eval error:', e && e.stack ? e.stack : e);
  }

  // try to click the button if present
  const btn = window.document.getElementById('openLetter');
  if(btn){
    try{
      const ev = new window.Event('click', { bubbles: true, cancelable: true });
      btn.dispatchEvent(ev);
    }catch(e){
      console.error('Dispatch click error:', e && e.stack ? e.stack : e);
    }
  } else {
    console.error('Button `openLetter` not found in DOM');
  }

  // wait for animations/intervals to run
  setTimeout(()=>{
    console.log('\n---COLLECTED CONSOLE LOGS---');
    logs.forEach(l=>{
      console.log(`${l.type.toUpperCase()}: ${l.text}`);
    });
    console.log('---END LOGS---');
    process.exit(0);
  }, 6000);
}
