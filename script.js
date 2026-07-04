let money = 1000;
let ykprice = 150;
let bhprice = 200;
let gaprice = 175;
let fnprice = 210;
let ykbought = false;
let bhbought = false;
let gabought = false;
let fnbought = false;
let timeCount = 6;

const text = document.getElementById("text");
const dola = document.querySelector(".money");
const yeskia = document.getElementById("yeskia");
const bighard = document.getElementById("bighard");
const gapple = document.getElementById("gapple");
const fony = document.getElementById("fony");
const elem = document.getElementById("chart-container");

function reloadUI(){
    dola.textContent = "$" + money;
    yeskia.innerHTML = !ykbought ? `Buy Yeskia Phones<br>($${ykprice})` : `Sell Yeskia Phones<br>($${ykprice})`;
    bighard.innerHTML = !bhbought ? `Buy Bighard Electronics<br>($${bhprice})` : `Sell Bighard Electronics<br>($${bhprice})`;
    gapple.innerHTML = !gabought ? `Buy Green Apple Phones<br>($${gaprice})` : `Sell Green Apple Phones<br>($${gaprice})`;
    fony.innerHTML = !fnbought ? `Buy Fony Entertainment<br>($${fnprice})` : `Sell Fony Entertainment<br>($${fnprice})`; // Fixed typo here
}

const ctx = document.getElementById('marketChart').getContext('2d');

const marketChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['', '', '', '', ''],
        datasets: [
            {
                label: 'Yeskia',
                data: [150, 155, 148, 162, 150],
                borderColor: '#005fff',
                tension: 0.2
            },
            {
                label: 'Bighard',
                data: [200, 195, 205, 210, 200],
                borderColor: '#ffd24c',
                tension: 0.2
            },
            {
                label: 'Gapple',
                data: [175, 180, 170, 175, 175],
                borderColor: '#00ff77',
                tension: 0.2
            },
            {
                label: 'Fony',
                data: [210, 215, 220, 205, 210],
                borderColor: '#00fcd6',
                tension: 0.2
            }
        ]
    },
    options: {
        responsive: true,
        animation: {
            duration: 350,
            easing: 'linear'
        },
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                ticks: {
                    display: false
                }
            }
        }
    }
});

function handleTrade(stock) {
    if (stock === 'yeskia') {
        if (!ykbought) {
            if (money >= ykprice) { money -= ykprice; ykbought = true; }
        } else {
            money += ykprice; ykbought = false;
        }
    } else if (stock === 'bighard') {
        if (!bhbought) {
            if (money >= bhprice) { money -= bhprice; bhbought = true; }
        } else {
            money += bhprice; bhbought = false;
        }
    } else if (stock === 'gapple') {
        if (!gabought) {
            if (money >= gaprice) { money -= gaprice; gabought = true; }
        } else {
            money += gaprice; gabought = false;
        }
    } else if (stock === 'fony') {
        if (!fnbought) {
            if (money >= fnprice) { money -= fnprice; fnbought = true; }
        } else {
            money += fnprice; fnbought = false;
        }
    }
    reloadUI();
}

yeskia.addEventListener('click', () => handleTrade('yeskia'));
bighard.addEventListener('click', () => handleTrade('bighard'));
gapple.addEventListener('click', () => handleTrade('gapple'));
fony.addEventListener('click', () => handleTrade('fony'));

function calculateNewPrice(currentPrice, normalRange, companyName) {
    const roll = Math.random();
    let change = 0;

    if (roll > 0.995) {
        change = Math.round((Math.random() * 40) + 20); 
        console.log(`${companyName} is skyrocketing!`);
    } else if (roll < 0.005) {
        change = -Math.round((Math.random() * 40) + 20);
        console.log(`${companyName} is crashing!`);
    } else {
        change = Math.round((Math.random() - 0.5) * normalRange);
    }

    return Math.max(1, currentPrice + change);
}

setTimeout(() => {
    setInterval(() => {
        ykprice = calculateNewPrice(ykprice, 15, "Yeskia");
        bhprice = calculateNewPrice(bhprice, 20, "Bighard");
        gaprice = calculateNewPrice(gaprice, 18, "Gapple");
        fnprice = calculateNewPrice(fnprice, 22, "Fony");

        marketChart.data.labels.push('');
        marketChart.data.datasets[0].data.push(ykprice);
        marketChart.data.datasets[1].data.push(bhprice);
        marketChart.data.datasets[2].data.push(gaprice);
        marketChart.data.datasets[3].data.push(fnprice);

        if (marketChart.data.labels.length > 10) {
            marketChart.data.labels.shift();
            marketChart.data.datasets[0].data.shift();
            marketChart.data.datasets[1].data.shift();
            marketChart.data.datasets[2].data.shift();
            marketChart.data.datasets[3].data.shift();
        }

        marketChart.update('none');
        reloadUI();
    }, 250);
    
    text.textContent = "Good Luck :)";
    elem.style.marginTop = "146.5px"; 
}, 3000);
