//  const observer = new IntersectionObserver((enteries)=>{
// enteries.forEach((entry)=>{
//   if(entry.isIntersecting){
//     console.log(entry.target)
//   }
// })
//  }, {})
//  const exSection = document.querySelectorAll(".note")
//  exSection.forEach(el => observer.observe(el))



let myNav = document.querySelector(".links")
let myLinks = document.querySelector(".tags")
console.log(myNav)
console.log(myLinks)

function AddClass(){
//remove the close class from the nav continer
myLinks.classList.remove("closenav")
myNav.classList.add("closebutton")
// add the class open to the nav continer
myLinks.classList.add("open")

}

function AddClass1(){
//checking the open class and removing it
if(myLinks.classList.contains("open")){
myLinks.classList.remove("open")
//adding the close class
myLinks.classList.add("closenav")
}else if(myLinks.classList.contains("closenav")){
    myLinks.classList.remove("closenav")
    myLinks.classList.add("open")
}

}

//dark and light mood


 
 let mybody = document.querySelector("body");

 
 let btn = document.querySelector(".moon")

 let darkmood = localStorage.getItem("darkmood")

function enable(){
 mybody.classList.add("dartAndlight")
   localStorage.setItem("darkmood", 'active')
}
function disable(){
  mybody.classList.remove("dartAndlight")
     localStorage.setItem('darkmood', null)
}





  if(darkmood ==="active") enable();



btn.addEventListener("click", ()=>{
    darkmood = localStorage.getItem("darkmood")
    if(darkmood !== "active")
    {
   enable();
    }else if(darkmood ==="active")
 {
   disable()
    //  myLogo.classList.remove("closebutton")
    
 }
})





 function backgroundcolor(){

//     if(!mybody.classList.contains("dartAndlight"))
//     {
//   let dark =  mybody.classList.add("dartAndlight")
//    myLogo.classList.add("closebutton")
//    mylig.classList.remove("closebutton")
//    mydark.classList.add("closebutton")
//    localStorage.setItem("darkmood", 'active')
//     }else if(mybody.classList.contains("dartAndlight"))
//  {
//      mybody.classList.remove("dartAndlight")
//    myLogo.classList.remove("closebutton")
//     mylig.classList.add("closebutton")
//    mydark.classList.remove("closebutton")
//  }

 }

// end of dark and light mood


 mypara1 = document.querySelector(".get1");
 mypara2 = document.querySelector(".get2");
 mypara3 = document.querySelector(".get3");
 console.log(mypara1);
 console.log(mypara2);
 console.log(mypara3);

 function ShowDetails1(){
if(mypara1.classList.contains("hide"))
{
    mypara1.classList.remove("hide")
    mypara1.classList.add("show")
}else if(mypara1.classList.contains("show"))
{
      mypara1.classList.remove("show")
    mypara1.classList.add("hide")
}
 }
function ShowDetails2(){
if(mypara2.classList.contains("hide"))
{
    mypara2.classList.remove("hide")
    mypara2.classList.add("show")
}else if(mypara2.classList.contains("show"))
{
      mypara2.classList.remove("show")
    mypara2.classList.add("hide")
}
}
function ShowDetails3(){
if(mypara3.classList.contains("hide"))
{
    mypara3.classList.remove("hide")
    mypara3.classList.add("show")
}else if(mypara3.classList.contains("show"))
{
      mypara3.classList.remove("show")
    mypara3.classList.add("hide")
}
}

 let back1 = document.querySelector(".back1")
 let back2 = document.querySelector(".back2")
 let back3= document.querySelector(".back3")
 back2.addEventListener("click" , ()=>{mypara2.classList.remove("show")
                                       mypara2.classList.add("hide")
 })
 back1.addEventListener("click" , ()=>{mypara1.classList.remove("show")
                                       mypara1.classList.add("hide")
 })
 back3.addEventListener("click" , ()=>{mypara3.classList.remove("show")
                                       mypara3.classList.add("hide")
 })

//  <ul>
//    <li>powerful Intel Core processors,</li>
//    <li>professional-grade Bang & Olufsen audio</li>
//    <li>robust security options like a fingerprint reader and IR camera with Windows Hello</li>
//    <li>a full HD touchscreen, an HP Premium Collaboration Keyboard, and a range of ports including Thunderbolt 4</li>
//    <li> EliteBook x360s often come with advanced features like HP Sure View integrated privacy screens, support for active pens, and are built with durable materials, sometimes incorporating recycled aluminum.</li>
// </ul>   

// let myhhh = document.createElement("div")
// myhhh.textContent