/* ===============================
HELPING HAND WEBSITE - JAVASCRIPT
=============================== */

/* 1. MOBILE MENU */
function toggleMenu() {
    let menu = document.getElementById("navMenu");

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

/* 2. ACCORDION */
let acc = document.getElementsByClassName("accordion");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
        this.classList.toggle("active");

        let panel = this.nextElementSibling;

        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
}

/* 3. GALLERY LIGHTBOX */
let modal = document.getElementById("imageModal");
let modalImg = document.getElementById("modalImage");

document.querySelectorAll(".gallery img").forEach(img => {
    img.onclick = function () {
        modal.style.display = "block";
        modalImg.src = this.src;
    };
});

function closeModal() {
    modal.style.display = "none";
}

/* 4. SEARCH FILTER */
function searchContent() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let items = document.getElementsByClassName("search-item");

    for (let i = 0; i < items.length; i++) {
        let text = items[i].textContent.toLowerCase();

        if (text.includes(input)) {
            items[i].style.display = "block";
        } else {
            items[i].style.display = "none";
        }
    }
}

/* 5. CONTACT FORM VALIDATION */
function validateContactForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name.length < 3) {
        alert("Name must be at least 3 characters");
        return false;
    }

    if (!email.includes("@")) {
        alert("Enter a valid email");
        return false;
    }

    if (message.length < 10) {
        alert("Message must be at least 10 characters");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

/* 6. ENQUIRY FORM VALIDATION */
function validateEnquiryForm() {
    let service = document.getElementById("service").value;
    let phone = document.getElementById("phone").value;

    if (service === "") {
        alert("Please select a service");
        return false;
    }

    if (phone.length < 10) {
        alert("Enter a valid phone number");
        return false;
    }

    alert("Enquiry sent successfully!");
    return true;
}

/* 7. DYNAMIC CONTENT (HOME PAGE POSTS) */
let posts = [
    { title: "Helping Hand Mission", content: "We support our community." },
    { title: "Volunteer Now", content: "Join us and make a difference." },
    { title: "Latest Updates", content: "New programs available." }
];

function loadPosts() {
    let container = document.getElementById("posts");

    if (!container) return;

    container.innerHTML = "";

    posts.forEach(post => {
        let div = document.createElement("div");
        div.classList.add("post");

        div.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.content}</p>
        `;

        container.appendChild(div);
    });
}

loadPosts();

/* 8. SCROLL ANIMATION */
function reveal() {
    let elements = document.querySelectorAll(".fade-in");

    elements.forEach(el => {
        let top = el.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", reveal);