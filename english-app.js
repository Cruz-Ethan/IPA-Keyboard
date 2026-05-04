const keyboard = document.querySelector('.keyboard')

loadTable()

function loadTable() {
    const table = document.querySelector('.english-table')
    table.innerHTML = getTable()
}


function rewrite() {
    const text = keyboard.value
    keyboard.value = replace(text)
}


function replace(text) {
    let newText = ''
    for(const character of text) {
        if(character in symbols)    newText += symbols[character];
        else                        newText += character
    }
    return newText
}

function getTable() {
    return `
        <div>Letter</div>
        <div>IPA</div>
        ${
            Object.keys(symbols).map(letter => getRow(letter)).join('')
        }
    `
}

function getRow(letter) {
    return `<div>${letter}</div>
            ${getEntry(symbols[letter])}`
}

function getEntry(symbol) {
    return `<div class="entry" onClick="addSymbol(event)">${symbol}</div>`
}

function addSymbol(e) {
    const symbol = e.target.innerHTML
    keyboard.value += symbol
}