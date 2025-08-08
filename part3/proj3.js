document.addEventListener('DOMContentLoaded',()=>{
    const cartList=document.getElementById("cart-list");
    const buttons=document.querySelectorAll(".btn-id");
    const prices=[100,200,300,400];
    let total = 0;

    const totalDisplay=document.createElement('p');
    totalDisplay.style.marginTop="10px";
    totalDisplay.style.fontWeight="bold";
    updateTotalDisplay();
    cartList.parentElement.appendChild(totalDisplay);
    
    buttons.forEach((button,index) => {
        button.addEventListener('click',()=>{
            const productName=`Product ${index+1}`;
            const price=prices[index];

            const listItem=document.createElement('li');
            listItem.textContent=`${productName} - ₹${price}`;

            const removeBtn=document.createElement('button');
            removeBtn.textContent="Remove";
            removeBtn.style.marginLeft="10px";
            removeBtn.style.color="white";
            removeBtn.style.backgroundColor="red";
            removeBtn.style.padding="5px 10px";
            removeBtn.style.borderRadius="4px";
            removeBtn.style.cursor="pointer";
            removeBtn.addEventListener('click',()=>{
                cartList.removeChild(listItem);
                total-=price;
                updateTotalDisplay();
            });
            listItem.appendChild(removeBtn);

            cartList.appendChild(listItem);
            total+=price;
            updateTotalDisplay();
        });
    });
      function updateTotalDisplay() {
        totalDisplay.textContent = `Total: ₹${total}`;
    }
  
});