function anagram(s){
let array = s.split(' ')
let lastWord = array[array.length - 1]
let lengthLastWord = lastWord.length
console.log(`The last word is ${lastWord} and length is ${lengthLastWord}`)

let i = ' fly me to the moon '
let trimmedString = i.trim().split(' ')
let lastWord2 = trimmedString[trimmedString.length - 1]
let lengthLastWord2 = lastWord2.length
console.log(`Trimmed part: The last word is ${lastWord2} and length ${lengthLastWord2}`)
}

function anagram2(word1,word2){
    let trimmedword1 = word1.toLowerCase().trim().split("").sort().join()
    let trimmedword2 = word2.toLowerCase().trim().split("").sort().join()
    if(trimmedword1 === trimmedword2){
        return true
    }else{
        return false
    }
}

anagram(`Hola amiga senorita`)
console.log(anagram2(`cool`,`look`))
console.log(anagram2('listen','silent'))
