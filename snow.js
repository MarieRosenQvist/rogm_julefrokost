const snowContainer = document.createElement('div');
snowContainer.classList.add('snowflake-container');
document.body.appendChild(snowContainer);

for (let i = 0; i < 50; i++) {
  const snow = document.createElement('div');
  snow.classList.add('snowflake');
  snow.style.left = Math.random() * 100 + 'vw';
  snow.style.animationDuration = 5 + Math.random() * 5 + 's';
  snow.style.opacity = Math.random();
  snow.style.fontSize = 10 + Math.random() * 20 + 'px';
  snow.textContent = '❄';
  snowContainer.appendChild(snow);
}
