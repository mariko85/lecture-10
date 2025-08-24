 

/* 
ricxvebis ჩაწერის გზა
let billion = 1000000000;
let billion = 1_000_000_000;
let billion = 1e9;   e9 ნიშნავს 9 0იანს. ნული ჩანაცვლებულია ე-ით/ მივითებთ 1000 000 000


Number-  toString აბრუნებს თექვსმეტობით სიისტემასი გადაყვანას
let num = 255;

alert( num.toString(16) );  // ff
alert( num.toString(2) );   // 11111111


Math.floor
ამრგვალებს ქვემოთ: 3.1ხდება 3, და -1.1ხდება -2.
Math.ceil
ამრგვალებს ზემოთ: 3.1ხდება 4, და -1.1ხდება -1.
Math.round
ამრგვალებს უახლოეს მთელ რიცხვამდე: 3.1ხდება 3, 3.6ხდება 4. შუა შემთხვევაში 3.5ამრგვალებს -მდე 4და -3.5ამრგვალებს -მდე -3.


let num = 12.34;
alert( num.toFixed(1) );  ამრგვალებს მძიმის მერე 1 რიცხვზე.

let sum = 0.1 + 0.2;
alert( +sum.toFixed(2) ); // 0.3  ყოველთვის აბრუნებს სტრინგ და თუ გვინდა რიცხვად ვუმატებ +

parseInt და parseFloat
alert( parseInt('100px') ); // 100  აბრუნებს მთელ რიცხვს.
alert( parseFloat('12.5em') ); // 12.5  აბრუნებს ათწილად.


Math.random()
აბრუნებს შემთხვევით რიცხვს 0-დან 1-მდე (1-ის გამოკლებით).



Math.max(a, b, c...)დაMath.min(a, b, c...)
აბრუნებს უდიდეს და უმცირეს მნიშვნელობებს არგუმენტების თვითნებური რაოდენობიდან.

alert( Math.max(3, 5, -10, 0, 1) ); // 5
alert( Math.min(1, 2) ); // 1
Math.pow(n, power)
nმოცემულ ხარისხამდე აყვანილს აბრუნებს .

alert( Math.pow(2, 10) ); // 2 in power 10 = 1024


შექმენით სკრიპტი, რომელიც ვიზიტორს ორი რიცხვის შეყვანისკენ მოუწოდებს და შემდეგ მათ ჯამს აჩვენებს.

let x=Number(prompt("number1"))
let y= Number(prompt("number2"))
alert(y+x)


*/ 

// function readNumber() {
//   let num;

//   do {
//     num = prompt("Enter a number please?", 0);
//   } while ( !isFinite(num) );

//   if (num === null || num === '') return null;
//   return +num;
// }
    
// alert(`Read: ${readNumber()}`);