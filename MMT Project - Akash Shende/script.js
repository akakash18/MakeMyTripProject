let stayInBanCards = document.getElementById("ccontainer");

let bangloreCardsData = [
  {
    image:
      "https://r1imghtlak.mmtcdn.com/1d3ec6e2876f11e4932636cfdd80c293.jfif?downsize=583:388https://r1imghtlak.mmtcdn.com/1d3ec6e2876f11e4932636cfdd80c293.jfif?downsize=583:388",
    name: "The Chancery Pavelion",
    location: "Ashok Nagar",
    price: 4750,
  },
  {
    image:
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202312191545321561-3833f0b2-647d-4ee8-8ca0-95bde9a1b293.jpg?downsize=583:388",
    name: "The Hub",
    location: "Hosur road",
    price: 287,
  },
  {
    image:
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201711031722411846-a21d2dbc9fd411ea80e90242ac110002.jpg?downsize=583:388",
    name: "The Essotto",
    location: "Gandhi Nagar",
    price: 750,
  },
  {
    image:
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201001121543477955-233a5cc8d73711eaa0b10242ac110007.jpg?downsize=583:388",
    name: "Holiday inn",
    location: "Bajaj Nagar",
    price: 450,
  },
];

bangloreCardsData.forEach(function (el) {
  let div = document.createElement("div");
  div.setAttribute("class", "card");

  let image = document.createElement("img");
  image.src = el.image;
  image.setAttribute("class", "stayImage");

  let name = document.createElement("h3");
  name.innerText = el.name;
  name.setAttribute("class", "hname");

  let location = document.createElement("p");
  location.innerText = el.location;
  location.setAttribute("class", "stayLocation");

  let price = document.createElement("p");
  price.innerHTML = ` <b>₹ ${el.price} </b> <span class="pernight"> per night </span>`;

  div.append(image, name, location, price);

  stayInBanCards.append(div);
});

const navbar = document.getElementById("sticky-nav");
const trigger = document.getElementById("trigger");

window.addEventListener("scroll", () => {
  const triggerTop = trigger.getBoundingClientRect().top;
  if (triggerTop <= 0) {
    navbar.classList.add("active");
  } else {
    navbar.classList.remove("active");
  }
});
