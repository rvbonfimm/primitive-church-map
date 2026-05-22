export interface Parada {
    id: string;
    nome: string;
    data: string;
    coordenadas: { lat: number; lng: number };
    capitulo: string;
    descricao: string;
}

export interface Viagem {
    titulo: string;
    periodo: string;
    paradas: Parada[];
}

export const generalData = [
    {
        id: 1,
        titulo: "1ª viagem",
        periodo: "46 – 48 d.C.",
        paradas: [
            { id: "1-1", nome: "Antioquia da Síria", data: "46 d.C.", coordenadas: { lat: 36.2021, lng: 36.1601 }, capitulo: "Atos 13:1-3", descricao: "Ponto de partida da primeira grande jornada missionária, onde Barnabé e Saulo são comissionados pela igreja local." },
            { id: "1-2", nome: "Selêucia", data: "46 d.C.", coordenadas: { lat: 36.1182, lng: 35.9229 }, capitulo: "Atos 13:4", descricao: "Porto marítimo próximo a Antioquia de onde eles embarcam em direção à ilha de Chipre." },
            { id: "1-3", nome: "Salamina", data: "46 d.C.", coordenadas: { lat: 35.1840, lng: 33.9036 }, capitulo: "Atos 13:5", descricao: "Chegada a Chipre. Eles começam a pregar a palavra de Deus nas sinagogas dos judeus." },
            { id: "1-4", nome: "Pafos", data: "47 d.C.", coordenadas: { lat: 34.7720, lng: 32.4245 }, capitulo: "Atos 13:6-12", descricao: "Onde confrontam o mago Barjesus e o procônsul Sérgio Paulo se converte à fé cristã." },
            { id: "1-5", nome: "Perge", data: "47 d.C.", coordenadas: { lat: 36.9612, lng: 30.8524 }, capitulo: "Atos 13:13", descricao: "Retorno ao continente (atual Turquia). João Marcos decide deixar a equipe e retorna para Jerusalém." },
            { id: "1-6", nome: "Antioquia da Pisídia", data: "47 d.C.", coordenadas: { lat: 38.2980, lng: 31.1852 }, capitulo: "Atos 13:14-52", descricao: "Paulo realiza um longo discurso na sinagoga. Grande aceitação entre os gentios, mas forte oposição dos líderes locais." },
            { id: "1-7", nome: "Ircônio", data: "47 d.C.", coordenadas: { lat: 37.8713, lng: 32.4846 }, capitulo: "Atos 14:1-7", descricao: "Pregam com grande poder e muitos se convertem, mas a cidade se divide e eles fogem sob ameaça de apedrejamento." },
            { id: "1-8", nome: "Listra", data: "48 d.C.", coordenadas: { lat: 37.5833, lng: 32.4500 }, capitulo: "Atos 14:8-20", descricao: "Paulo cura um homem coxo. A multidão tenta idolatrá-los como deuses gregos, mas depois apedrejam Paulo e o deixam como morto." },
            { id: "1-9", nome: "Derbe", data: "48 d.C.", coordenadas: { lat: 37.3475, lng: 33.2201 }, capitulo: "Atos 14:20-21", descricao: "Pregam o evangelho e fazem muitos discípulos nesta cidade antes de iniciar o caminho de retorno pelas mesmas igrejas." }
        ]
    },
    {
        id: 2,
        titulo: "2ª viagem",
        periodo: "49 – 52 d.C.",
        paradas: [
            { id: "2-1", nome: "Antioquia da Síria", data: "49 d.C.", coordenadas: { lat: 36.2021, lng: 36.1601 }, capitulo: "Atos 15:36", descricao: "Início da segunda viagem, desta vez acompanhado por Silas após uma divergência com Barnabé." },
            { id: "2-2", nome: "Tarso", data: "49 d.C.", coordenadas: { lat: 36.9164, lng: 34.8951 }, capitulo: "Atos 15:41", descricao: "Passagem pela Cilícia fortalecendo as igrejas plantadas anteriormente em sua terra natal." },
            { id: "2-3", nome: "Trôade", data: "50 d.C.", coordenadas: { lat: 39.7523, lng: 26.1652 }, capitulo: "Atos 16:8-10", descricao: "Paulo recebe a visão do 'homem macedônio' rogando por ajuda, direcionando o evangelho para a Europa." },
            { id: "2-4", nome: "Filipos", data: "50 d.C.", coordenadas: { lat: 41.0125, lng: 24.2861 }, capitulo: "Atos 16:11-40", descricao: "Conversão de Lídia e prisão de Paulo e Silas. Um terremoto liberta as cadeias e o carcereiro se converte." },
            { id: "2-5", nome: "Tessalônica", data: "50 d.C.", coordenadas: { lat: 40.6401, lng: 22.9444 }, capitulo: "Atos 17:1-9", descricao: "Pregação na sinagoga por três sábados consecutivos, gerando um alvoroço na cidade provocados pelos opositores." },
            { id: "2-6", nome: "Beréia", data: "51 d.C.", coordenadas: { lat: 40.5224, lng: 22.2045 }, capitulo: "Atos 17:10-14", descricao: "Os judeus locais são descritos como mais nobres, pois examinam diariamente as Escrituras para checar as informações." },
            { id: "2-7", nome: "Atenas", data: "51 d.C.", coordenadas: { lat: 37.9838, lng: 23.7275 }, capitulo: "Atos 17:15-34", descricao: "Discurso célebre no Areópago sobre o Deus Desconhecido perante os filósofos epicureus e estóicos." },
            { id: "2-8", nome: "Corinto", data: "51 – 52 d.C.", coordenadas: { lat: 37.9386, lng: 22.9409 }, capitulo: "Atos 18:1-18", descricao: "Paulo permanece por um ano e meio trabalhando como fabricante de tendas com Áquila e Priscila." },
            { id: "2-9", nome: "Éfeso", data: "52 d.C.", coordenadas: { lat: 37.9412, lng: 27.3419 }, capitulo: "Atos 18:19-21", descricao: "Breve visita estratégica à sinagoga antes de prometer retornar se fosse a vontade divina." }
        ]
    },
    {
        id: 3,
        titulo: "3ª viagem",
        periodo: "53 – 57 d.C.",
        paradas: [
            { id: "3-1", nome: "Antioquia da Síria", data: "53 d.C.", coordenadas: { lat: 36.2021, lng: 36.1601 }, capitulo: "Atos 18:23", descricao: "Início da terceira rodada de viagens percorrendo sucessivamente as regiões da Galácia e Frígia." },
            { id: "3-2", nome: "Éfeso", data: "53 – 56 d.C.", coordenadas: { lat: 37.9412, lng: 27.3419 }, capitulo: "Atos 19", descricao: "Permanência longa de aproximadamente três anos. Ocorre o grande alvoroço dos prateiros liderados por Demétrio." },
            { id: "3-3", nome: "Troas (Trôade)", data: "56 d.C.", coordenadas: { lat: 39.7523, lng: 26.1652 }, capitulo: "Atos 20:6-12", descricao: "O jovem Êutico dorme na janela durante o longo sermão noturno de Paulo, cai do terceiro andar e é restaurado." },
            { id: "3-4", nome: "Mileto", data: "57 d.C.", coordenadas: { lat: 37.5304, lng: 27.2751 }, capitulo: "Atos 20:17-38", descricao: "Reunião de despedida emocionante com os presbíteros de Éfeso, sabendo que não veriam mais o seu rosto." },
            { id: "3-5", nome: "Tiro", data: "57 d.C.", coordenadas: { lat: 33.2708, lng: 35.1963 }, capitulo: "Atos 21:3-6", descricao: "Desembarque na Fenícia. Os discípulos locais, avisados pelo Espírito, rogam para que Paulo não suba a Jerusalém." },
            { id: "3-6", nome: "Cesareia Marítima", data: "57 d.C.", coordenadas: { lat: 32.5002, lng: 34.8924 }, capitulo: "Atos 21:8-14", descricao: "Hospedagem na casa de Filipe, o evangelista. O profeta Ágabo amarra as próprias mãos e pés prevendo a prisão de Paulo." },
            { id: "3-7", nome: "Jerusalém", data: "57 d.C.", coordenadas: { lat: 31.7683, lng: 35.2137 }, capitulo: "Atos 21:15-36", descricao: "Fim da terceira viagem. Paulo é visto no templo, a multidão se revolta e ele é preso pela guarda romana." }
        ]
    }
];