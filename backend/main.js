// --- Login / Signup ---
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logout');
const navLinks = document.querySelectorAll('.nav-links a');
const pages = document.querySelectorAll('.app-page');

const formTitle = document.getElementById('formTitle');
const toggleForm = document.getElementById('toggleForm');
const signupLink = document.getElementById('signupLink');

let users = {};
let signupMode = false;

loginBtn.addEventListener('click', () => {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    if(!username || !password){ alert('Enter username and password'); return; }

    if(signupMode){
        if(users[username]) { alert('Username exists'); return; }
        users[username] = password;
        localStorage.setItem('users', JSON.stringify(users));
        alert('Account created! You can login now.');
        toggleLoginSignup(false);
    } else {
        const storedUsers = JSON.parse(localStorage.getItem('users')) || {};
        if(storedUsers[username] !== password){ alert('Invalid login'); return; }
        loginPage.classList.remove('active');
        mainApp.classList.add('active');
    }
});

signupLink.addEventListener('click', () => toggleLoginSignup(!signupMode));

function toggleLoginSignup(mode){
    signupMode = mode;
    formTitle.innerText = mode ? 'Create Account' : 'Login';
    loginBtn.innerText = mode ? 'Sign Up' : 'Login';
    toggleForm.innerHTML = mode ? 'Already have an account? <span id="signupLink">Login</span>' : 'Don\'t have an account? <span id="signupLink">Create one</span>';
    document.getElementById('signupLink').addEventListener('click', () => toggleLoginSignup(!signupMode));
}

// --- Navigation ---
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const page = link.dataset.page;
        pages.forEach(p => p.classList.remove('active'));
        document.getElementById(page)?.classList.add('active');
    });
});

logoutBtn?.addEventListener('click', () => {
    mainApp.classList.remove('active');
    loginPage.classList.add('active');
});

// --- Dashboard Data & Creative Features ---
const energyMood = document.getElementById('energyMood');

document.getElementById('getData')?.addEventListener('click', async () => {
    const org = document.getElementById('orgInput').value.trim();
    const dashboard = document.getElementById('dashboardCards');
    if(!org){ dashboard.innerHTML = '<p style="color:red">Enter organization name</p>'; return; }
    dashboard.innerHTML = '<p>Loading...</p>';

    // Mocked backend data
    const data = {
        totalKWh: Math.floor(Math.random()*10000),
        cost: (Math.random()*5000).toFixed(2),
        weather: { city: org, temp: (Math.random()*35).toFixed(1) },
        recommendation: Math.random() > 0.5 ? 'Use Solar 🌞' : 'Use Carbon ⚡',
        machines: {
            'Machine A': Math.floor(Math.random()*500),
            'Machine B': Math.floor(Math.random()*800),
            'Machine C': Math.floor(Math.random()*300),
            'Machine D': Math.floor(Math.random()*600)
        }
    };

    renderDashboard(data);
});

// --- Render Dashboard with Creative Features ---
function renderDashboard(data){
    const dashboard = document.getElementById('dashboardCards');
    dashboard.innerHTML = '';

    // Energy Mood AI
    let mood = '😐';
    if(data.totalKWh < 3000) mood = '😃';
    else if(data.totalKWh > 7000) mood = '😡';
    energyMood.innerText = mood;

    // Total Energy & Cost Cards
    dashboard.innerHTML += `<div class="card"><h3>Total Energy</h3><p>${data.totalKWh} kWh</p></div>`;
    dashboard.innerHTML += `<div class="card"><h3>Cost</h3><p>$${data.cost}</p></div>`;
    dashboard.innerHTML += `<div class="card"><h3>Weather in ${data.weather.city}</h3><p>${data.weather.temp} °C</p></div>`;
    dashboard.innerHTML += `<div class="card"><h3>Recommendation</h3><p>${data.recommendation}</p></div>`;

    // Machines Grid + Heatmap + Scenario Simulator
    for(const [machine, kwh] of Object.entries(data.machines)){
        const co2 = (kwh*0.5).toFixed(1); // Mock CO2
        const color = `rgba(255,0,0,${Math.min(co2/200,1)})`; // Heatmap
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${machine} <span class="recommendation">${kwh>400?'⚡':'🌞'}</span></h3>
            <div class="bar-container">
                <div class="bar" style="height:${Math.min(kwh/10,100)}%"></div>
            </div>
            <p>${kwh} kWh | CO₂: ${co2} kg</p>
            <div class="heat" style="background:${color}"></div>
            <button onclick="simulate('${machine}',${kwh})">Simulate Usage</button>
        `;
        dashboard.appendChild(card);
    }
}

// --- Scenario Simulator ---
function simulate(machine,kwh){
    const reduce = Math.floor(Math.random()*kwh/2);
    alert(`Simulation for ${machine}: Reducing usage by ${reduce} kWh would save $${(reduce*0.5).toFixed(2)} and ${reduce*0.5} kg CO₂`);
}

// --- Dark Mode ---
document.getElementById('darkMode')?.addEventListener('change', () => document.body.classList.toggle('dark'));
