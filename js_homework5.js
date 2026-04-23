
var services = {
    haircut: "15 usd", 
    hairColoring: "50 usd", 
    washingHair: "5 usd", 
    hairStyling: "10 usd",
    hairTinting: "25 usd",

    price: function(){
        let sum = 0;

        for(let property in this) {
            console.log("Key : " + property);
            let type = typeof this[property];
            console.log("Type : " + type);
            if (type === "string") {
                console.log("Value : " + this[property]);
                let num = Number.parseInt(this[property]);
                sum = sum + num;
            }
        }
        
        return sum;
    },

    minPrice: function(){
       let minValue = undefined; 
       for(let key in this) {
        let type = typeof this[key];
        if (type === "string") {
            let num = Number.parseInt(this[key]);
            if(minValue === undefined) {
                minValue = num;
            } 

            if (minValue > num) {
                 minValue = num;
            }
        }
       } 

       return minValue;
    },

    maxPrice: function(){
       let maxValue = undefined; 
       for(let key in this) {
        let type = typeof this[key];
        if (type === "string") {
            let num = Number.parseInt(this[key]);
            if(maxValue === undefined) {
                maxValue = num;
            } 

            if (maxValue < num) {
                maxValue = num;
            }
        }
    }
    return maxValue;
}

};

services["tea"] = "1 usd";
services["coffee"] = "2 usd";

console.log("Sum : " + services.price() + " usd.");
console.log("Min price : " + services.minPrice() + " usd.");
console.log("Max price : " + services.maxPrice() + " usd."); 