function addItem() {
  const input = document.getElementById("itemInput");
  const inputValue = input.value.trim();
  const ul = document.getElementById("itemList");

  if (inputValue === "") {
    alert("Please enter some text");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = inputValue;

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";

  // Add delete functionality
  deleteBtn.onclick = function () {
    ul.removeChild(li);
  };

  li.appendChild(deleteBtn);
  ul.appendChild(li);

  // Clear input
  input.value = "";
}