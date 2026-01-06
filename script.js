/* HERO TEXT */
const words=["Your Dog","Your Pet","Your Best Friend"];
let i=0,j=0;
const textEl=document.querySelector(".dynamic-text");

function type(){
  if(j<words[i].length){
    textEl.textContent+=words[i][j++];
    setTimeout(type,100);
  }else{
    setTimeout(erase,1500);
  }
}
function erase(){
  if(j>0){
    textEl.textContent=words[i].substring(0,--j);
    setTimeout(erase,80);
  }else{
    i=(i+1)%words.length;
    setTimeout(type,300);
  }
}
type();

/* COUNTERS */
document.querySelectorAll(".counter").forEach(counter=>{
  const update=()=>{
    const target=+counter.dataset.target;
    const count=+counter.innerText;
    if(count<target){
      counter.innerText=count+1;
      setTimeout(update,20);
    }
  };
  update();
});

/* FAQ */
function toggleFAQ(box){
  box.classList.toggle("active");
}

/* BUTTONS */
function getStarted(btn){
  btn.textContent="Welcome 🎉";
}

function sendMessage(e,form){
  e.preventDefault();
  form.querySelector("button").textContent="Sent ✔";
  form.reset();
}
