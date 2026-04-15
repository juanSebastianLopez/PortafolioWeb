//Funcion ScrollY 
const header = document.getElementById('header');

  window.addEventListener('scroll', sombraMenu); 

  function sombraMenu(e){
    e.preventDefault;
    valorScroll = window.scrollY;
    valorScroll > 0 ? header.classList.add('menu-show') : header.classList.remove('menu-show')
  }

  const sections = document.querySelectorAll("section")
  const navLinkA = document.querySelectorAll("header nav a")


/* const observador = new IntersectionObserver(
    (entradas) =>{
      entradas.forEach((entrada) =>{
        if(entrada.isIntersecting){
          navLinkA.forEach((link) => link.classList.remove("active"));
          const activeId = entrada.target.getAttribute('id');
          document.querySelector(`header nav a[href="#${activeId}"]`)
          .classList.add("active")
        }
      });
    },
    {
      threshold: 0.5,
    }
  )
  sections.forEach((section) => observador.observe(section));
*/