const bar =document.querySelector("#bar");
const navbar= document.querySelector(".navbar");


bar.onclick=()=>{
      console.log("SSSSS")
      // bar.classList.toggle("bx-x")
      navbar.classList.toggle("active")
}

window.onscroll=()=>{
      bar.classList.remove("bx-x")
      navbar.classList.remove("active")

      if(window.screenY){
            document.querySelector("#scroll").classList.add("active")
      }else{
            // document.querySelector("#scroll").classList.remove("active")

      }

     
}
