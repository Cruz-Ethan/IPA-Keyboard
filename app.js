const keyboard = document.querySelector('.keyboard')

const tableColumns = 8

loadTable()

function loadTable() {
    const table = document.querySelector('.table')
    table.innerHTML = getTable()
}

function rewrite() {
    const text = keyboard.value
    if(text.length < 2) return

    const index = text[text.length - 1] - 1
    if(isNaN(index) || index === -1) return

    const letter = text[text.length - 2]
    const row = symbols.find(match => match.letter === letter)
    if(!row) return

    const symbol = row.IPASymbols[index]
    if(symbol) keyboard.value = text.substring(0, text.length-2) + symbol
}

function getTable() {
    return `
        <div>Letter</div>
        ${
            Array.from(
                { length: tableColumns },
                (_, index) => `<div>${index + 1}</div>`
            ).join('')
        }
        ${
            symbols.map(row => getRow(row)).join('')
        }
    `
}

function getRow({letter, IPASymbols}) {
    return `<div>${letter}</div>`
                + Array.from(
                    { length: tableColumns },
                    (_, index) => getEntry(IPASymbols, index)
                ).join('')
}

function getEntry(IPASymbols, index) {
    const symbol = getSymbol(IPASymbols, index)
    return `<div class="entry" onClick="addSymbol(event)">${symbol}</div>`
}

function getSymbol(IPASymbols, index) {
    return IPASymbols[index] ? IPASymbols[index] : ''
}

function addSymbol(e) {
    const symbol = e.target.innerHTML
    keyboard.value += symbol
}