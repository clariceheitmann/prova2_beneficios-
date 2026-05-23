let resposta = document.getElementById('resposta')
let bnt_consultar = document.getElementById('bnt_consultar')

bnt_consultar.addEventListener('click', (e) =>{
    e.preventDefault()

    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/beneficio/${id}`)
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `
        <table>
            ${thead()}
            ${tbodyUnico(dados)}
        </table>
        `
    })
    .catch((err)=>{
        console.error('Erro ao consultar dados!',err)
    })
})

function thead(){
    let cabTabela = `
    <thead>
        <tr>
            <th>Código</th>
            <th>Nome do colaborador</th>
            <th>Cargo</th>
            <th>Salário base</th>
            <th>Horas em home office</th>
            <th>Categoria</th>
            <th>Valor do benefício</th>
        </tr>
    </thead>
    `
    return cabTabela
}

function tbodyUnico(dados){
    return `
    <tbody>
        <tr>
            <td>${dados.codBeneficio}</td>
            <td>${dados.nome}</td>
            <td>${dados.cargo}</td>
            <td>${dados.salario}</td>
            <td>${dados.horas}</td>
            <td>${dados.categoria}</td>
            <td>${dados.valorBeneficio}</td>
        </tr>
    </tbody>
    `
}