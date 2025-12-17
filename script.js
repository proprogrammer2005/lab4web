document.addEventListener("DOMContentLoaded", () => {
  const cardsContainer = document.querySelector(".maincard");
  let cards = Array.from(document.querySelectorAll(".card"));
  const searchInput = document.querySelector(".search-box");
  const sortSelect = document.querySelector(".sortselect");
  const menuItems = document.querySelectorAll(".menu-item");
  const pageTitle = document.querySelector(".header h1");

  let currentTab = 'all'; 

  cards.forEach((card, index) => {
    card.setAttribute("data-index", index);
    
    const btnFav = card.querySelector(".btn-fav");
    const btnDel = card.querySelector(".btn-del");

    btnFav.addEventListener("click", (e) => {
      e.stopPropagation();
      card.classList.toggle("favorite");
      
      if (currentTab === 'favorites') {
        applyFilters(); 
      }
    });

    btnDel.addEventListener("click", (e) => {
      e.stopPropagation();
      
      if (card.classList.contains("deleted")) {
        card.classList.remove("deleted");
      } else {
        card.classList.add("deleted");
        card.classList.remove("favorite");
      }
      
      applyFilters();
    });
  });

  const getFirstName = (card) => card.querySelector(".name").innerText.split(" ")[0];
  const getLastName = (card) => card.querySelector(".name").innerText.split(" ")[1];

  function applyFilters() {
    const searchText = searchInput.value.toLowerCase();
    
    cards.forEach(card => {
       card.classList.remove("visible"); 
       card.style.display = "none";
    });

    const filteredCards = cards.filter(card => {
      const isDeleted = card.classList.contains("deleted");
      const isFav = card.classList.contains("favorite");
      const name = card.querySelector(".name").innerText.toLowerCase();
      const matchesSearch = name.includes(searchText);

      let matchesTab = false;
      if (currentTab === 'all') {
        matchesTab = !isDeleted;
      } else if (currentTab === 'favorites') {
        matchesTab = isFav && !isDeleted;
      } else if (currentTab === 'trash') {
        matchesTab = isDeleted;
      }

      return matchesTab && matchesSearch;
    });

    const sortValue = sortSelect.value;
    if (sortValue === "По имени") {
      filteredCards.sort((a, b) => getFirstName(a).localeCompare(getFirstName(b)));
    } else if (sortValue === "По фамилии") {
      filteredCards.sort((a, b) => getLastName(a).localeCompare(getLastName(b)));
    } else {
      filteredCards.sort((a, b) => a.getAttribute("data-index") - b.getAttribute("data-index"));
    }

    cardsContainer.innerHTML = "";
    if (filteredCards.length === 0) {
        cardsContainer.innerHTML = "<div style='padding:20px; color:#666;'>Список пуст</div>";
    }
    
    filteredCards.forEach((card, i) => {
      cardsContainer.appendChild(card);
      card.style.display = "block";
      setTimeout(() => {
        card.classList.add("visible");
      }, i * 100);
    });
  }

  menuItems.forEach((item, index) => {
    item.addEventListener("click", function() {
      menuItems.forEach((el) => el.classList.remove("active"));
      this.classList.add("active");

      if (index === 0) {
        currentTab = 'all';
        pageTitle.innerText = "Все контакты";
      } else if (index === 1) {
        currentTab = 'favorites';
        pageTitle.innerText = "Избранное";
      } else if (index === 2) {
        currentTab = 'trash';
        pageTitle.innerText = "Корзина";
      }

      applyFilters();
    });
  });

  searchInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  applyFilters();
});