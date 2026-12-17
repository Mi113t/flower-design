const catalog = document.querySelector(".catalog");
const reviews = document.querySelector("#review-list");
const catalogStatus = document.querySelector("#catalog-status");

const catalogData = [
    { description: "Ніжна свіжість:<br>троянди та лілії", price: "445 грн", image: "img/bouquet_cart1.png" },
    { description: "Сорбет:<br>хризантеми та троянди", price: "450 грн", image: "img/bouquet_cart2.png" },
    { description: "Yellow Song:<br>соняшники та солідаго", price: "455 грн", image: "img/bouquet_cart3.png" },
    { description: "Персиковий нектар:<br>лілії та троянди", price: "455 грн", image: "img/bouquet_cart4.png" },
    { description: "Аврора:<br>лілії та троянди", price: "460 грн", image: "img/bouquet_cart5.png" },
    { description: "Класика кохання:<br>червоні троянди", price: "465 грн", image: "img/bouquet_cart6.png" }
];

function renderCatalog(items) {
    catalog.querySelectorAll("article").forEach(function (card) {
        card.remove();
    });

    items.forEach(function (item) {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const title = document.createElement("h3");
        const price = document.createElement("p");

        const parts = item.description.split("<br>");
        title.textContent = parts[0];
        if (parts[1]) {
            title.append(document.createElement("br"), parts[1]);
        }

        image.src = item.image;
        image.alt = "Букет «" + parts[0].replace(":", "") + "»";
        price.textContent = item.price;
        card.append(image, title, price);
        catalog.append(card);
    });
}

function addReview(review) {
    const card = document.createElement("article");
    const name = document.createElement("h3");
    const body = document.createElement("blockquote");

    name.textContent = review.name;
    body.textContent = review.body;
    card.append(name, body);
    reviews.prepend(card);
}

renderCatalog(catalogData);
