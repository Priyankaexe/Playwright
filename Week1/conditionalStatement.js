const { run } = require("node:test");

function launchBrowser(browsername){
    if(browsername == 'chrome'){
        console.log('browsername is chrome')
    } else {
        console.log(`browsername is not chrome`)
    }
}

function runTests(testtype){
    switch(testtype){
        case "Sanity":
            console.log(`Test type is Sanity`)
            break;
        case "Regression":
            console.log(`Test type is regression`)
            break;
        case "Smoke":
            console.log(`Test type is Smoke`)
            break;
        default:
            console.log("Not a test")
    }
}

launchBrowser("chrome")
runTests("Unit")