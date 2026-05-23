let resposta = document.getElementById('resposta')
let bnt_apagar = document.getElementById('bnt_apagar')

bnt_apagar.addEventListener('click', (e) =>{
    e.preventDefault()

    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/beneficio/${id}`,{
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += `<p> ${dados.message} </p>`

        document.querySelector('form').reset()
    })
    .catch((err)=>{
        console.error('Erro ao excluir dados!',err)
    })
})

