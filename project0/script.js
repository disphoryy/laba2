const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

function newTodo() {
  const text = prompt('Enter TODO')

  if (!text || text.trim() === '') return

  // контейнер TODO
  const todoItem = document.createElement('li')
  todoItem.className = classNames.TODO_ITEM

  // checkbox
  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.className = classNames.TODO_CHECKBOX

  // текст
  const span = document.createElement('span')
  span.className = classNames.TODO_TEXT
  span.textContent = text

  // кнопка видалення
  const deleteBtn = document.createElement('button')
  deleteBtn.className = classNames.TODO_DELETE
  deleteBtn.textContent = 'Delete'

  deleteBtn.onclick = () => {
    todoItem.remove()
    updateCounters()
  }

  checkbox.onchange = () => {
    updateCounters()
  }

  // складання TODO
  todoItem.appendChild(checkbox)
  todoItem.appendChild(span)
  todoItem.appendChild(deleteBtn)

  list.appendChild(todoItem)

  updateCounters()
}

function updateCounters() {
  const items = document.querySelectorAll('.' + classNames.TODO_ITEM)
  const unchecked = document.querySelectorAll(
    '.' + classNames.TODO_CHECKBOX + ':not(:checked)'
  )

  itemCountSpan.textContent = items.length
  uncheckedCountSpan.textContent = unchecked.length
}

