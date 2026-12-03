/**
 * Equal-length multiple choice quiz helper.
 * Optional: data-ok / data-bad on the quiz root for custom feedback.
 */
export function mountQuiz(root) {
  if (!root || root.dataset.mounted === "1") return;
  root.dataset.mounted = "1";

  const feedback = root.querySelector(".feedback");
  const buttons = [...root.querySelectorAll("button[data-correct]")];
  const okText =
    root.dataset.ok ||
    "正确。";
  const badText =
    root.dataset.bad ||
    "再想一下，然后重读本课对应小节。";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const ok = btn.dataset.correct === "true";
      buttons.forEach((b) => {
        b.disabled = true;
        if (b.dataset.correct === "true") b.style.borderColor = "#0b6e4f";
      });
      if (feedback) {
        feedback.textContent = ok ? okText : badText;
        feedback.style.color = ok ? "#0b6e4f" : "#8a4b08";
      }
    });
  });
}

document.querySelectorAll("[data-quiz]").forEach((el) => mountQuiz(el));
