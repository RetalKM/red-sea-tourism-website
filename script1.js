const warpper = document.querySelector('.warpper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnLog = document.querySelector('.btnLogin');
const iconClose = document.querySelector('.icon-close');

registerLink.addEventListener('click', ()=> {
    warpper.classList.add('active')
});

loginLink.addEventListener('click', ()=> {
    warpper.classList.remove('active')
});

btnLog.addEventListener('click', ()=> {
    warpper.classList.add('active-btn')
});

iconClose.addEventListener('click', ()=> {
    warpper.classList.remove('active-btn')
});