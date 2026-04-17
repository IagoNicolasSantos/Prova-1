const form = document.getElementById('task-form');
const input = document.getElementById('new-task-input');

const taskList = document.getElementById('task-list');

const countSpan = document.getElementById('task-count');
const completedSpan = document.getElementById('completed-count');

const modal = document.getElementById('edit-modal');
const editInput = document.getElementById('edit-task-input');
const btnSaveEdit = document.getElementById('btn-save-edit');
const btnCancelEdit = document.getElementById('btn-cancel-edit');

let currentEditSpan = null;
function updateStats() {
    const totalTasks = taskList.children.length;
    const completedTasks = taskList.querySelectorAll('.completed').length;
    
    countSpan.textContent = totalTasks;
    completedSpan.textContent = completedTasks;
}

form.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    if (input.value.trim() === '') return;
    addTask();
});

function addTask() {
    const taskText = input.value;
    
    // Criação dos blocos visuais da Tarefa
    const li = document.createElement('li');
    
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    
    const actionDiv = document.createElement('div');
    actionDiv.className = 'actions';
    
    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.className = 'btn-edit';
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.className = 'btn-delete';
    
    // Montando a família DOM da linha
    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(delBtn);
    li.appendChild(textSpan);
    li.appendChild(actionDiv);

    taskList.appendChild(li);
    
    // Evento para completar
    li.addEventListener('click', function() {
        li.classList.toggle('completed');
        updateStats();

    });

    editBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation(); 
        currentEditSpan = textSpan; // Salva a tarefa que vai ser editada
        editInput.value = textSpan.textContent; // Coloca o texto atual no input do modal
        modal.classList.remove('hidden'); // Faz o modal aparecer na tela
        editInput.focus();
    });

    delBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation();
        li.remove();
        updateStats();
    });

  
    
    // Limpa barra de preenchimento
    input.value = '';
    input.focus();

     updateStats(); 

     // Botão Cancelar
btnCancelEdit.addEventListener('click', function() {
    modal.classList.add('hidden'); // Esconde o modal
    currentEditSpan = null; // Limpa a memória
});

// Botão OK
btnSaveEdit.addEventListener('click', function() {
    const newVal = editInput.value;
    
    if (newVal !== null && newVal.trim() !== '') {
        currentEditSpan.textContent = newVal; // Atualiza o texto na lista
    }
    
    modal.classList.add('hidden'); // Esconde o modal
    currentEditSpan = null; // Limpa a memória
});
}
