/*
სტრინგი შეი;ება ჩავწეროთ  "mari" ,'mari ' ,  ან  ` mari`
`` განსხვავდება იმით , რომ შეგვიძლია სხვა სტრიქონზე ვწეროთ




let str1 = "Hello\nWorld"; console.log(str1)   \n -ით სტქინგი სეილება გავყოთ რამოდენიმე ხაზზე.

სტრიქონის შეცვლა შეუძლებელია

მეთოდები სტრინგის
at()  ბოლოდამ სიმბლოს იღებს
let str="mari"
let result=str.at(-2)
console.log(result) //დაიბეჭდება r



charAt()  იღებს მარცხნიდან სიმბლოს 
let str="mari"
let result=str.charAt(1)
console.log(result)


toUpperCase()/toLowerCase()  -გადაყავს დიდ და პარატა ასოებად

console.log( 'Interface'.toUpperCase() ); // INTERFACE
console.log( 'Interface'.toLowerCase() ); // interface


indexOf() ეძებს ინდექს სტრინგში
let str= "mari beqa nana"
let resuls=str.indexOf("beqa")
console.log(resuls) // გამოვა 5



includs()  შეიცავს
let str= "mari beqa nana"
let resuls=str.includes("beqa")
console.log(resuls) // true გამოვა



slice() ამოჭრა ფრაგმენტის 
let str= "mari beqa nana"
let resuls=str.slice(1,3)
console.log(resuls) // ar გმოვა ის იღებს 1ინდექსიდან 3ინდექსამდე


let str1= "mari beqa nana"
let resuls1=str.slice(-3,-1)
console.log(resuls1) // გამოვა an ბოლოდან -3 ინდექსიდან -1 მდე იღებს 

substring()-ამოჭრა ფრაგმენტის
let str= "mari beqa nana"
let resuls=str.substring(1,3)
console.log(resuls) // ar გმოვა ის იღებს 1ინდექსიდან 3ინდექსამდ უარყოფითი ნიშნით არ შეგვიძლია

substr()
let str= "marbeqa nana"; 
let results=str.substr(1,3)
console.log(results) // arb გმოვა ის იღებს 1 ნდექსიდან 3 ინდექსis CaTvliTუარყოფითი ნიშნით არ შეგვიძლია



დაწერეთ ფუნქცია ucFirst(str), რომელიც დააბრუნებს სტრიქონს strდიდი ასოებით,

function ucFirst(str){
    
let resuls =str.charAt(0).toUpperCase()+str.slice(1).toLocaleLowerCase()
return resuls
}

console.log(ucFirst("nika"))



ricxvis amoREba
function extractCurrencyValue(str) {
  return +str.slice(1);
}

console.log(extractCurrencyValue("$140"))


