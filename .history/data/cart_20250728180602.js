export  const cart=[
    
]

 export function addToCart(productId){
    let matching;
   cart.forEach((element) =>{
    if(productId === element.productId){
            matching=element;
    }
   })
   if(matching){
    matching.quantity+=1;
   }
   else{
    cart.push({
      productId:productId,
      quantity:1
    });}
}

function updateCartQuantity(){
   let cartQuantity=0;
    cart.forEach((item) => {
          cartQuantity+=item.quantity;
    });
     document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
}