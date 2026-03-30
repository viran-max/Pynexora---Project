function copyPrompt(){
  const text = document.getElementById("promptText").innerText;

  navigator.clipboard.writeText(text);

  event.target.innerText = "Copied ✅";

  setTimeout(() => {
    event.target.innerText = "📋 Copy";
  }, 1500);
}

function expandProject(e, btn){

  if(e instanceof Event){
    e.stopPropagation();
    const card = btn.closest(".project-card");
    toggleCard(card);
  } else {
    toggleCard(e);
  }
}

function toggleCard(card){

  if(card.classList.contains("active")){
    card.classList.remove("active");
    return;
  }

  document.querySelectorAll(".project-card").forEach(c=>{
    c.classList.remove("active");
  });

  card.classList.add("active");

  card.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function copyPrompt(e){
  e.stopPropagation();

  const text = e.target.parentElement.nextElementSibling.innerText;

  navigator.clipboard.writeText(text);

  e.target.innerText = "Copied ✅";

  setTimeout(()=>{
    e.target.innerText = "📋 Copy";
  },1500);
}