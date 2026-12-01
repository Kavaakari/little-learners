export function initBurger() {
  const burgerButton = document.querySelector('.burger')
  if(!burgerButton) return

  const menuLinks = document.querySelectorAll('.header__link')
  const mediaQuery = window.matchMedia('(min-width: 64em)')

  const openMenu = () => {
    burgerButton.setAttribute('aria-expanded', 'true')
  }

  const closeMenu = () => {
    burgerButton.setAttribute('aria-expanded', 'false')
  }

  const isMenuOpen = () => burgerButton.getAttribute('aria-expanded') === 'true'

  burgerButton.addEventListener('click', () => {
    if (isMenuOpen()) {
      closeMenu()
    } else {
      openMenu()
    }
  })

  menuLinks.forEach((link) => {
    link.addEventListener('click', closeMenu)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu()
      burgerButton.focus()
    }
  })

  document.addEventListener('click', (event) => {
    if (isMenuOpen() && !event.target.closest('.header__body')) {
      closeMenu()
    }
  })

  mediaQuery.addEventListener('change', (event) => {
    if (event.matches) {
      closeMenu()
    }
  })
}  