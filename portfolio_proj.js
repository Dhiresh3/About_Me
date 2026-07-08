const buttons = document.querySelectorAll(".nav-links button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const text = button.textContent.trim();

        if (text === "Home") {
            window.location.href = "portfolio.html"; 
        } else if (text === "Project") {
            window.location.href = "portfolio_proj.html"; 
        }
    });
});
