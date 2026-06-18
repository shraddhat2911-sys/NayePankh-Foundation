const darkModeBtn =
document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

const form =
document.getElementById("volunteerForm");

const successMsg =
document.getElementById("successMsg");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    successMsg.innerHTML =
    "✅ Thank you for registering as a volunteer!";

    form.reset();
});

window.addEventListener("scroll", () => {

    const cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        const position =
        card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            card.style.opacity = "1";
            card.style.transform =
            "translateY(0)";
        }
    });
});