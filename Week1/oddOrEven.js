//method1
function oddorEven(num){
    if(num%2==0){
        return true
    }else{
        return false  
  }
}

console.log(` The number is even : ${oddorEven(53)}`)

//method 2
function method2(num1){
    if(num1%2==0){
        console.log(`${num1} is a even number`)
    } else {
        console.log(`${num1} is not a even number`)
    }
}

method2(13423245)