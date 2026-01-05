let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allGames = [];

// 🔹 ЗАГРУЗКА ИГР (GamerPower API + CORS proxy)
async function loadGames() {
  try {
    const response = await fetch(
      "https://corsproxy.io/?https://www.gamerpower.com/api/giveaways"
    );
    console.log(response);
    allGames = await response.json();
    renderGames(allGames);
    updateCartCount();
  } catch (error) {
    console.error("Ошибка загрузки API", error);
  }
}

// 🔹 ОТОБРАЖЕНИЕ КАРТОЧЕК
function renderGames(games) {
  const container = document.getElementById("games");
  if (!container) return;

  container.innerHTML = "";

  games.forEach(game => {
    container.innerHTML += `
      <div class="game">
        <img src="${game.thumbnail}">
        <h3>${game.title}</h3>
        <p><b>Платформа:</b> ${game.platforms}</p>
        <p><b>Тип:</b> ${game.type}</p>
        <a href="${game.open_giveaway_url}" target="_blank">
          <button>Получить</button>
        </a>
        <button onclick="addToCart('${game.title}')">
          В избранное
        </button>
      </div>
    `;
  });
}

// 🔹 ПОИСК
function searchGames(value) {
  renderGames(
    allGames.filter(g =>
      g.title.toLowerCase().includes(value.toLowerCase())
    )
  );
}

// 🔹 ФИЛЬТР ПО ПЛАТФОРМЕ
function filterPlatform(value) {
  if (value === "") {
    renderGames(allGames);
    return;
  }

  renderGames(
    allGames.filter(g =>
      g.platforms.toLowerCase().includes(value.toLowerCase())
    )
  );
}

// 🔹 СОРТИРОВКА ПО НАЗВАНИЮ
function sortGames(type) {
  let sorted = [...allGames];

  if (type === "asc")
    sorted.sort((a, b) => a.title.localeCompare(b.title));

  if (type === "desc")
    sorted.sort((a, b) => b.title.localeCompare(a.title));

  renderGames(sorted);
}

// 🔹 ИЗБРАННОЕ (корзина)
function addToCart(title) {
  cart.push(title);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Добавлено в избранное");
}

function showCart() {
  const div = document.getElementById("cart");
  if (!div) return;

  div.innerHTML = "";
  cart.forEach(item => {
    div.innerHTML += `<p>${item}</p>`;
  });

  div.innerHTML += `<hr><h3>Всего: ${cart.length}</h3>`;
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();
  showCart();
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (count) count.innerText = cart.length;
}

// 🔹 ТЁМНАЯ / СВЕТЛАЯ ТЕМА
function toggleTheme() {
  document.body.classList.toggle("light");
}

// 🔹 ЗАПУСК ПОСЛЕ ЗАГРУЗКИ HTML
document.addEventListener("DOMContentLoaded", loadGames);