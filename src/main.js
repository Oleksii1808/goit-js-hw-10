import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldResolve === true) {
                resolve(delay)
            } else {
                reject(delay)
            }
        }, delay)
    })
};



const addOrderRow = (drink) => {
    const listElement = document.createElement('li');
    listElement.classList.add('row-pending');
    listElement.textContent = `⏳ ${drink} · у роботі…`;
    orderLog.append(listElement);
    return listElement;
};


form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const drinkType = formData.get('drink');
    const state = formData.get('state');

    const duration = PREP_TIME[drinkType];

    const shouldResolve = state === 'fulfilled';

    const row = addOrderRow(drinkType);

    makeOrder(duration, shouldResolve)
        .then((delay) => {
            row.textContent = `✅ ${drinkType} · готове · ${duration} ms`;
            row.classList = 'row-ok';
        })
        .catch((delay) => {
            row.textContent = `❌ ${drinkType} · скасовано · ${duration} ms`;
            row.classList = 'row-err';
        })
        .finally(() => {
            row.textContent += ` · ${new Date().toLocaleTimeString("uk-UA")}`;

        })



})