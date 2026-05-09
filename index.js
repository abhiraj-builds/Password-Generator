const btn = document.getElementById("genPass")
const newPass = document.getElementById("newPass")
const slider = document.getElementById("range")
const rangeVal = document.getElementById("rangeval")
rangeVal.innerText = slider.value

const upperCase = document.getElementById("capLet")
const lowerCase = document.getElementById("samLet")
const number = document.getElementById("number")
const symbol = document.getElementById("symbol")
const copyBtn = document.getElementById("copyBtn")

slider.addEventListener('input', () => {
    rangeVal.innerText = slider.value
})

btn.addEventListener('click',() => {

    let capitalLetter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let smallLetter = 'abcdefghijklmnopqrstuvwxyz'
    let numberStr = '0123456789'
    let symbolStr = '~!@#$*%^()_-+{}'
    let finalStr = '';

    if(upperCase.checked){
        finalStr += capitalLetter;
    }

    if(lowerCase.checked){
        finalStr += smallLetter;
    }

    if(number.checked){
        finalStr += numberStr;
    }

    if(symbol.checked){
        finalStr += symbolStr;
    }

    if(finalStr === ''){
        alert("Please select atleast one option to generate a password.")
    }
    let latestPass = ''

    for(let i=0; i<slider.value; i++){
        let randNum = Math.floor(Math.random() * finalStr.length)
        latestPass += finalStr[randNum]
        // latestPass += finalStr.charAt(randNum)
    }

    newPass.innerText = `${latestPass}`

})

copyBtn.addEventListener('click' ,() => {
    window.navigator.clipboard.writeText(newPass.innerText)
})