const colorSeed = document.getElementById("color-seed")
const generateBtn = document.getElementById("generate-btn")

const colorContainer = document.getElementById("color-container")

document.addEventListener('click', async e => {
 

  if (e.target.dataset.color) {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(e.target.dataset.color)
      e.target.textContent = "Copied!";
      setTimeout(() => e.target.textContent = e.target.dataset.color, 1000);
    } catch (err) {
      console.error('Failed to copy!', err)
    }
  }
})

document.addEventListener('mouseover', e => {
  if (e.target.id == "hexCode") {
    e.target.style.color = '#c0c0c0'
  }
})

document.addEventListener('mouseout', e => {
  if (e.target.id == "hexCode") {
    // Restore the best contrast color
    e.target.style.color = getContrastYIQ(e.target.dataset.color)
  }
})

generateBtn.addEventListener('click', () => {
  getColors()
})


function getColors() {
  const hex = colorSeed.value.slice(1, colorSeed.value.length)
  const mode = document.getElementById("mode-menu").value 

  const url = `https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}`

  fetch(url)
    .then(response => response.json())
    .then(colorData => {

      colorContainer.innerHTML = ''

      colorData.colors.forEach (color => {
        createColorFeed(color.hex.value)
      })

      
    })
}

function createColorFeed(hex) {
  const colorDiv = document.createElement("div")
  colorDiv.style.backgroundColor = hex
  colorDiv.classList.add('colorfeed')

  const colorHex = document.createElement("p")

  colorHex.classList.add("colorfeed-text")
  colorHex.dataset.color = `${hex}`
  colorHex.id = "hexCode"
  colorHex.textContent = `${hex}`
  colorHex.style.color = getContrastYIQ(hex)

  colorDiv.appendChild(colorHex)

  colorContainer.appendChild(colorDiv)
  colorContainer.style.boxShadow = "0 2px 10px 3px black"

}

function getContrastYIQ(hexcolor){
  hexcolor = hexcolor.replace('#', '')
  const r = parseInt(hexcolor.substr(0,2),16)
  const g = parseInt(hexcolor.substr(2,2),16)
  const b = parseInt(hexcolor.substr(4,2),16)
  const yiq = ((r*299)+(g*587)+(b*114))/1000
  return (yiq >= 128) ? '#000' : '#fff'
}