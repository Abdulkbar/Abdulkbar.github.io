document.addEventListener("DOMContentLoaded", () => {
  const voteButtons = document.querySelectorAll(".vote-up, .vote-down");

  voteButtons.forEach(btn => {
    btn.addEventListener("click", function() {
      const parent = this.closest(".card-body");
      const countElem = parent.querySelector(".vote-count");
      let count = parseInt(countElem.textContent);

      if (this.classList.contains("vote-up")) {
        count++;
      } else {
        count--;
      }

      countElem.textContent = count;
    });
  });
});
