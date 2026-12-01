function agruparSessoes(sessoes = []) {
    const dias = {};

    sessoes.forEach(({ dataHora }) => {
        const [dia, hora] = dataHora.split("T");
        (dias[dia] ??= []).push(hora.slice(0, 5));
    });

    return Object.entries(dias)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([dia, horarios]) => ({ data: `${dia}T00:00:00`, horarios: horarios.sort() }));
}

export function mapearEvento(dto) {
    const datas = (dto.sessoes ?? []).map((sessao) => sessao.dataHora).sort();

    return {
        id: dto.id,
        titulo: dto.nome,
        imagem: dto.imagemCard ?? dto.imagemBanner,
        banner: dto.imagemBanner ?? dto.imagemCard,
        local: dto.local,
        cidade: dto.cidade,
        estado: dto.estado,
        data: datas[0],
        categoria: dto.categoria,
        preco: Number(dto.precoMinimo ?? 0),
        descricao: dto.descricaoCompleta ?? dto.descricaoCurta,
        cor: dto.corTema,
        sessoes: agruparSessoes(dto.sessoes),
    };
}