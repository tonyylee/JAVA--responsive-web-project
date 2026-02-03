import { carsArray } from './carsdata.js';

const navBtn = document.getElementById("nav-btn");
const mobileNav = document.getElementById("mobile-nav");

navBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
});

document.querySelector(".js-year").textContent = new Date().getFullYear();

function renderFeed(engineType) {
  const feed = document.getElementById(`${engineType}-breakdown`);
  if (!feed) {
    console.error(`No container found with id ${engineType.toLowerCase()}-breakdown`);
    return;
  }

  const cars = carsArray.filter(item => item.engineType === engineType);

  feed.innerHTML = cars
    .map(item => `
      <h3>Model Breakdown & Specifications</h3>
      <article class="car-card">
        <p><strong>Engine:</strong> ${item.car.engine}</p>
        <p><strong>Horsepower:</strong> ${item.car.horsepower}</p>
        <p><strong>Torque:</strong> ${item.car.torque}</p>
        <p><strong>Transmission:</strong> ${item.car.transmission}</p>
        <p><strong>Drivetrain:</strong> ${item.car.drivetrain}</p>
        <p><strong>0-60 mph:</strong> ${item.car.zeroToSixty}</p>
        <p><strong>Top Speed:</strong> ${item.car.topSpeed}</p>
        <p><strong>Nürburgring Record:</strong> ${item.car.nurburgringRecord}</p>
      </article>
      <div class="divider"></div>
    `)
    .join('');
}

["v4", "v6", "v8", "v10", "v12"].forEach(renderFeed);
