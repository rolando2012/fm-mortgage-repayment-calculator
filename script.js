const form = document.querySelector('#mortgage-form');
const amount = document.querySelector('#amount');
const amountError = document.querySelector('#amount-error');
const term = document.querySelector('#term');
const termError = document.querySelector('#term-error');
const rate = document.querySelector('#rate');
const rateError = document.querySelector('#rate-error');
const typeSet = document.querySelector('.calculator__type');
const typeError = document.querySelector('#type-error');

const resultEmpty = document.querySelector('.result__empty');
const resultCompleted = document.querySelector('.result__completed');
const resultP = document.querySelector('.result__repayment');
const resultT = document.querySelector('.result__term');

const clear = document.querySelector('.calculator__clear');

const formtoLibras = new Intl.NumberFormat('en-GB',{
    style: 'currency',
    currency: 'GBP'
});

form.addEventListener('submit', calculation);
clear.addEventListener('click', clearAll);
form.addEventListener('input', cleanError);

function calculation(e){
    e.preventDefault();

    const data = new FormData(form);
    const validations = [
        validationNumber(data, 'amount', amount, amountError),
        validationNumber(data, 'term', term, termError),
        validationNumber(data, 'rate', rate, rateError),
        validation(data, 'type', typeSet, typeError)
    ];

    if(!validations.every(v=>v===true)){
        const firstInvalid = form.querySelector('input[aria-invalid="true"]') || form.querySelector('[aria-invalid="true"] input');
        firstInvalid?.focus();
        return;
    }
    calculationResult(data);
}

function calculationResult(data){
    const p = Number(data.get('amount'));
    const interest = Number(data.get('rate'));
    const term = Number(data.get('term'));
    
    const r = interest / (100*12);
    const n = term * 12;

    if(data.get('type') === 'repayment') repayment(p, r, n);
    else interestOnly(p, r, n);
}

function repayment(p, r, n){
    const factor = (1+r)**n;
    const m = p * ((r*factor)/(factor-1));
    const total = m * n;
    showResult(m, total);
}

function interestOnly(p, r, n){
    const m = p * r;
    const total = (m*n)+p;
    showResult(m, total);
}

function showResult(m, total){
    resultEmpty.hidden = true;
    resultCompleted.hidden = false;
    resultP.textContent = formtoLibras.format(m);
    resultT.textContent = formtoLibras.format(total);
}

function validationNumber(data, value, input, error){
    const inputValue = data.get(value)?.trim() ?? '';
    if(inputValue === '' || isNaN(inputValue) || Number(inputValue) <= 0){
        setError(input, error, true);
        return false;
    }else{
        setError(input, error, false);
        return true;
    }
}

function validation(data, value, input, error){
    const inputValue = data.get(value);
    if(inputValue === null || inputValue.trim() === ''){
        setError(input, error, true);
        return false;
    }else{
        setError(input, error, false);
        return true;
    }
}

function setError(input, error, hasError){
    input.setAttribute('aria-invalid', String(hasError));
    error.hidden = !hasError;
}

function clearAll(){
    form.reset();

    setError(amount, amountError, false);
    setError(term, termError, false);
    setError(rate, rateError, false);
    setError(typeSet, typeError, false);
    amount.focus();

    resultEmpty.hidden = false;
    resultCompleted.hidden = true;
    resultP.textContent = '';
    resultT.textContent = '';
}

function cleanError(e){
    const target = e.target.type === 'radio' ? typeSet : e.target;
    if (target.getAttribute('aria-invalid') === 'true') {
        const error = document.querySelector(`#${target.getAttribute('aria-describedby')}`);
        setError(target, error, false);
    }
}