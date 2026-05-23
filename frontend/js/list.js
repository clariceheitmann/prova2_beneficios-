let resposta = document.getElementById('resposta')
let bnt_listar = document.getElementById('bnt_listar')

bnt_listar.addEventListener('click', (e) =>{
    e.preventDefault()

    fetch(`http://localhost:3000/beneficios`)
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `
        <table>
            ${thead()}
            ${tbody(dados)}
        </table>
        `
    })
    .catch((err)=>{
        console.error('Erro ao listar dados!',err)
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

function tbody(dados){
    let tabela = `<tbody>`
    dados.forEach(el => {
        tabela += `
        <tr>
            <td>${el.codBeneficio}</td>
            <td>${el.nome}</td>
            <td>${el.cargo}</td>
            <td>${el.salario}</td>
            <td>${el.horas}</td>
            <td>${el.categoria}</td>
            <td>${el.valorBeneficio}</td>
        </tr>
        `
    })
    tabela += `</tbody>`
    return tabela
}