(() => {
  const answer = document.getElementById("answer");
  const choices = document.querySelector(".illusion-choices");
  choices.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const revealed = document.getElementById("illusion").classList.toggle("revealed");
    answer.textContent = revealed ? "Both squares are the same gray (#888888). Only the backgrounds changed." : "";
    for (const option of choices.children) option.hidden = revealed && option !== button;
    if (revealed) {
      button.dataset.original = button.textContent;
      button.textContent = "Bring back the backgrounds";
    } else {
      button.textContent = button.dataset.original;
    }
  });
})();
