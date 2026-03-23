
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text !== "") {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        
        const btnGroup = document.createElement('div');
        
        const editBtn = document.createElement('button');
        editBtn.textContent = "✏️";
        editBtn.style.background = "none"; editBtn.style.border = "none";
        editBtn.onclick = () => {
            const newVal = prompt("Редагувати:", span.textContent);
            if (newVal) span.textContent = newVal;
        };

        const delBtn = document.createElement('button');
        delBtn.textContent = "❌";
        delBtn.style.background = "none"; delBtn.style.border = "none";
        delBtn.onclick = () => li.remove();

        btnGroup.append(editBtn, delBtn);
        li.append(span, btnGroup);
        taskList.appendChild(li);
        taskInput.value = "";
    }
});

const passResult = document.getElementById('passwordResult');
const passLength = document.getElementById('passLength');
const lengthVal = document.getElementById('lengthVal');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

function generate() {
    let dictionary = "";
    if (document.getElementById("lowercaseCb").checked) dictionary += "abcdefghijklmnopqrstuvwxyz";
    if (document.getElementById("uppercaseCb").checked) dictionary += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (document.getElementById("digitsCb").checked) dictionary += "0123456789";
    if (document.getElementById("specialsCb").checked) dictionary += "!@#$%^&*()_+-=";

    const length = passLength.value;
    if (dictionary.length === 0) return;

    let password = "";
    for (let i = 0; i < length; i++) {
        const pos = Math.floor(Math.random() * dictionary.length);
        password += dictionary[pos];
    }
    passResult.value = password;
}


passLength.addEventListener("input", (e) => {
    lengthVal.textContent = e.target.value;
    generate();
});


[generateBtn, ...document.querySelectorAll('.option input')].forEach(el => {
    el.addEventListener('click', generate);
});


copyBtn.addEventListener('click', () => {
    if (!passResult.value) return;
    navigator.clipboard.writeText(passResult.value);
    alert("Пароль скопійовано!");
});


generate();