document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("Password").value;
        if (username && password) {
            localStorage.setItem("username", username);
            localStorage.setItem("password", password);
            window.location.href = "home.html";
        } else {
            alert("Please fill all fields");
        }
    });
});

//Api الجزء الخاص بصفحة
async function getBusiness() {
    let apiResponse = await fetch('https://api.escuelajs.co/api/v1/products');
    let finalResult = await apiResponse.json();
    let cartona = "";
    finalResult.forEach(item => {
        cartona += `
      <div class="col-md-4 mb-4">
        <div class="card h-100">
          <img src="${item.images[1]}" class="card-img-top" alt="${item.title}">
          
          <div class="card-body">
            <h5 class="card-title">${item.title}</h5>
            <p class="card-text">
              ${item.description.slice(0, 90)}
            </p>
            <h6>$${item.price}</h6>
          </div>
        </div>
      </div>
    `;
    });
    document.getElementById("demo").innerHTML = cartona;
}
getBusiness();

// product Order
const form = document.querySelector("form");
const tableBody = document.getElementById("tableBody");

let editRow = null;

// ====================
// Save Data
// ====================
function saveData() {
    const products = [];

    Array.from(tableBody.rows).forEach(row => {
        products.push({
            name: row.children[0].innerText,
            price: row.children[1].innerText,
            description: row.children[2].innerText,
            quantity: row.children[3].innerText
        });
    });

    localStorage.setItem("products", JSON.stringify(products));
}

// ====================
// Create Row
// ====================
function createRow(product) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.description}</td>
        <td>${product.quantity}</td>
        <td>
            <button type="button" class="btn btn-warning btn-sm me-2 edit-btn">
                Update
            </button>

            <button type="button" class="btn btn-danger btn-sm delete-btn">
                Delete
            </button>
        </td>
    `;

    tableBody.appendChild(row);
}

// ====================
// Load Data
// ====================
function loadData() {
    const products =
        JSON.parse(localStorage.getItem("products")) || [];

    products.forEach(product => {
        createRow(product);
    });
}

loadData();

// ====================
// Edit & Delete
// ====================
tableBody.addEventListener("click", function (e) {

    // DELETE
    if (e.target.classList.contains("delete-btn")) {
        e.target.closest("tr").remove();
        saveData();
    }

    // EDIT
    if (e.target.classList.contains("edit-btn")) {

        editRow = e.target.closest("tr");

        document.getElementById("productName").value =
            editRow.children[0].innerText;

        document.getElementById("productPrice").value =
            editRow.children[1].innerText;

        document.getElementById("description").value =
            editRow.children[2].innerText;
    }
});

// ====================
// Submit Form
// ====================
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("productName").value.trim();

    const price =
        document.getElementById("productPrice").value.trim();

    const description =
        document.getElementById("description").value.trim();

    if (!name || !price || !description) {
        alert("Please fill all fields");
        return;
    }

    // UPDATE
    if (editRow) {

        editRow.children[0].innerText = name;
        editRow.children[1].innerText = price;
        editRow.children[2].innerText = description;

        saveData();

        editRow = null;
        form.reset();

        return;
    }

    // CHECK IF PRODUCT EXISTS
    const existingRow = Array.from(tableBody.rows).find(
        row => row.children[0].innerText.toLowerCase() === name.toLowerCase()
    );

    if (existingRow) {

        const qtyCell = existingRow.children[3];

        qtyCell.innerText =
            Number(qtyCell.innerText) + 1;

    } else {

        createRow({
            name,
            price,
            description,
            quantity: 1
        });
    }

    saveData();

    form.reset();
});

