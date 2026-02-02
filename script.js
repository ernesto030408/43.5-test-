/// <reference types="gsap" />

// Registrar ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const cards = document.querySelectorAll('.card');
const items = document.querySelectorAll('.nav-bar li');
const selector = document.querySelector('.selector');
const navBar = document.querySelector('.nav-bar');
const mainSection = document.querySelector('.main');
const  opcions = document.querySelectorAll('.categories');

// ==================== CARDS CLICK EVENT ====================
cards.forEach((card) => {
  card.addEventListener('click', () => {
    window.location.href = 'product.html';
  });
});

// ==================== NAVBAR SVG CON GSAP - ULTRA OPTIMIZADO ====================


const updateSelector = (item) => {
  const itemRect = item.getBoundingClientRect();
  const navRect = navBar.getBoundingClientRect();
  const ulRect = navBar.querySelector('ul').getBoundingClientRect();

  // Calcular X normal
  const x = itemRect.left - navRect.left + itemRect.width / 2 - selector.offsetWidth / 2;

  // Calcular Y considerando el padding del ul
  const yOffset = ulRect.top - navRect.top;

  gsap.to(selector, {
    x,
    y: yOffset, // ← Agregar ajuste vertical
    duration: 0.6,
    ease: "back.out(1.7)"
  });
};

/**
 * Anima el icono activo con efecto bounce
 */
const animateIcon = (item) => {
  // Resetear escala y posición de iconos inactivos
  gsap.to('.nav-bar li:not(.active) img', {
    scale: 1,
    y: 0,
    duration: 0.3
  });

  // Hacer bounce en el icono activo y elevar 30px
  gsap.to(item.querySelector('img'), {
    scale: 1.2,
    y: -33,
    duration: 0.5,
    ease: "back.out(2)"
  });
};

/**
 * Click handler
 */
items.forEach((item) => {
  item.addEventListener('click', function () {
    items.forEach(i => i.classList.remove('active'));
    this.classList.add('active');
    animateIcon(this);
    updateSelector(this);
  });
});

/**
 * Inicialización
 */
window.addEventListener('load', () => {
  const active = document.querySelector('.nav-bar li.active');
  if (active) {
    animateIcon(active);
    updateSelector(active);
  }
});

/**
 * Resize handler
 */
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    const active = document.querySelector('.nav-bar li.active');
    if (active) updateSelector(active);
  }, 100);
});

/**
 * Orientation change handler
 */
window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    const active = document.querySelector('.nav-bar li.active');
    if (active) updateSelector(active);
  }, 200);
});
gsap.set('.categories',{
  opacity:0,
  y:10,
  
})
gsap.set('.main .card',{
  opacity:0,
  y:20,   })

//============ SLLIDER con GSAP ============//
tl = gsap.timeline({
  duration: 1,
})

tl.from('header h1', {
  opacity: 0,
  y: -50,
 
})
  .from('header span', {
    opacity: 0,
    y: -50,
   
  },"<")
  .from(".search-section .conteiner", {
    opacity: 0,
    y: 20,
    
  })
  .from('.search-section .filter-icon ', {
    opacity: 0,
    scale: 0.7,
    rotation: -180,
  },"<")
  .from(navBar,{
    y:50,
    opacity:0,
  })
  .to(' .categories-section div', {
    opacity: 1,
    y: 0,
    stagger: 0.2,
  })
  .to('.main .card', {
    opacity: 1,
    y: 0,
    
  },"<")
//=========================================//
  







