document.addEventListener("DOMContentLoaded", () => {
  const cardsContainer = document.querySelector(".maincard");
  let cards = Array.from(document.querySelectorAll(".card"));
  const searchInput = document.querySelector(".search-box");
  const sortSelect = document.querySelector(".sortselect");
  const menuItems = document.querySelectorAll(".menu-item");

  cards.forEach((card, index) => {
    card.setAttribute("data-index", index);
  });

  const getFirstName = (card) => card.querySelector(".name").innerText.split(" ")[0];
  const getLastName = (card) => card.querySelector(".name").innerText.split(" ")[1];

  function renderCards(cardsArray) {
    cardsArray.forEach(card => card.classList.remove("visible"));
    
    cardsContainer.innerHTML = "";
    cardsArray.forEach(card => {
      cardsContainer.appendChild(card);
      if(card.style.display !== 'none') {
        setTimeout(() => card.classList.add("visible"), 50);
      }
    });
  }

  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, index * 150);
  });

  sortSelect.addEventListener("change", (e) => {
    const value = e.target.value;
    
    let sortedCards = [...cards];

    if (value === "По имени") {
      sortedCards.sort((a, b) => getFirstName(a).localeCompare(getFirstName(b)));
    } else if (value === "По фамилии") {
      sortedCards.sort((a, b) => getLastName(a).localeCompare(getLastName(b)));
    } else {
      sortedCards.sort((a, b) => a.getAttribute("data-index") - b.getAttribute("data-index"));
    }

    renderCards(sortedCards);
    
  });

  searchInput.addEventListener("input", (e) => {
    const searchText = e.target.value.toLowerCase();
    const currentCards = document.querySelectorAll(".card");

    currentCards.forEach((card) => {
      const name = card.querySelector(".name").innerText.toLowerCase();
      
      if (name.includes(searchText)) {
        card.style.display = "block";
        setTimeout(() => {
            card.classList.remove("hidden");
            card.classList.add("visible");
        }, 50);
      } else {
        card.classList.remove("visible");
        card.classList.add("hidden");
        setTimeout(() => {
           if(card.classList.contains("hidden")) {
               card.style.display = "none";
           }
        }, 400); 
      }
    });
  });

  menuItems.forEach((item) => {
    item.addEventListener("click", function() {
      menuItems.forEach((el) => el.classList.remove("active"));
      this.classList.add("active");
    });
  });
});