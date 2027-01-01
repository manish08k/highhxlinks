const button = document.getElementById("copy");
button.addEventListener("click", async () => {
  const links = [...document.querySelectorAll(".profile-link")].map(link => {
    const title = link.querySelector(".featured-title, strong").textContent;
    return title + ": " + link.href;
  }).join("\n");
  try {
    await navigator.clipboard.writeText(links);
    button.textContent = "Copied!";
    document.getElementById("copy-status").textContent = "Directory links copied.";
    setTimeout(() => { button.textContent = "Copy directory links"; }, 2200);
  } catch {
    document.getElementById("copy-status").textContent = "Could not copy automatically.";
    window.prompt("Copy the directory links below:", links);
  }
});
