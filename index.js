let arr = [2, 1 ,6, 3, 9, 4, 8, 5, 11, 12 ,16 ,14 ]
const result = arr.sort((a,b) =>  {
    if(a % 2 === 0 && b % 2 !== 0) return -1
    if(a % 2 !== 0 && b % 2 === 0) return 1
   return b- a 
})
console.log(result)