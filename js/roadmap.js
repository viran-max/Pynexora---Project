function copyPrompt(){
  const text = document.getElementById("aiPromptText").innerText;
  const btn = document.querySelector(".copy-btn");

  navigator.clipboard.writeText(text);

  // change text
  btn.innerText = "Copied ✅";
  btn.classList.add("copied");

  // revert after 2 sec
  setTimeout(() => {
    btn.innerText = "📋 Copy";
    btn.classList.remove("copied");
  }, 2000);
}

