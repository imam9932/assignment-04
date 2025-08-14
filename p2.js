function  onlyCharacter( str ) {
       if(typeof str !== 'string'){
            return 'invalid'
      }
      let gapRemove=str.replace(/\s/g, "");
      let upperCase=gapRemove.toUpperCase();
      
 
 return upperCase;
 
}

const outPUt=onlyCharacter(" ha ck m e 1 @ru.c  n  "


)
console.log(outPUt);

