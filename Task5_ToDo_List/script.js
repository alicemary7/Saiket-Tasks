const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    createTaskElement(text, false);
    taskInput.value = '';
}

function createTaskElement(text, isCompleted) {
    const li = document.createElement('li');
    li.className = `task-item ${isCompleted ? 'completed' : ''}`;

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.innerText = text;
    textSpan.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.addEventListener('click', () => editTask(li, textSpan));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.addEventListener('click', () => li.remove());

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(textSpan);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);
}

function editTask(li, textSpan) {
    const currentText = textSpan.innerText;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'edit-input';

    li.insertBefore(input, textSpan);
    li.removeChild(textSpan);
    input.focus();

    input.addEventListener('blur', () => finishEdit(li, input, textSpan));
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') finishEdit(li, input, textSpan);
    });
}

function finishEdit(li, input, textSpan) {
    const newText = input.value.trim();
    if (newText !== '') {
        textSpan.innerText = newText;
    }
    li.insertBefore(textSpan, input);
    li.removeChild(input);
}
