const catalogURL = "https://flower-design.free.beeceptor.com/catalog";
const reviewsURL = "https://jsonplaceholder.typicode.com/comments";
const reviewForm = document.querySelector("#review-form");
const reviewStatus = document.querySelector("#review-status");
const sendReview = reviewForm.querySelector("button");

async function loadCatalog() {
    try {
        const response = await fetch(catalogURL);
        if (!response.ok) {
            throw new Error("Помилка завантаження каталогу");
        }

        const items = await response.json();
        if (!Array.isArray(items) || items.length === 0) {
            throw new Error("Каталог порожній або має неправильний формат");
        }

        renderCatalog(items);
    } catch (error) {
        catalogStatus.textContent = "Каталог недоступний. Показано демонстраційні дані.";
        catalogStatus.hidden = false;
    }
}

async function loadReviews() {
    sendReview.disabled = true;

    try {
        const response = await fetch(reviewsURL);
        if (!response.ok) {
            throw new Error("Помилка завантаження відгуків");
        }

        const items = await response.json();
        const examples = reviews.querySelectorAll("article");
        const count = Math.min(items.length, examples.length);
        if (count === 0) {
            throw new Error("Немає відгуків для показу");
        }

        reviews.textContent = "";
        for (let i = count - 1; i >= 0; i--) {
            const example = examples[i];
            addReview({
                name: example.querySelector("h3").textContent,
                body: example.querySelector("blockquote").textContent.trim()
            });
            reviews.firstElementChild.dataset.reviewId = items[i].id;
        }
    } catch (error) {
        reviewStatus.textContent = "Не вдалося завантажити відгуки.";
    } finally {
        sendReview.disabled = false;
    }
}

reviewForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.querySelector("#review-name").value.trim();
    const body = document.querySelector("#review-text").value.trim();
    if (name === "" || body === "") {
        reviewStatus.textContent = "Введіть ім’я та текст відгуку.";
        return;
    }

    sendReview.disabled = true;
    reviewStatus.textContent = "";

    try {
        const response = await fetch(reviewsURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ postId: 1, name: name, body: body })
        });
        if (!response.ok) {
            throw new Error("Помилка надсилання відгуку");
        }

        addReview(await response.json());
        reviewForm.reset();
        reviewStatus.textContent = "Демо-відгук додано до сторінки.";
    } catch (error) {
        reviewStatus.textContent = "Не вдалося надіслати відгук. Спробуйте ще раз.";
    } finally {
        sendReview.disabled = false;
    }
});

loadCatalog();
loadReviews();
