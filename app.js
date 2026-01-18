// მობილური მენიუს გახსნა/დახურვა
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    
    // აიქონის შეცვლა მენიუს მდგომარეობის მიხედვით
    if (navLinks.classList.contains('active')) {
        menuToggle.textContent = '✕';
    } else {
        menuToggle.textContent = '☰';
    }
});

// მენიუს დახურვა ნავიგაციის ლინკზე დაკლიკებისას
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(function(item) {
    item.addEventListener('click', function() {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});

// Smooth გადასვლა სექციებზე ნავიგაციის ლინკებიდან
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// შეკვეთის ღილაკზე დაკლიკების დამუშავება
const orderButtons = document.querySelectorAll('.drink-card .btn');
orderButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        const drinkName = this.parentElement.querySelector('h3').textContent;
        alert('Thank you! Your order for "' + drinkName + '" has been received.');
    });
});

// დღის შეთავაზების ღილაკი
const claimButton = document.querySelector('.daily-deal .btn');
if (claimButton) {
    claimButton.addEventListener('click', function() {
        alert('Offer claimed! Show this message at the counter to redeem your discount.');
    });
}

// ნავიგაციის ფონის შეცვლა გვერდის ჩამოსქროლისას
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(61, 41, 20, 0.95)';
    } else {
        navbar.style.backgroundColor = 'var(--brown-dark)';
    }
});

// Fetch API (local data simulation)
const drinksAPI = [
    {
        name: "Classic Espresso",
        price: "$3.50"
    },
    {
        name: "Creamy Cappuccino",
        price: "$4.50"
    },
    {
        name: "Iced Caramel Latte",
        price: "$5.00"
    }
];

// მონაცემების მიღების სიმულაცია
function fetchDrinks() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve(drinksAPI);
        }, 500);
    });
}

// მონაცემების მიღება fetch-ის მსგავსი ლოგიკით
fetchDrinks().then(function(data) {
    console.log("Fetched drinks:", data);
});
