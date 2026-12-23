const list = document.getElementById("list")
const input = document.getElementById("search");


function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function searchRepositories(query) {
  console.log("Ищем:", query);
}

function handleSearch(event) {
    console.log('Запрос:', event.target.value);
}

fetch("https://api.github.com/search/repositories?q=Q&per_page=5")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.items)

    list.appendChild(document.createElement("div"));
  })
  .catch((error) => console.error("Ошибка:", error));


const searchInput = document.getElementById("search");

   searchInput.addEventListener("input", (e) => {
      const query = e.target.value;
      console.log("Поиск:", query);
     });

const removeID = removeInfo.addEventListener("remove", (e) => {
      const query = e.target.value;
      console.log("Удалить:", query);
    });


const debouncedSearch = debounce((e) => {
   searchRepositories(e.target.value);
   }, 300);

   searchInput.addEventListener("input", debouncedSearch);