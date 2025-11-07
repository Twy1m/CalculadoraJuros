

function calcDepositosRegulares(){
    let res = document.getElementById('res')
    
    let Nmeses = Number(document.getElementById('N1').value)
    let Jmensal = Number(document.getElementById('I1').value)
    let Dregular = Number(document.getElementById('P1').value)
    let total = 0
    
    total = (1+Jmensal)*(((((1+Jmensal)**Nmeses))-1)/Jmensal)*Dregular
    
    res.innerHTML = ``
    res.innerHTML += `O resultado é ${total.toFixed(2)}`
}

function calcValorFuturo(){
    let res = document.getElementById('res')
    
    let Nmeses = Number(document.getElementById('N2').value)
    let Jmensal = Number(document.getElementById('I2').value)
    let CapitalAt = Number(document.getElementById('Q2').value)
    
    total = ((1+Jmensal)**Nmeses)*CapitalAt
    
    res.innerHTML = ``
    res.innerHTML += `O resultado é ${total.toFixed(2)}`
}

function calcFinanciamento(){
    let res = document.getElementById('res')

    let Nmeses = Number(document.getElementById('N3').value)
    let Jmensal = Number(document.getElementById('I3').value)
    let parcelas = Number(document.getElementById('P3').value)


    total = (((1-(1+Jmensal)**-Nmeses))/Jmensal)*parcelas

    res.innerHTML = ``
    res.innerHTML += `O resultado é ${total.toFixed(2)}`
}
