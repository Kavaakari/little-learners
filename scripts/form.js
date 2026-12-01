export const initForm = () => {
  const form = document.querySelector('.contact__form')

  if(!form) return

  const submitButton = form.querySelector('.contact__button')

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(form))

    console.log(data)
    form.reset()
  
    const initialText = submitButton.textContent

    submitButton.disabled = true
    submitButton.textContent = 'Message Sent!'

    setTimeout(() => {
      submitButton.textContent = initialText
      submitButton.disabled = false
    }, 5000)
  })
}