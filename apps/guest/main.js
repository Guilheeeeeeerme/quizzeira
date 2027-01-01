import fixture from './fixture.json' with { type: 'json' }

document.getElementById('notice').textContent = fixture.notice

const app = document.getElementById('app')

function renderCatalog() {
  app.innerHTML = `<h2>Catálogo ilustrativo</h2><ul>${fixture.topics
    .map(topic => `<li>${topic.name}</li>`)
    .join('')}</ul>`
}

function renderQuestions() {
  app.innerHTML =
    `<h2>Questões só leitura</h2>` +
    fixture.questions
      .map(question => {
        const topic = fixture.topics.find(item => item.id === question.topicId)
        return `<article>
          <p>${topic?.name ?? ''}</p>
          <h3>${question.stem}</h3>
          <ol type="A">${question.choices.map(choice => `<li>${choice}</li>`).join('')}</ol>
        </article>`
      })
      .join('')
}

document.getElementById('view-catalog').addEventListener('click', renderCatalog)
document.getElementById('view-questions').addEventListener('click', renderQuestions)
renderCatalog()
