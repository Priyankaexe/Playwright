//method 1
/*function palindrome(word){
    let char = word.split("")
    let reversed = ""
    for(let i=char.length-1;i>=0;i--){
        reversed += char[i]
    }
    if(reversed == word){
        console.log("The given word is a palindrome")
    }else{
        console.log("The given word is not a palindrome")
    }
}*/

function method2(word){
    let reversedString = word.split('').reverse().join("")
    let originalString = word.trim().toLowerCase()
   return reversedString === originalString

}

console.log(method2("level"))
console.log(method2("none"))
console.log(method2("tattarrattat"))