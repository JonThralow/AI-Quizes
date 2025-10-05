export const sum = (arr:number[]) => arr.reduce((a,b)=>a+b,0)
export const average = (arr:number[]) => (arr.length? sum(arr)/arr.length : 0)
export const reverseLikert = (n:number, max:number) => (max+1)-n
export const map1to7ToPct = (v:number)=> Math.round(((v-1)/6)*100)
