/**
 * Equal-length multiple choice quiz helper.
 * Each option button needs data-correct="true|false".
 */
export function mountQuiz(root) {
  if (!root) return;
  const feedback = root.querySelector(".feedback");
  const buttons = [...root.querySelectorAll("button[data-correct]")];

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const ok = btn.dataset.correct === "true";
      buttons.forEach((b) => {
        b.disabled = true;
        if (b.dataset.correct === "true") b.style.borderColor = "#0b6e4f";
      });
      if (feedback) {
        feedback.textContent = ok
          ? "正确：监控实时看，优先「赶最新画面」，而不是像点播那样堆缓冲求丝滑。"
          : "再想一下：实时监控和本地 MP4 点播，对「旧画面」的态度相反。";
        feedback.style.color = ok ? "#0b6e4f" : "#8a4b08";
      }
    });
  });
}

document.querySelectorAll("[data-quiz]").forEach((el) => mountQuiz(el));
