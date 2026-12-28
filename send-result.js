const data = JSON.parse(window.localStorage.getItem("surveyResult"))
const table = document.getElementById("surveyList")


data.forEach((value) => {
  const tr = document.createElement('tr')
  const name = document.createElement('td')
  const age = document.createElement('td')
  const gender = document.createElement('td')
  const smoker = document.createElement('td')
  const smokeTypeGarpit = document.createElement('td')
  const smokeTypeLuck = document.createElement('td')
  const smokeTypeMarlbol = document.createElement('td')
  const smokeTypeesse = document.createElement('td')

  tr.classList.add('body')

  name.textContent = value.name
  age.textContent = value.age
  gender.textContent = value.gender
  smoker.textContent = value.smoker

    value.smoketype.forEach((val) => {
      if (val == "garpit") {
        smokeTypeGarpit.textContent = "✓"
      } else {
        smokeTypeGarpit.textContent = "X"
      }
      if (val == "esse") {
        smokeTypeesse.textContent = "✓"
      } else {
        smokeTypeesse.textContent = "X"
      }
      if (val == "marbol") {
        smokeTypeMarlbol.textContent = "✓"
      } else {
        smokeTypeMarlbol.textContent = "X"
      }
      if (val == "luck-strike") {
        smokeTypeLuck.textContent = "✓"
      } else {
        smokeTypeLuck.textContent = "X"
      }
    })

  tr.append(
    name,age,gender,smoker,smokeTypeGarpit,smokeTypeLuck,smokeTypeMarlbol,smokeTypeesse
  )
  table.append(tr)
})