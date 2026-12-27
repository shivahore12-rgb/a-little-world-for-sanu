const opening = document.getElementById("opening");
const mainContent = document.getElementById("main-content");

document.getElementById("openBtn").addEventListener("click", () => {
    opening.style.display = "none";
    mainContent.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
    const secret = document.getElementById("secret");
    secret.classList.remove("hidden");

    document.getElementById("surpriseBtn").textContent =
        "You are my favourite person ❤️";

    document.getElementById("surpriseBtn").disabled = true;
});

document.getElementById("loveBtn").addEventListener("click", () => {
    document.getElementById("loveMessage").classList.remove("hidden");

    document.getElementById("loveBtn").textContent =
        "You are loved endlessly ❤️";

    document.getElementById("loveBtn").disabled = true;
});
