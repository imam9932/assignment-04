let input =[
  {name:'Germany',foul:11,cardY:1,cardR:1},
  {name:'France',foul:10,cardY:1,cardR:1},
   
]

function  bestTeam( player1, player2 ) {
   let foulVar=player1.foul;
      let cardYVar=player1.cardY;
      let cardRVar=player1.cardR;
      
      let sum1=foulVar+cardYVar+cardRVar;
     

      let foulVar2=player2.foul;
      let cardYVar2=player2.cardY;
      let cardRVar2=player2.cardR;
      
      let sum2=foulVar2+cardYVar2+cardRVar2;

       

      if(sum1>sum2){
        return player2.name;
      }
      else if(sum1<sum2){
        return player1.name;
      }
      else if(
        sum1===sum2){
          return 'tie' ;
        }
      else{
        return 'invalid';
      }
}

const fairPlay=bestTeam(input[0],input[1]);
console.log(fairPlay);
 
       