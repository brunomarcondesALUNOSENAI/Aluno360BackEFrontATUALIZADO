import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroTarefas() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [titulo, setTitulo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [materia, setMateria] = useState('')
    const [dataEntrega, setDataEntrega] = useState('')
    const [prioridade, setPrioridade] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarTarefaPorId()
        }
    }, [id])

    async function buscarTarefaPorId() {
        const response = await axios.get(
            `http://localhost:8080/tarefas/${id}`
        )

        setTitulo(response.data.titulo)
        setDescricao(String(response.data.descricao))
        setMateria(response.data.materia)
        setDataEntrega(response.data.dataEntrega)
        setPrioridade(response.data.prioridade)
        setStatus(response.data.status)
    }

    async function salvarTarefa() {

        const tarefa = {
            titulo,
            descricao,
            materia,
            dataEntrega,
            prioridade,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/tarefas/${id}`,
                tarefa
            )

            alert('Tarefa atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/tarefas',
                tarefa
            )

            alert('Tarefa cadastrada com sucesso!')
        }

        navigate('/tarefas/consulta')
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Tarefa' : 'Cadastro de Tarefa'}
                        </h1>

                        <p>
                            Preencha os dados do aluno abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/tarefas/consulta')}
                    >
                        Consultar tarefas
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo tarefas'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Titulo da tarefa"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="descricao"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="materia"
                            value={materia}
                            onChange={(e) => setMateria(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Data Entrega"
                            value={dataEntrega}
                            onChange={(e) => setDataEntrega(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="prioridade"
                            value={prioridade}
                            onChange={(e) => setPrioridade(e.target.value)}
                        />

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativa</option>
                            <option value="Inativo">Inativa</option>
                            <option value="Transferido">Transferida</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarTarefa}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar tarefa'}
                        </button>

                        <button
                            className="alunos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CadastroTarefas