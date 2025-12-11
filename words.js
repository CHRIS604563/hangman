const wordList = [
    {
        word: "violão",
        hint: "Um instrumento musical com cordas."
    },
    {
        word: "oxigênio",
        hint: "Um gás incolor e inodoro essencial para a vida."
    },
    {
        word: "montanha",
        hint: "Uma grande elevação natural da superfície da Terra."
    },
    {
        word: "pintura",
        hint: "Uma forma de arte que usa cores em uma superfície para criar imagens ou expressões."
    },
    {
        word: "astronomia",
        hint: "O estudo científico de corpos e fenômenos celestes."
    },
    {
        word: "futebol",
        hint: "Um esporte popular jogado com uma bola esférica."
    },
    {
        word: "chocolate",
        hint: "Um doce feito a partir do cacau."
    },
    {
        word: "borboleta",
        hint: "Um inseto com asas coloridas e corpo delicado."
    },
    {
        word: "história",
        hint: "O estudo de eventos passados e da civilização humana."
    },
    {
        word: "pizza",
        hint: "Um prato salgado com base redonda e achatada coberta com ingredientes variados."
    },
    {
        word: "jazz",
        hint: "Um gênero musical caracterizado pela improvisação e sincopação."
    },
    {
        word: "câmera",
        hint: "Um dispositivo usado para capturar e gravar imagens ou vídeos."
    },
    {
        word: "diamante",
        hint: "Uma pedra preciosa conhecida por seu brilho e dureza."
    },
    {
        word: "aventura",
        hint: "Uma experiência emocionante ou ousada."
    },
    {
        word: "ciência",
        hint: "O estudo sistemático da estrutura e do comportamento do mundo físico e natural."
    },
    {
        word: "bicicleta",
        hint: "Um veículo movido por força humana com duas rodas."
    },
    {
        word: "pôr do sol",
        hint: "O desaparecimento diário do sol abaixo do horizonte."
    },
    {
        word: "café",
        hint: "Uma bebida popular feita a partir de grãos torrados de café."
    },
    {
        word: "dança",
        hint: "Movimento rítmico do corpo, geralmente acompanhado por música."
    },
    {
        word: "galáxia",
        hint: "Um vasto sistema de estrelas, gás e poeira mantidos juntos pela gravidade."
    },
    {
        word: "orquestra",
        hint: "Um grande conjunto de músicos tocando diversos instrumentos."
    },
    {
        word: "vulcão",
        hint: "Uma montanha com uma abertura por onde saem lava e gases."
    },
    {
        word: "romance",
        hint: "Uma obra de ficção longa, geralmente com enredo e personagens complexos."
    },
    {
        word: "escultura",
        hint: "Uma forma de arte tridimensional criada moldando ou combinando materiais."
    },
    {
        word: "sinfonia",
        hint: "Uma composição musical longa para orquestra, geralmente em vários movimentos."
    },
    {
        word: "arquitetura",
        hint: "A arte e a ciência de projetar e construir edifícios."
    },
    {
        word: "balé",
        hint: "Uma forma de dança clássica caracterizada por movimentos graciosos e precisos."
    },
    {
        word: "astronauta",
        hint: "Uma pessoa treinada para viajar e trabalhar no espaço."
    },
    {
        word: "cachoeira",
        hint: "Uma queda d’água natural que despenca de uma altura."
    },
    {
        word: "tecnologia",
        hint: "A aplicação do conhecimento científico para fins práticos."
    },
    {
        word: "arco-íris",
        hint: "Um fenômeno causado pela refração e dispersão da luz."
    },
    {
        word: "universo",
        hint: "Todo o espaço, tempo e matéria existentes como um todo."
    },
    {
        word: "piano",
        hint: "Um instrumento musical tocado ao pressionar teclas que acionam martelos contra cordas."
    },
    {
        word: "férias",
        hint: "Um período dedicado ao descanso, lazer ou viagem."
    },
    {
        word: "floresta tropical",
        hint: "Uma floresta densa caracterizada por alta pluviosidade e biodiversidade."
    },
    {
        word: "teatro",
        hint: "Um local onde são apresentadas peças, filmes ou outras performances."
    },
    {
        word: "telefone",
        hint: "Um dispositivo usado para transmitir som a longas distâncias."
    },
    {
        word: "língua",
        hint: "Um sistema de comunicação composto por palavras, gestos e regras."
    },
    {
        word: "deserto",
        hint: "Uma região árida com pouca ou nenhuma precipitação."
    },
    {
        word: "girassol",
        hint: "Uma planta alta com uma grande flor amarela."
    },
    {
        word: "fantasia",
        hint: "Um gênero de ficção imaginativa com elementos mágicos ou sobrenaturais."
    },
    {
        word: "telescópio",
        hint: "Um instrumento óptico usado para observar objetos distantes no espaço."
    },
    {
        word: "brisa",
        hint: "Um vento leve e agradável."
    },
    {
        word: "oásis",
        hint: "Um ponto fértil no deserto onde há água."
    },
    {
        word: "fotografia",
        hint: "A arte ou prática de criar imagens por meio da luz."
    },
    {
        word: "safári",
        hint: "Uma expedição para observar animais selvagens em seu habitat natural."
    },
    {
        word: "planeta",
        hint: "Um corpo celeste que orbita uma estrela e não emite luz própria."
    },
    {
        word: "rio",
        hint: "Um grande curso natural de água que flui até o mar, lago ou outro rio."
    },
    {
        word: "tropical",
        hint: "Relativo à região entre os trópicos de Câncer e Capricórnio."
    },
    {
        word: "misterioso",
        hint: "Difícil ou impossível de compreender ou explicar."
    },
    {
        word: "enigma",
        hint: "Algo que é misterioso, difícil de entender ou explicar."
    },
    {
        word: "paradoxo",
        hint: "Uma afirmação ou situação que se contradiz ou desafia a lógica."
    },
    {
        word: "quebra-cabeça",
        hint: "Um jogo ou problema criado para testar raciocínio ou conhecimento."
    },
    {
        word: "sussurro",
        hint: "Falar em voz muito baixa, de forma suave ou secreta."
    },
    {
        word: "sombra",
        hint: "Área escura formada pela obstrução da luz por um objeto."
    },
    {
        word: "segredo",
        hint: "Algo mantido oculto ou desconhecido pelos outros."
    },
    {
        word: "curiosidade",
        hint: "Um forte desejo de saber ou aprender algo."
    },
    {
        word: "imprevisível",
        hint: "Algo que não pode ser previsto com antecedência."
    },
    {
        word: "obfuscar",
        hint: "Tornar algo confuso ou difícil de entender."
    },
    {
        word: "revelar",
        hint: "Tornar conhecido algo que estava oculto ou secreto."
    },
    {
        word: "ilusão",
        hint: "Uma falsa percepção ou impressão; algo que engana os sentidos."
    },
    {
        word: "luz da lua",
        hint: "A claridade emitida pela lua."
    },
    {
        word: "vibrante",
        hint: "Cheio de energia, brilho e vida."
    },
    {
        word: "nostalgia",
        hint: "Uma saudade ou afeto pelo passado."
    },
    {
        word: "brilhante",
        hint: "Excepcionalmente talentoso, inteligente ou impressionante."
    },
];
