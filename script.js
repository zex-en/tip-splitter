const billInput = document.getElementById('bill');
const tipButtons = Array.from(document.querySelectorAll('.tip-btn'));
const customTipInput = document.getElementById('tip-custom');
const peopleInput = document.getElementById('people');
const tipAmountEl = document.getElementById('tip-amount');
const grandTotalEl = document.getElementById('grand-total');
const perPersonEl = document.getElementById('per-person');
const resetBtn = document.getElementById('reset-btn');
const billError = document.getElementById('bill-error');
const tipError = document.getElementById('tip-error');
const peopleError = document.getElementById('people-error');

const state = {
  bill: '',
  tip: 15,
  people: '1',
  activeTipButton: '15',
};

function parseNumber(value) {
  const cleaned = value.replace(/[^0-9.]/g, '');
  return cleaned === '' ? null : Number(cleaned);
}

function parseInteger(value) {
  const cleaned = value.replace(/[^0-9]/g, '');
  return cleaned === '' ? null : Number(cleaned);
}

function setActiveTip(value) {
  tipButtons.forEach((button) => {
    const buttonTip = button.dataset.tip;
    if (buttonTip === String(value)) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

function validate() {
  let valid = true;
  billError.textContent = '';
  tipError.textContent = '';
  peopleError.textContent = '';

  const billValue = parseNumber(state.bill);
  if (billValue === null || Number.isNaN(billValue) || billValue <= 0) {
    billError.textContent = 'Bill must be a positive number.';
    valid = false;
  }

  const tipValue = parseNumber(state.tip === '' ? '' : String(state.tip));
  if (tipValue === null || Number.isNaN(tipValue) || tipValue < 0 || tipValue > 100) {
    tipError.textContent = 'Tip must be between 0 and 100.';
    valid = false;
  }

  const peopleValue = parseInteger(state.people);
  if (peopleValue === null || Number.isNaN(peopleValue) || peopleValue < 1) {
    peopleError.textContent = 'People must be an integer of 1 or more.';
    valid = false;
  }

  return { valid, billValue, tipValue, peopleValue };
}

function roundUpToCents(amount) {
  return Math.ceil(amount * 100) / 100;
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function updateOutputs() {
  const { valid, billValue, tipValue, peopleValue } = validate();

  if (!valid) {
    tipAmountEl.textContent = '$0.00';
    grandTotalEl.textContent = '$0.00';
    perPersonEl.textContent = '$0.00';
    return;
  }

  const tipAmount = billValue * tipValue / 100;
  const total = billValue + tipAmount;
  const perPersonRaw = total / peopleValue;
  const perPersonRounded = roundUpToCents(perPersonRaw);
  const perPersonTotal = perPersonRounded * peopleValue;
  const extra = perPersonTotal - total;

  tipAmountEl.textContent = formatMoney(roundUpToCents(tipAmount));
  grandTotalEl.textContent = formatMoney(roundUpToCents(total + extra));
  perPersonEl.textContent = formatMoney(perPersonRounded);
}

function syncState() {
  billInput.value = state.bill;
  customTipInput.value = state.activeTipButton === 'custom' ? state.tip : '';
  peopleInput.value = state.people;
  setActiveTip(state.activeTipButton);
  updateOutputs();
}

function handleBillInput(event) {
  state.bill = event.target.value;
  updateOutputs();
}

function handleTipButton(event) {
  const tipValue = event.currentTarget.dataset.tip;
  state.tip = Number(tipValue);
  state.activeTipButton = tipValue;
  customTipInput.value = '';
  updateOutputs();
}

function handleCustomTipInput(event) {
  state.tip = event.target.value;
  state.activeTipButton = 'custom';
  setActiveTip('custom');
  updateOutputs();
}

function handlePeopleInput(event) {
  state.people = event.target.value;
  updateOutputs();
}

function resetAll() {
  state.bill = '';
  state.tip = 15;
  state.people = '1';
  state.activeTipButton = '15';
  billError.textContent = '';
  tipError.textContent = '';
  peopleError.textContent = '';
  syncState();
}

billInput.addEventListener('input', handleBillInput);
tipButtons.forEach((button) => button.addEventListener('click', handleTipButton));
customTipInput.addEventListener('input', handleCustomTipInput);
peopleInput.addEventListener('input', handlePeopleInput);
resetBtn.addEventListener('click', resetAll);

syncState();
