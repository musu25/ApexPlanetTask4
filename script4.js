// ------------------ TO-DO LIST WITH LOCAL STORAGE ------------------
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

if (addTaskBtn) {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function renderTasks() {
    taskList.innerHTML = "";
    savedTasks.forEach((task, index) => {
      const li = document.createElement("li");
      li.textContent = task;

      const delBtn = document.createElement("button");
      delBtn.textContent = "❌";
      delBtn.style.marginLeft = "10px";

      delBtn.onclick = () => {
        savedTasks.splice(index, 1);
        localStorage.setItem("tasks", JSON.stringify(savedTasks));
        renderTasks();
      };

      li.appendChild(delBtn);
      taskList.appendChild(li);
    });
  }

  addTaskBtn.onclick = () => {
    const task = taskInput.value.trim();
    if (task !== "") {
      savedTasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(savedTasks));
      renderTasks();
      taskInput.value = "";
    }
  };

  renderTasks();
}

// ------------------ PRODUCT LISTING ------------------
const products = [
  { name: "Smartphone", category: "electronics", price: 300, rating: 4.5 },
  { name: "Laptop", category: "electronics", price: 800, rating: 4.7 },
  { name: "Headphones", category: "electronics", price: 50, rating: 4.2 },
  { name: "T-Shirt", category: "fashion", price: 20, rating: 4.0 },
  { name: "Sneakers", category: "fashion", price: 60, rating: 4.3 }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

if (productList) {
  function renderProducts(items) {
    productList.innerHTML = "";
    items.forEach(p => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `<h3>${p.name}</h3>
                       <p>Category: ${p.category}</p>
                       <p>Price: $${p.price}</p>
                       <p>⭐ ${p.rating}</p>`;
      productList.appendChild(div);
    });
  }

  function filterAndSort() {
    let filtered = products;

    if (categoryFilter.value !== "all") {
      filtered = filtered.filter(p => p.category === categoryFilter.value);
    }

    if (sortOption.value === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption.value === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption.value === "rating") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered);
  }

  categoryFilter.onchange = filterAndSort;
  sortOption.onchange = filterAndSort;

  renderProducts(products);
}