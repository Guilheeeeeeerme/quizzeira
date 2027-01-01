import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const fixture = JSON.parse(await readFile(new URL('./fixture.json', import.meta.url), 'utf8'))
const html = await readFile(new URL('./index.html', import.meta.url), 'utf8')
const js = await readFile(new URL('./main.js', import.meta.url), 'utf8')

test('fixture is a labeled demo catalog with at most five questions and no answer key', () => {
  assert.match(fixture.notice, /demo estática/i)
  assert.match(fixture.notice, /ilustrativo/i)
  assert.equal(fixture.topics.length, 3)
  for (const topic of fixture.topics) {
    assert.match(topic.name, /demo/i)
    assert.doesNotMatch(topic.name, /edital/i)
  }
  assert.ok(fixture.questions.length >= 1 && fixture.questions.length <= 5)
  for (const question of fixture.questions) {
    assert.equal(question.choices.length, 4)
    assert.equal('answer' in question, false)
    assert.equal('gabarito' in question, false)
  }
})

test('guest page is Concurseria read-only and does not call APIs or login', () => {
  const blob = `${html}\n${js}\n${JSON.stringify(fixture)}`
  assert.match(html, /Concurseria/)
  assert.match(html, /Gourmet/)
  for (const banned of [
    'fetch(',
    '/auth/login',
    'quiz-corrector',
    'ferredemo.dev',
    'quizzeira-web.pages.dev',
    'supabase',
    'Responder',
  ]) {
    assert.equal(blob.includes(banned), false, banned)
  }
})
