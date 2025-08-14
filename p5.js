let studentMarks=100;


function  resultReport( marks ) {

    if(!Array.isArray(marks)){
      return 'invalid';
    }
 
    let sum=0;
  let average=0;
  let finalScore=0;
  let countPass=0;
  let countFail=0;


for(let mark of marks){
  sum=sum+mark;
 average=sum/marks.length;
finalScore=Math.round(average);
 }
 
for(let mark of marks){
  if(mark>=40){
    countPass++
  }
  else{countFail++};
}

 
return {finalScore: finalScore,
  pass:countPass,
  fail:countFail,
}
}


 const totalScore=resultReport(studentMarks);
 console.log(totalScore);

