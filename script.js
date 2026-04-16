const list = document.getElementById("list");
const searchInput = document.getElementById("search");

let allData = []; 


async function fetchData() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    allData = data;
    renderData(data);
  } catch (err) {
    console.error("Error fetching data:", err);
  }
}


function renderData(data) {
  list.innerHTML = "";

  data.map(user => {
    const li = document.createElement("li");
    li.textContent = user.name;
    list.appendChild(li);
  });
}

searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = allData.filter(user =>
    user.name.toLowerCase().includes(value)
  );

  renderData(filtered);
});


fetchData();