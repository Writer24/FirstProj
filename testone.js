const DiscountType = {
  Standard: "Standard",
  Seasonal: "Seasonal",
  Weight: "Weight"
};

function getDiscountedPrice(cartWeight, totalPrice, type) {
    if (type === DiscountType.Weight)
    {
        if (cartWeight>10)
        {
            let num = (totalPrice * (100-18))/100; 
            return num;
        }
        else
        {
            let num2 = (totalPrice * (100-6))/100; 
            return num2;
        } 
    }
    else if (type===DiscountType.Seasonal)
    {
        let num4 = (totalPrice * (100-12))/100; 
        return num4;
    }
    else if(type ===DiscountType.Standard)
    {
        let num3 = (totalPrice * (100-6))/100; 
        return num3;
    }
  
}

console.log(getDiscountedPrice(8, 100, DiscountType.Weight));