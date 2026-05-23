let resposta = document.getElementById('resposta')
let bnt_cadastrar = document.getElementById('bnt_cadastrar')

bnt_cadastrar.addEventListener('click', (e) =>{
    e.preventDefault()

    const nome = document.getElementById('nome').value
    const cargo = document.getElementById('cargo').value
    const salario = Number(document.getElementById('salario').value)
    const horas = Number(document.getElementById('horas').value)
    const categoria = document.getElementById('categoria').value

    const valores = {
        nome,
        cargo,
        salario,
        horas,
        categoria
    }
    console.log(valores)

    fetch(`http://localhost:3000/beneficio`,{
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `<p> ${dados.message} </p>`
        resposta.innerHTML += `<p> Valor do benefício: ${dados.valorBeneficio} </p>`
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar dados!',err)
    })
})