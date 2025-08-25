const SAFE_EXPR = /^[0-9+\-*/(). %]*$/;
const display = document.getElementById('display');
const historyEl = document.getElementById('history');
let current = '0';
let justEvaluated = false;

function updateDisplay(){ display.textContent = current.replace(/\./g, ','); }
function appendDigit(d){ if(justEvaluated){ current='0'; justEvaluated=false; } current = current==='0'?d:current+d; updateDisplay(); }
function addDot(){ if(/\d+(?:\.\d+)?$/.test(current) && !current.endsWith('.')){ current+='.'; updateDisplay(); } }
function setOp(op){ justEvaluated=false; current=current.replace(/([+\-*/])\s*$/,''); current+=' '+op+' '; updateDisplay(); }
function clearAll(){ current='0'; historyEl.textContent=''; updateDisplay(); }
function clearEntry(){ current='0'; updateDisplay(); }
function backspace(){ if(justEvaluated){ current='0'; justEvaluated=false; } else current=current.slice(0,-1)||'0'; updateDisplay(); }
function toggleSign(){ const m=current.match(/(.*?)(-?)(\d+(?:\.\d+)?)$/); if(!m)return; current=m[1]+(m[2]=='-'?m[3]:'-'+m[3]); updateDisplay(); }
function percent(){ const m=current.match(/(.*?)(\d+(?:\.\d+)?)$/); if(!m)return; current=m[1]+(parseFloat(m[2])/100); updateDisplay(); }
function sqrt(){ const m=current.match(/(.*?)(\-?\d+(?:\.\d+)?)$/); if(!m)return; const num=parseFloat(m[2]);
   if(num<0){ display.textContent='Hata'; return; } current=m[1]+Math.sqrt(num); updateDisplay(); }
function evaluateExpr(){ const expr=current.replace(/,/g,'.'); 
if(!SAFE_EXPR.test(expr)){ display.textContent='Hatalı ifade'; return;

 } try{ const result=Function('return ('+expr+')')(); historyEl.textContent=current.replace(/\./g,',')+' ='; 
 current=String(result); justEvaluated=true; updateDisplay(); }catch{ display.textContent='Hata'; } }

document.addEventListener('click',(e)=>{ const btn=e.target.closest('button');
  if(!btn)return; if(btn.dataset.digit) return appendDigit(btn.dataset.digit);
  if(btn.dataset.op) return setOp(btn.dataset.op); 
  if(btn.dataset.action){ if(btn.dataset.action==='dot') return addDot(); 
  if(btn.dataset.action==='clear') return clearAll();
  if(btn.dataset.action==='clear-entry') return clearEntry();
  if(btn.dataset.action==='backspace') return backspace(); 
  if(btn.dataset.action==='sign') return toggleSign(); 
  if(btn.dataset.action==='percent') return percent(); if(btn.dataset.action==='sqrt') return sqrt(); 
  if(btn.dataset.action==='equals') return evaluateExpr(); } });