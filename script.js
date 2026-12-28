const survey = document.getElementById("survey")

survey.addEventListener('submit', function(event) {
  event.preventDefault()
  const formData = new FormData(event.target)
  const dataSmokeType = formData.getAll("smoketype")
  const data = Object.fromEntries(formData.entries())
  const storage = JSON.parse(window.localStorage.getItem("surveyResult")) || []

  storage.push({...data,smoketype : dataSmokeType})

  window.localStorage.setItem("surveyResult",JSON.stringify(storage))
  window.location.reload()
})