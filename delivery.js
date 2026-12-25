// delivery.js - ითვლის მიტანის საფასურს და წყვეტს უფასოა თუ არა.
// Rules: უფასოა წევრისთვის ან >= 50 შეკვეთაზე; სხვა შემთხვევაში 3 + 0.5 * კმ.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;

// decision
let deliveryFee;
let freeDelivery;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    freeDelivery = true;
} else {
    deliveryFee = calculatedFee;
    freeDelivery = false;
}

// result
const statusText = freeDelivery ? "უფასოა" : "ფასიანია";
const totalToPay = orderTotal + deliveryFee;

console.log(`შეკვეთა: ${orderTotal}, მანძილი: ${distanceKm} კმ. მიტანა: ${statusText} (${deliveryFee}), სულ გადასახდელი: ${totalToPay}.`)