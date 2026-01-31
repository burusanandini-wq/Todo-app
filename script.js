function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return; // Do nothing if input is empty

    const li = document.createElement("li");

    // Task text span
    const span = document.createElement("span");
    span.textContent = taskText;

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✔";
    completeBtn.onclick = () => {
        span.classList.toggle("completed");
    };

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    removeBtn.className = "remove-btn";
    removeBtn.onclick = () => li.remove();

    // Append elements to li
    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(removeBtn);

    // Append li to task list
    document.getElementById("taskList").appendChild(li);

    // Clear input after adding
    input.value = "";
}

















    








