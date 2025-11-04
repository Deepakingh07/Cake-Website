let orderSection = document.querySelector("#orderSection");
let orderTab = document.querySelector("#orderTab");

  console.log(orderSection)
orderTab.addEventListener("click",(e)=>{
    if(e.target.classList.contains("tabBtn") && !e.target.classList.contains("activeSelection")){

    orderTab.querySelector(".tabBtn.activeSelection").classList.remove("tabBtn activeSelection")
    e.target.classList.add("tabBtn activeSelection");
  }
})