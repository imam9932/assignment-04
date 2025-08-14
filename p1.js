function totalFine( fare ) {
  let fine = fare + (fare*20/100) + 30;
let invalid = 'invalid';
   if(fare<=0 || typeof fare!=='number'){
    fine=invalid;
    return fine;
   }
   else {
     return fine;
}
}
const passengerFine=totalFine(200);
console.log(passengerFine);


