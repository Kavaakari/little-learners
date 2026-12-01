export const initModal = () => {
  const modal = document.querySelector('[data-policy-modal]')

  if(!modal) return

  const modalTitle = modal.querySelector('[data-policy-title]')
  const buttonClose = modal.querySelector('[data-policy-close]')
  const triggers = document.querySelectorAll('[data-policy-trigger]')

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      modalTitle.textContent = trigger.textContent.trim()
      modal.showModal()
    })
  })
  buttonClose.addEventListener('click', () => {
    modal.close()
  })
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close()
    }
  })
}