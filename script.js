document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("comment-form");
  const commentList = document.getElementById("comment-list");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = document.getElementById("username").value;
    const text = document.getElementById("comment").value;

    const div = document.createElement("div");
    div.classList.add("comment");
    div.innerHTML = `<strong>${user}</strong>: ${text}`;

    commentList.appendChild(div);

    form.reset();
  });
});

