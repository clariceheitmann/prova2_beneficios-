const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
const beneficioController = require('./controller/beneficio.controller')
const hostname = 'localhost'
const PORT = 3000

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

app.post('/beneficio', beneficioController.cadastrar)
app.get('/beneficios', beneficioController.listar)
app.get('/beneficio/:id', beneficioController.consultar)
app.delete('/beneficio/:id', beneficioController.apagar)


app.get('/', (req,res) =>{
    res.status(200).json({message: 'Aplicação rodando!'})
})

conn.sync()
    .then(() =>{
        app.listen(PORT, hostname, ()=>{
            console.log(`Aplicação rodando em: http:// ${hostname} : ${PORT}`)
        })
    })
    .catch((err)=>{
        console.error('Erro ao se conectar com o banco de dados!')
    })
