import dados from "../models/dados.js"
const bruxos = dados.bruxos;

const getAllBruxos = (req, res) => {
    const { nome, casa, nivelMagia, ativo } = req.query;
    let resultado = bruxos;

    // Filtro por nome (busca parcial)
    if (nome) {
        resultado = resultado.filter(bruxo => 
            bruxo.nome.toLowerCase().includes(nome.toLowerCase())
        );
    }

    // Filtro por casa de Hogwarts
    if (casa) {
        resultado = resultado.filter(bruxo => 
            bruxo.casa.toLowerCase() === casa.toLowerCase()
        );
    }

    // Filtro por nível de magia
    if (nivelMagia) {
        resultado = resultado.filter(bruxo => 
            bruxo.nivelMagia.toLowerCase() === nivelMagia.toLowerCase()
        );
    }

    // Filtro por status ativo
    if (ativo !== undefined) {
        resultado = resultado.filter(bruxo => 
            bruxo.ativo === (ativo === 'true')
        );
    }

    res.status(200).json({
        message: "Lista de bruxos convocada com sucesso!",
        total: resultado.length,
        bruxos: resultado
    });
};

const getBruxosById = (req, res) => {
    const { id } = req.params;

   
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    
    const bruxo = bruxos.find(b => b.id === parseInt(id));

    if (!bruxo) {
        return res.status(404).json({
            success: false,
            message: "Nenhum bruxo foi encontrado no Beco Diagonal!"
        });
    }

    res.status(200).json({
        success: true,
        bruxos: bruxo
    });
};

const createBruxo = (req, res) => {
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;
    

    // Validações obrigatórias básicas
    if (!nome || !casa || !anoNascimento) {
        return res.status(400).json({
            success: false,
            message: "Nome, casa e ano de nascimento são obrigatórios!"
        });
    }

    // Gerar novo ID simples
    const novoId = bruxos.length + 1;

    // Criar novo bruxo
    const novoBruxo = {
        id: novoId,
        nome,
        casa,
        anoNascimento: parseInt(anoNascimento),
        especialidade: especialidade || "Em desenvolvimento",
        nivelMagia: nivelMagia || "Iniciante",
        ativo: ativo !== undefined ? ativo : true
    };

    const nomeExiste = bruxos.find(b => b.nome.toLowerCase() === nome.toLowerCase());

    if(nomeExiste){
    res.status(409).json({
        status: 409,
        success: false,
        message:"Já existe um bruxo com esse nome!"
    })
}
    
    bruxos.push(novoBruxo);


res.status(201).json({
    success: true,
    message: "Novo bruxo matriculado em Hogwarts!",
    bruxo: novoBruxo
});

};

const updateBruxo = (req, res) => {
    const { id } = req.params;
    const { nome, casa, anoNascimento, especialidade, nivelMagia, ativo } = req.body;

    // Validar ID
    if (isNaN(id)) { 
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaEditar = parseInt(id);
    
    const bruxoExiste = bruxos.find(b => b.id === idParaEditar);
    if (!bruxoExiste) {
        return res.status(404).json({
            success: false,
            message: `Bruxo com ID ${id} não encontrado para atualização!`
        });
    }

    const bruxosAtualizados = bruxos.map(bruxo => 
        bruxo.id === idParaEditar 
            ? { 
                ...bruxo, 
                ...(nome && { nome }),
                ...(casa && { casa }),
                ...(anoNascimento && { anoNascimento: parseInt(anoNascimento) }),
                ...(especialidade && { especialidade }),
                ...(nivelMagia && { nivelMagia }),
                ...(ativo !== undefined && { ativo })
              }
            : bruxo
    );

    bruxos.splice(0, bruxos.length, ...bruxosAtualizados);

    const bruxoAtualizado = bruxos.find(b => b.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do bruxo ID ${id} atualizados com sucesso!`,
        bruxo: bruxoAtualizado
    });
};

const deleteBruxo = (req, res) => {
    const { id } = req.params;

    // Validar ID
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "ID deve ser um número válido!"
        });
    }

    const idParaApagar = parseInt(id);
    
    const bruxoParaRemover = bruxos.find(b => b.id === idParaApagar);
    if (!bruxoParaRemover) {
        return res.status(404).json({
            success: false,
            message: `Bruxo com ID ${id} não encontrado para remoção!`
        });
    }

    const bruxosFiltrados = bruxos.filter(bruxo => bruxo.id !== idParaApagar);

    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);

    res.status(200).json({
        success: true,
        message: `Bruxo ${bruxoParaRemover.nome} (ID: ${id}) foi removido dos registros de Hogwarts.`,
        bruxoRemovido: bruxoParaRemover
    });
};

export{getAllBruxos, getBruxosById, createBruxo, updateBruxo, deleteBruxo }