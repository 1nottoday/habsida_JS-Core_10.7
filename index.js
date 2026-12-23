const list = document.getElementById("list")
const input = document.getElementById("search");
const variants = document.getElementById("variants");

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



fetch("https://api.github.com/search/repositories?q=Q&per_page=5")
  .then((response) => response.json())
  .then((data) => {
    console.log(data.items)

    list.appendChild(document.createElement("div"));
  })
  .catch((error) => console.error("Ошибка:", error));


  

const debouncedSearch = debounce((query) => {
  searchRepositories(query);
}, 300);

input.addEventListener("input", (e) => {
  const query = e.target.value;
  if (query === "") {
    variants.innerHTML = "";
    return;
  }
  debouncedSearch(query);
});


list.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove")) {
    const info = e.target.closest(".info");

    info.remove();
  }
});