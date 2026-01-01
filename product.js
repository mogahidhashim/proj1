const Template = document.querySelector(".item-temp")
const TemplateCard = document.querySelector(".card")
const TemplateCardImg = document.querySelector(".card-img")
const TemplateCardText = document.querySelector(".card-text")
const TemplateItemName = document.querySelector(".item-name")
const TemplateItemInfo = document.querySelector(".item-info")
const TemplateButton = document.querySelectorAll(".buy")

const moredetales = document.querySelectorAll(".see")
// console.log(moredetales)
let tx;
let tx2= document.createTextNode("close")

// let arr = [];\
//  let mydiv;
//  let mybtn ;
//  function cleeear(){getElementsByClassName
//  }

//    function createinfo(){
      //    mydiv = document.createElement("div")
        //  mybtn = document.createElement("button")
        //
      
        // 
            // console.log();

        
//     }
// function cre(){
//       tx = document.createTextNode("hello")
//         mydiv = document.createElement("div")
//       mybtn = document.createElement("button")
//        mybtn.style.padding = "10px";
//         mybtn.appendChild(tx2)
//         mydiv.appendChild(tx)
//         mydiv.appendChild(mybtn)
//        mydiv.classList.add("topRight")
//         document.body.appendChild(mydiv)
//         mybtn.addEventListener("click", function(){
//             mydiv.classList.remove("topRight")
//             mydiv.style.display = "none"
//             mydiv.style.backgroundColor = "blue"
           
//         })
//         console.log(mydiv)
  
// }
// console.log(TemplateButton)
// for(let i=0; i<TemplateButton.length;i++){ 
// myButton =  TemplateButton[i];
// myButton.addEventListener("click", function(event){
//   var btnclicked = event.target
//   btnclicked.parentElement.parentElement.remove()
// })
// }

// const priceBlock = document.querySelectorAll('.price-element');
const seeDetaels = document.querySelectorAll(".see");
 let imgSrc;
   let itemName;
    let closeBtn = document.querySelectorAll(".return")

