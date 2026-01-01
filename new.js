 const observer = new IntersectionObserver((enteries)=>{
enteries.forEach((entry)=>{
  if(entry.isIntersecting){
    console.log(entry.target)
    console.log("observed")
    entry.target.classList.add("app");
    // if(entry.target.classList.contains("opup")){

    // }
  }else{
       entry.target.classList.remove("app");
  }
})
 }, {
  rootMargin:"0px 0px 0px 0px"
 })
 const exSection = document.querySelectorAll(".note")
 exSection.forEach(el => observer.observe(el))