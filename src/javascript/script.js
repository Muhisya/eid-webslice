// navbar
const humburger = document.getElementById('hamburger');
const buttonX = document.getElementById('button-x');
const navMenu = document.getElementById('nav-menu');

humburger.addEventListener('click', function() {
  navMenu.classList.remove('-translate-y-full');
});

buttonX.addEventListener('click', function() {
  navMenu.classList.add('-translate-y-full');
});

// dark mode
const darkButton = document.getElementById('button-dark'); // ✅ fixed spelling
const html = document.querySelector('html');
const moonIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
       stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 
             7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
  </svg>
`;
const sunIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
       stroke-linejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M3 12h1M20 12h1M12 3v1M12 20v1
             M4.6 4.6l.7.7M18.4 18.4l.7.7
             M18.4 5.6l.7-.7M4.6 19.4l.7-.7"/>
  </svg>
`;

// default icon (moon)
darkButton.innerHTML = sunIcon;

darkButton.addEventListener('click', function () {
  html.classList.toggle('dark');

  if (html.classList.contains('dark')) {
    darkButton.innerHTML = sunIcon; // switch to sun
  } else {
    darkButton.innerHTML = moonIcon; // switch back to moon
  }
});