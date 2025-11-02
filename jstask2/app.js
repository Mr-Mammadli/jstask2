// 1
// let bookPrice = 750;
// let bookAmount = 14;
// console.log(bookAmount*bookPrice);

// 2
// let kmhSpeed = 75;
// let ms = 3.6
// let msSpeed = kmhSpeed/ms
// console.log(msSpeed);

// 3
// let birthYear = prompt("Zəhmət olmasa, doğum ilinizi daxil edin:");
// let currentYear = new Date().getFullYear();
// let ageInDays = (currentYear - birthYear) * 365;
// console.log("Siz " + ageInDays + " gündür ki, yaşayırsınız.");

// 4
// let num = 10;
// let num5 = num**5
// let num3 = num%3
// console.log(num5);
// console.log(num3);

// 5
// let firstName = 'Alan';
// let lastName = 'Turing';
// let text =" Sizin adınız " + [firstName] + " " + [lastName]+ ".Tanışlığımıza çox şadam!"
// console.log(text);

// 6
// let firstName = "Alan"
// let lastName = "Turing"
// let text = "Sizi bir daha görməyimizə şadıq, " + [firstName] + " " + [lastName]
// console.log(text);

// 7
// let fullName = "Murad Orucov"
// console.log(fullName.length - 1);

// 8
// let fullName = "Murad Orucov"
// console.log(fullName[0], fullName[6]);

// 9
// let fullName = prompt("your name and surname:");
// let nameParts = fullName.split(" ");
// console.log(nameParts[1] + " " + nameParts[0]);

// 10
// let firstName = prompt("your name")
// let text = "salam, " + firstName
// console.log(text);

// 11
// let firstNum = Number(prompt("first number"))
// let secondNum = Number(prompt("second number")) 
// console.log(firstNum + secondNum);
// console.log(firstNum - secondNum);
// console.log(firstNum / secondNum);
// console.log(firstNum * secondNum);

// 12
// let firstNum = 12345
// let secondNum = 98765
// let xnum = firstNum * secondNum
// let xsnum = String(xnum)
// console.log(xsnum[5]);

// 13
// "" + 1 + 0 = "10" typ string
// "" - 1 +0 = -1 typ number
// "true" - false = NaN typ number
// 6 / "3" = 2 typ number
// 4 + 5 + "px" = "9px" typ string
// "$" + 4 +5 = "$45" typ string
// "4" - 2 = 2 typ number
// "4px" - 2 + "px" = "NaNpx" typ string
// 7 / 0 = Infinity typ number
// "-9" + 5 = "-95" typ string
// "-9" - 5 = -14 typ number
// null + 1 = 1 typ number
// undefined + 1 = NaN typ number

// 14
// let number = prompt("4 reqemli eded daxil edin:")
// if (number.length != 4){
//     alert("4 reqem daxil edin")
// } else{
//     console.log(Number(number[0]) + Number(number[1]) + Number(number[2]) + Number(number[3]));
// }

// 15
// let fullName = prompt("your name and surname:");
// let nameParts = fullName.split(" ");
// console.log("salam, " + nameParts[0] + "!");

// 16
// let fullpay = prompt("tam qiymet daxil edin:");
// let nameParts = fullpay.split(".");
// console.log(nameParts[0] + " manat " + nameParts[1] + " qəpik");

// 17
// let maas = Number(prompt("tam maas:"))
// let netmaas = maas- maas*0.13
// console.log("net gelriniz: "+ netmaas);

// 18
// let surname = prompt("Soyadinizi daxil edin:");
// let name = prompt("Adinizi daxil edin:");
// let fatherName = prompt("Ata adinizi daxil edin:");
// let uname= name[0];
// let ufathername = fatherName[0];
// let total = surname + " " + uname + "." + ufathername + ".";
// console.log(surname + " " + name + " " + fatherName + " - " + total);

// 19
// let value = 10
// let rest = "10"
// console.log(value == 10);
// console.log(value == 20);
// console.log(value < 12);
// console.log(value > 13);
// console.log(value === rest);

// 20
// let person = Number(prompt("yasiniz:"))
// if (person >= 18){
//     alert("Access granted")
// }else{
//     alert("Access denied")
// }


// 21
// let info3 = prompt("3 ikireqemli eded daxil edin. bu sekilde: eded1/eded2/eded3 ")
// let split = info3.split("/")
// let number1 = Number(split[0])
// let number2 = Number(split[1])
// let number3 = Number(split[2])
// if (number1 > number2 && number2 > number3){
//     console.log(number2);
// }
// else if (number1 > number3 && number3 > number2){
//     console.log(number3);
// }
// else if (number3 > number1 && number1 > number2){
//     console.log(number1);
// }
// else if (number3 > number2 && number2 >number1 ){
//     console.log(number2);
// }
// else if(number2 > number1 && number1 > number3){
//     console.log(number1);
// }
// else if(number2 > number3 && number3 > number1){
//     console.log(number3);
// }
// else if(number1==number2 || number2 == number3 || number1==number3){
//     alert("eyni reqemi iki defe daxil ede bilmersiz")
// }else{
//     alert('xeta bas verdi')
// }


// 22
// let year = Number(prompt("il daxil edin:"))
// if (year %4 == 0){
//     console.log(year + " uzun ildir");
// }else{
//     console.log(year +" uzun il deyildir");
// }

// 23
// let yourGender = prompt("cinsiniz: birini secin - m/f")
// if (yourGender == "m"){
//     let gender = "male"
//     console.log(gender);
// }
// else if (yourGender == "f") {
//     let gender = "female"
//     console.log(gender);
// }else{
//     alert("m ve ya f daxil edin")
// }



















