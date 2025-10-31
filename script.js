const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskName = document.getElementById('taskName');
const taskNote = document.getElementById('taskNote');
const taskTime = document.getElementById('taskTime');

addBtn.addEventListener('click', addTask);

function addTask() {
  const name = taskName.value.trim();
  const note = taskNote.value.trim();
  const time = taskTime.value;

  if (!name) {
    alert("Please enter a main task!");
    return;
  }

  const li = document.createElement('li');
  li.className = 'task';

  li.innerHTML = `
    <div class="task-content">
      <span class="task-name">${name}</span>
      ${note ? `<span class="task-note">📝 ${note}</span>` : ""}
      ${time ? `<span class="task-time">⏰ ${new Date(time).toLocaleString()}</span>` : ""}
    </div>
    <div class="actions">
      <button class="done">✅</button>
      <button class="edit">✏️</button>
      <button class="delete">🗑️</button>
    </div>
  `;

  taskList.appendChild(li);
  taskName.value = '';
  taskNote.value = '';
  taskTime.value = '';

  li.querySelector('.done').addEventListener('click', () => li.classList.toggle('completed'));
  li.querySelector('.delete').addEventListener('click', () => li.remove());
  li.querySelector('.edit').addEventListener('click', () => editTask(li));
}

function editTask(li) {
  const nameSpan = li.querySelector('.task-name');
  const noteSpan = li.querySelector('.task-note');
  
  const newName = prompt("Edit main task:", nameSpan.textContent);
  const newNote = prompt("Edit note:", noteSpan ? noteSpan.textContent.replace("📝 ", "") : "");
  
  if (newName !== null && newName.trim() !== "") {
    nameSpan.textContent = newName.trim();
  }
  if (noteSpan && newNote !== null) {
    noteSpan.textContent = "📝 " + newNote.trim();
  }
}
