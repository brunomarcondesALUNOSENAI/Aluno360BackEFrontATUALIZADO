import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Alunos.css'

function CadastroPessoa() {

    const navigate = useNavigate()

    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [idade, setIdade] = useState('')
    const [telefone, setTelefone] = useState('')

    async function salvarPessoa(e: React.FormEvent) {
        e.preventDefault()

        const pessoa = {
            nome,
            cpf,
            idade: Number(idade),
            telefone
        }

        try {

            await axios.post(
                'http://localhost:8080/pessoa',
                pessoa
            )

            alert('Pessoa cadastrada com sucesso!')

            navigate('/consultapessoa')

        } catch (error) {

            console.error(error)
            alert('Erro ao cadastrar pessoa.')

        }
    }

    return (
        <div className="container">

            <h1>Cadastro de Pessoa</h1>

            <form onSubmit={salvarPessoa}>

                <input
                    type="text"
                    placeholder="Nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="CPF"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Idade"
                    value={idade}
                    onChange={(e) => setIdade(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Telefone"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    required
                />

                <button type="submit">
                    Cadastrar Pessoa
                </button>

            </form>

        </div>
    )
}

export default CadastroPessoa