for(let i =0; i<seeDetaels.length;i++)
{
const seeClickedLink = seeDetaels[i];
seeClickedLink.addEventListener("click", function(event){

const specificBtn = event.target;
specificBtn.parentElement.parentElement.parentElement.style.cssText = "backdrop-filter: blur(10px); transition: 2s; top:50%; right:50%; ";
const neededElement = specificBtn.parentElement.parentElement.parentElement;
neededElement.classList.add("active");
// neededElement.classList.add("flex-row");

let mainDiv = neededElement.parentElement;
// mainDiv.style.cssText = " background-color: red; display:flex"
neededElement.style.cssText = " backdrop-filter: blur(10px);"
const extraInfo = neededElement.getElementsByClassName("extra-info")[0]
const thePrice = neededElement.getElementsByClassName("price-num")[0].innerHTML
if (extraInfo) {
  const ramInfo = extraInfo.getElementsByClassName("ram")[0]?.innerHTML;
  const hddInfo = extraInfo.getElementsByClassName("hardisk")[0]?.innerHTML;
  const GenInfo = extraInfo.getElementsByClassName("gen")[0]?.innerHTML;
   
  const imgTag = neededElement.getElementsByClassName("imgage")[0]
  imgSrc = imgTag.src
  itemName = neededElement.getElementsByClassName("item-name")[0].innerHTML;
 let oldHtml = neededElement.innerHTML 
//  console.log(oldHtml)
  neededElement.innerHTML =   `<div class="detales  ">
<div class="imgInfo ">
<img src="${imgSrc}" width="" hieght="" class="img ">
</div>
  
  <div class="moreInformation flex-column info-style">
      <div class="name-block flex-row pad-top">
            <div class="color-font the-name"> Name </div>
            <div class="name font-addj">${itemName}</div>
     </div>
      <hr>
      <div class="price-block flex-row pad-top">
            <div class="color-font">Price</div>
            <div class ="the-price"> ${thePrice}</div>
       </div>
       <hr>
       
       
      
      <div class="hdd-block flex-row pad-top">
      <div class="color-font">Hardisk</div>
      <div class""> ${hddInfo}</div>
       </div>
       <hr>
      <div class="gen-block flex-row pad-top">
      <div class="color-font">Genaration</div>
      <div class""> ${GenInfo}</div>
       </div>
       <hr>
       <div class="gen-block flex-row pad-top">
      <div class="color-font">ram</div>
      <div class""> ${ramInfo}</div>
       </div>
     
     
        <hr>
            <div class="addAndReturn flex-row">
                <button class="add-to-cart">add to cart</button>
                <button class="return">&#8647;&#8647;</button>
            </div>
       
  </div>
  
  
  </div>`
  AddingToCart()

  // closeInfoWindow()
   closeBtn = document.querySelectorAll(".return")
 
  
 for(let i=0;i<closeBtn.length;i++)
  {
    let cbtn = closeBtn[i]
    cbtn.addEventListener("click", function(event){
      let targetedBtn = event.target
      let targetedBtnOldParent = targetedBtn.parentElement.parentElement.parentElement;
     let imgDiv = targetedBtnOldParent.getElementsByClassName("imgInfo").cssText
    //  console.log(imgDiv)
      targetedBtnOldParent.innerHTML= oldHtml
      targetedBtnOldParent.style.cssText = " align-items: center;justify-content: space-around;"
      // console.log(targetedBtnOldParent)
      // console.log(targetedBtn)
    })

  console.log(closeBtn)
  }
  // Continue with your logic
} else {
  const imgTag = neededElement.getElementsByClassName("imgage")[0]
  imgSrc = imgTag.src
  itemName = neededElement.getElementsByClassName("item-name")[0].innerHTML;
  let oldHtml = neededElement.innerHTML 
 neededElement.innerHTML =  `<div class="detales  ">
<div class="imgInfo ">
<img src="${imgSrc}" width="" hieght="" class="img ">
</div>
  
  <div class="moreInformation flex-column info-style">
      <div class="name-block flex-row pad-top">
            <div class="color-font the-name"> Name </div>
            <div class="name font-addj">${itemName}</div>
     </div>
      <hr>
      <div class="price-block flex-row pad-top">
            <div class="color-font">Price</div>
            <div class="the-price"> ${thePrice}</div>
       </div>
       <hr>
       <div class="addAndReturn flex-row">
                <button class="add-to-cart">add to cart</button>
                <button class="return">&#8647;&#8647;</button>
            </div>
       </div>

       `
         AddingToCart()
     closeBtn = document.querySelectorAll(".return")
     console.log(closeBtn)
 
        for(let i=0;i<closeBtn.length;i++)
  {
    let cbtn = closeBtn[i]
    cbtn.addEventListener("click", function(event){
      let targetedBtn = event.target
      let targetedBtnOldParent = targetedBtn.parentElement.parentElement.parentElement;
     let imgDiv = targetedBtnOldParent.getElementsByClassName("imgInfo").cssText
    //  console.log(imgDiv)
      targetedBtnOldParent.innerHTML= oldHtml
      targetedBtnOldParent.style.cssText = " align-items: center;justify-content: space-around;"
      // console.log(targetedBtnOldParent)
      // console.log(targetedBtn)
    })

  // console.log(closeBtn)
  }
       
}

//  console.log(ramInfo)
//  console.log(neededElement)
//  console.log(thePrice)
//  console.log(ramInfo)
//  console.log(GenInfo)

 
 
})

}
// console.log(seeDetaels)






 let theCards = document.querySelectorAll("card");

 function opacityCon(){
  for(let i =0;i<theCards.length;i++)
  {
       let theCard = theCards[i].innerHTML
    if(theCard.classList.contains("active"))
      {
        // theCard.style.cssText = "transform: scale(1.2);" 
         console.log(theCard) 
      }else{
              theCard.style.cssText = "  opacity: .4;"  

      }
  }
 }
let cartContainer;
let cartItems;
let cartLline;
let addToCartBtns;
let theQantity;
let thePrice;
let itemTotalCost;
let NamesArr = [];
 ready()
 updateCartTotal()
