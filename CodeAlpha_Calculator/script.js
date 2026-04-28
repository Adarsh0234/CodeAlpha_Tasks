(function () {
  var current  = '0';
  var previous = '';
  var operator = null;
  var justCalc = false;

  var resultEl = document.getElementById('result');
  var exprEl   = document.getElementById('expression');
  var pad      = document.getElementById('buttons');
  var SYM = { '+':'+', '-':'−', '*':'×', '/':'÷' };

  function formatResult(val) {
    if (!isFinite(val)) return 'Error';

    if (Number.isInteger(val) && Math.abs(val) <= Number.MAX_SAFE_INTEGER) {
      return val.toString();
    }

    var rounded = parseFloat(val.toPrecision(10));
    if (Number.isInteger(rounded)) return rounded.toString();

    return rounded.toString();
  }

  function updateDisplay() {
    resultEl.textContent = current;
    var len = current.replace('-','').length;
    resultEl.style.fontSize = len > 11 ? '22px' : len > 8 ? '30px' : '42px';
  }

  function inputDigit(d) {
    if (justCalc) { current = d; justCalc = false; }
    else if (current === '0') { current = d; }
    else if (current.replace('-','').length < 15) { current += d; }
    updateDisplay();
  }

  function inputDecimal() {
    if (justCalc) { current = '0.'; justCalc = false; updateDisplay(); return; }
    if (!current.includes('.')) current += '.';
    updateDisplay();
  }

  function setOperator(op) {
    if (operator && !justCalc) compute(true);
    previous = current;
    operator = op;
    justCalc = false;
    current  = '0';
    exprEl.textContent = previous + ' ' + SYM[op];
  }

  function compute(silent) {
    if (!operator || previous === '') return;
    var a = parseFloat(previous), b = parseFloat(current);
    var res;
    if      (operator === '+') res = a + b;
    else if (operator === '-') res = a - b;
    else if (operator === '*') res = a * b;
    else if (operator === '/') res = b === 0 ? null : a / b;

    if (!silent) {
      exprEl.textContent = previous + ' ' + SYM[operator] + ' ' + current + ' =';
    }

    current  = (res === null) ? 'Error' : formatResult(res);
    operator = null;
    previous = '';
    justCalc = true;
    updateDisplay();
  }

  function clearAll() {
    current = '0'; previous = ''; operator = null; justCalc = false;
    exprEl.textContent = '';
    updateDisplay();
  }

  function toggleSign() {
    if (current === '0' || current === 'Error') return;
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    updateDisplay();
  }

  function applyPercent() {
    if (current === 'Error') return;
    current = formatResult(parseFloat(current) / 100);
    updateDisplay();
  }

  function animBtn(btn) {
    btn.classList.remove('pressed');
    void btn.offsetWidth;
    btn.classList.add('pressed');
  }

  pad.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    animBtn(btn);
    var digit  = btn.getAttribute('data-digit');
    var op     = btn.getAttribute('data-op');
    var action = btn.getAttribute('data-action');
    if (digit !== null)          inputDigit(digit);
    else if (op)                 setOperator(op);
    else if (action === 'clear')   clearAll();
    else if (action === 'sign')    toggleSign();
    else if (action === 'percent') applyPercent();
    else if (action === 'decimal') inputDecimal();
    else if (action === 'equals')  compute(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
    else if (e.key === '.')  inputDecimal();
    else if (e.key === '+')  setOperator('+');
    else if (e.key === '-')  setOperator('-');
    else if (e.key === '*')  setOperator('*');
    else if (e.key === '/') { e.preventDefault(); setOperator('/'); }
    else if (e.key === 'Enter' || e.key === '=') compute(false);
    else if (e.key === 'Backspace') {
      if (current.length > 1 && current !== 'Error') current = current.slice(0, -1);
      else current = '0';
      updateDisplay();
    }
    else if (e.key === 'Escape') clearAll();
    else if (e.key === '%')      applyPercent();
  });

  updateDisplay();
})();