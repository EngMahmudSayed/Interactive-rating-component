const card = document.querySelector('.card'),
    submit = document.querySelector('.submit'),
    ratebtns = document.querySelectorAll('.rate button'),
    ratenum = document.querySelector('.ratenum'),
    thank = document.querySelector('.thank');
let flage = false,
    rate = '';

console.log(ratebtns);

ratebtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        ratebtns.forEach((btn) => {
            btn.classList.remove('active');
        });
        btn.classList.add('active');
        flage = true;
        rate = btn.textContent;
    });
});

submit.addEventListener('click', () => {
    if (flage) {
        card.classList.add('hide');

        setTimeout(() => {
            card.style.display = 'none';
            thank.style.display = 'flex';
        }, 500);


        ratenum.textContent = rate;
    } else {
        Swal.fire({
            title: "Invalid Rating?",
            text: "Please select a rating",
            icon: "warning"
        })
    }
});

