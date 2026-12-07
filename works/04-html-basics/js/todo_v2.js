// то же что todo.js, только на кнопке удаления svg-иконка корзины
var TRASH_ICON =
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" ' +
    'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';

window.onload = function () {
    var input = document.querySelector('#newtask input');

    function addTask() {
        if (input.value.trim().length == 0) {
            alert("Введите описание задачи");
            return;
        }
        document.querySelector('#tasks').innerHTML += `
            <div class="task">
                <span class="taskname">${input.value}</span>
                <button class="delete" aria-label="Удалить задачу" title="Удалить">${TRASH_ICON}</button>
            </div>
        `;
        input.value = '';

        var current_tasks = document.querySelectorAll(".delete");
        for (var i = 0; i < current_tasks.length; i++) {
            current_tasks[i].onclick = function () {
                this.parentNode.remove();
            };
        }
    }

    document.querySelector('#push').onclick = addTask;
    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') addTask();
    });
};
