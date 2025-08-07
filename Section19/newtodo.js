    
        const todoForm = document.getElementById('todoForm');
        const todoInput = document.getElementById('todoInput');
        const todoList = document.getElementById('todoList');
        let todos = [];

        todoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addTodo();
        });

        function addTodo() {
            const todoText = todoInput.value.trim();
            if (todoText) {
                todos.push(todoText);
                displayTodos();
                todoInput.value = '';
            }
        }

        function deleteTodo(index) {
            todos.splice(index, 1);
            displayTodos();
        }

        function displayTodos() {
            todoList.innerHTML = '';
            todos.forEach((todo, index) => {
                const todoItem = document.createElement('div');
                todoItem.className = 'todo-item';
                todoItem.innerHTML = `
                    <span>${todo}</span>
                    <span class="delete-btn" onclick="deleteTodo(${index})">×</span>
                `;
                todoList.appendChild(todoItem);
            });
        }

        function refreshList() {
            displayTodos();
        }
    