const Beneficio = require('../models/beneficio')

const cadastrar = async(req,res) =>{
    let {nome, cargo, salario, horas, categoria} = req.body
    let valorBeneficio = 0

    if(categoria === 'estagio'){
    valorBeneficio = (horas * 12.50) + (salario * 0.07)
    }else if(categoria === 'pleno'){
    valorBeneficio = (horas * 20.00) + (salario * 0.11)
    }else if(categoria === 'senior'){
    valorBeneficio = (horas * 27.00) + (salario * 0.17)
    }

    const valores = {
        nome,
        cargo,
        salario,
        horas,
        categoria,
        valorBeneficio
    }
    console.log(valores)

    try{
        await Beneficio.create(valores)
        res.status(200).json({message: 'Dados cadastrados com sucesso!',
            valorBeneficio: valorBeneficio
        })
    }catch(err){
        res.status(500).json({message: 'Erro ao cadastrar dados!'})
    }
}

const listar = async(req,res) =>{

    try{
        const beneficios = await Beneficio.findAll()
        res.status(200).json(beneficios)
    }catch(err){
        res.status(500).json({message: 'Erro ao listar dados!'})
    }
}

const consultar = async (req,res) =>{
    const id = req.params.id

    try{
         const dados = await Beneficio.findOne({where: {codBeneficio : id}})
    if(!dados){
        res.status(404).json({message: 'Dados não encontrados!'})
    }else{
        res.status(200).json(dados)
        }
    }catch(err){
        res.status(500).json({message: 'Erro ao consultar dados!'})
    }
}

const apagar = async(req,res) =>{
    const id = req.params.id

    try{
        const dados = await Beneficio.findOne({where: {codBeneficio : id}})
        if(!dados){
            res.status(404).json({message: 'Dados não encontrados!'})
        }else{
            await Beneficio.destroy({where: {codBeneficio : id}})
            res.status(200).json({message: 'Dados excluídos com sucesso!'})
        }
    }catch(err){
        res.status(500).json({message: 'Erro ao excluir dados!'})
    }
}

module.exports = {cadastrar, listar, consultar, apagar}