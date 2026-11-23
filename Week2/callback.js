let browser = 'chrome'
function checkBrowserVersion(callback){
    setTimeout(() => callback(browser),2000)
}

function displayBrowserVersion(browsername){
    console.log(`${browsername} version using callback: 157`)
}

checkBrowserVersion(displayBrowserVersion)