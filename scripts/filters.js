export function initFilters() {
  const roomsList = document.querySelector('.rooms__filters')
  const roomsCards = document.querySelectorAll('.rooms__body')
  const roomsContainer = document.querySelector('.rooms__cards')

  if (!roomsList || roomsCards.length === 0 || !roomsContainer) return

  roomsList.addEventListener('click', (event) => {
    const button = event.target.closest('.rooms__button')

    if (!button) return

    if (button.classList.contains('rooms__button--active')) return

    const activeButton = roomsList.querySelector('.rooms__button--active')
  
    if (activeButton) {
      activeButton.classList.remove('rooms__button--active')
      activeButton.setAttribute('aria-pressed', 'false')
    }
  
    button.classList.add('rooms__button--active')
    button.setAttribute('aria-pressed', 'true')
  
    const filter = button.dataset.filter
  
    roomsCards.forEach((card) => {
      const isVisible = filter === 'all' || card.dataset.category === filter
      card.hidden = !isVisible
    })

    roomsContainer.classList.remove('rooms__cards--animate')
    void roomsContainer.offsetWidth
    roomsContainer.classList.add('rooms__cards--animate')
  })

}