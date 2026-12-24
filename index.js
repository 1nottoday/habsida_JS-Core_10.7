const list = document.querySelector(".Search-data");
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
 fetch(`https://api.github.com/search/repositories?q=${query}&per_page=5`)
  .then(response => response.json())
    .then(data => {
      variants.innerHTML = "";

      data.items.forEach(repo => {
        const item = document.createElement("li");

        item.textContent = repo.full_name;
        item.classList.add("variant");

        item.dataset.name = repo.name;
        item.dataset.owner = repo.owner.login;
        item.dataset.stars = repo.stargazers_count;

        variants.appendChild(item);
      });
    })
    .catch(error => console.log(error));
}
  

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

variants.addEventListener("click", (e) => {
  if (e.target.classList.contains("variant")) {

    const info = document.createElement("div");
    info.classList.add("info");

    const cell = document.createElement("div");
    cell.classList.add("cell-data");

    cell.textContent = `Name: ${e.target.dataset.name}
   Owner: ${e.target.dataset.owner}
   Stars: ${e.target.dataset.stars}`;

    const button = document.createElement("button");
    button.classList.add("remove");
    button.textContent = "✕";

    info.appendChild(cell);
    info.appendChild(button);

    list.appendChild(info);

    variants.innerHTML = "";
    input.value = "";
  }
});



list.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove")) {
    const info = e.target.closest(".info");

    info.remove();
  }
});