function AddingToCart(){
   addToCartBtns = document.querySelectorAll(".add-to-cart")
   for(let i =0;i<addToCartBtns.length;i++){
    let addToCartBtn = addToCartBtns[i]
    addToCartBtn.addEventListener("click",function(event){
      let proContiner = document.querySelector(".product-container")
      let proCartContiner = document.querySelector(".cart-continer")
      
        if(proContiner.classList.contains("d-grid")){
        proContiner.classList.remove("d-grid")
        proContiner.classList.add("d-grid-adj")
        proCartContiner.classList.remove("d.none")
        proCartContiner.classList.add("appear")

      }else{
        console.log("it isnot here")
      }
      
      
      let itemInfor = event.target.parentElement.parentElement
      let pricContainer = itemInfor.getElementsByClassName("price-block")[0]
      thePrice = parseInt(pricContainer.getElementsByClassName("the-price")[0].innerHTML.replace("$",""))
      let thePriceAsMONEY = "$" +thePrice
      let nameContainer = itemInfor.getElementsByClassName("name-block")[0]
      let theName = nameContainer.getElementsByClassName("name")[0].innerHTML
      //  theQantity = document.getElementsByClassName("item-qantity")[0].value
       console.log(nameContainer)
      let newCartLine = document.createElement("div")
      newCartLine.classList.add("cart-line")
     
     let total = 0;
     itemTotalCost = thePrice *theQantity
      total = total +itemTotalCost
        let carttLine = document.getElementsByClassName("cart-line")[0]
         let CartItemName = newCartLine.getElementsByClassName("cart-name-block")
        //   if(CartItemName){
        //       if(CartItemName[i].innerText){
        //              alert("yes")
        //              return
        //       }
              
        //  }
       
      
       
 
   
     setTimeout(() => {
      updateCartTotal()
       ready()
     }, 200);
    
        
   
      console.log(NamesArr)
     if(NamesArr.includes(theName)){
      alert("already included")
      return;
     }
       NamesArr.push(theName)
    
      // if(CartItemName[i].innerText== theName){
      //     alert("stw")
      // }
      console.log(itemTotalCost)
      newCartLine.innerHTML = `
      
         <span class="cart-name-block">${theName}</span>
      <span class="price-block">${thePriceAsMONEY}</span>
      <span class="qantity-block">
      <input type="number" class="item-qantity" value="1">
      </span>
      <div class="item-total-and-remove">
            
               <button class="remove-btn">remove</button>
      </div>
    
      `
      
    
      cartItems=document.querySelector(".cart-item")
      cartItems.append(newCartLine)
      console.log(newCartLine)
      
      newCartLine.getElementsByClassName("item-qantity")[0].addEventListener("change",changeQitem)
      // console.log(total)
      // console.log(cartItems)
    })
   }
  console.log(addToCartBtns)
}


 
 updateCartTotal()
 

   let removeBtn = document.getElementsByClassName("remove-btn")
      
      
    
   function ready(){
    let removeBtn = document.getElementsByClassName("remove-btn")
      
      
     for(let i=0;i<=removeBtn.length;i++){
     let bttn = removeBtn[i]
   
     if(bttn){
         bttn.addEventListener("click",removeCartItem)
     }
     
    }
 
let inpuut = document.getElementsByClassName("item-qantity")
for(let i=0;i<=inpuut.length;i++)
{
  let inputFiled = inpuut[i]
  if(inputFiled){
     
  inputFiled.addEventListener("change",changeQitem)
  }

}
console.log(inpuut)
   }
function changeQitem(event){
   var field = event.target
   if(field.value <= 0){
    field.value = 1
   }else
   updateCartTotal()
   
    


}

function removeCartItem(event){
let removeBtn = event.target
if(removeBtn){
 removeBtn.parentElement.parentElement.remove()
 updateCartTotal()
}
}
function updateCartTotal(){
  const carttLines = document.getElementsByClassName("cart-line")
  console.log(carttLines)
   let totaaal = 0;
  for(let i =0;i<carttLines.length;i++)
  {      
   let carttLline = carttLines[i]
   
         
         let inputFieldValue = carttLline.getElementsByClassName("item-qantity")[0].value
         let priceFieldValue = parseInt(carttLline.getElementsByClassName("price-block")[0].innerHTML.replace("$",""))
          let itemtotaaal = priceFieldValue * inputFieldValue
           totaaal += itemtotaaal;
         console.log(inputFieldValue)
         console.log(priceFieldValue)
         console.log(priceFieldValue * inputFieldValue)
         console.log(`theitem total is:  ${itemtotaaal}`)
         console.log(`thetotal is:  ${totaaal}`)

  }
document.getElementsByClassName("cart-total-price")[0].innerText ="$" + totaaal
 

}
        

// for(let i =0;i<priccBlock.length;i++){
//      priccBlock[i].classList.remove("d-none")

// }
// console.log(priccBlock)
// position:absolute;top:50%; right:50%;  transform: translate( -50%, -50%);

// console.log(arr)

//  console.log(Template.content.cloneNode(true).children[0]);

//  fetch('https://api.techspecs.io/v5/products/search?query=iPhone%2014&keepCasing=true&page=0&size=10').then((response)=>console.log(response))

 
// let inpuut = document.getElementsByClassName("item-qantity")
// for(let i=0;i<=inpuut.length;i++)
// {
//   let inputFiled = inpuut[i]
//   if(inputFiled){
     
//   inputFiled.addEventListener("click",()=>{
//     console.log("hi")
//   })
//   }

// }
// console.log(inpuut)

