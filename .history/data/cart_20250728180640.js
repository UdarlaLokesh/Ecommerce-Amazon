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

