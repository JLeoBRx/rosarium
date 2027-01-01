/*
 * Rosarium — meditações de cada mistério.
 * Por mistério: intencao (oração de abertura) e pontos (10 perguntas de reflexão).
 * A ordem dos mistérios é a mesma de CONJUNTOS em dados.js.
 */
const MEDITACOES = {
  gozosos: [
    {
      intencao: "Peço que minha vontade seja inteiramente una à vontade de Maria. Que eu submeta minha vontade, renuncie às minhas inclinações próprias e encontre nela a unidade de vontade com Deus. Que aprenda a dizer meu Fiat, mesmo quando não compreendo os desígnios divinos.",
      pontos: [
        "Minha vontade está verdadeiramente submetida à vontade de Deus?",
        "Sou capaz de dizer Fiat mesmo quando não compreendo os desígnios divinos?",
        "O que ainda resisto em entregar a Deus?",
        "Procuro a vontade de Deus ou espero que Deus confirme a minha?",
        "Estou disposto a perder meus próprios planos para acolher os planos divinos?",
        "Minha obediência depende das consolações que recebo?",
        "Consigo permanecer disponível quando Deus me pede aquilo que não desejo?",
        "Maria encontra em mim uma vontade dócil ou uma vontade que constantemente lhe resiste?",
        "Tenho procurado morrer para minha vontade própria?",
        "Se Maria dispusesse inteiramente de mim, encontraria alguma resistência?"
      ]
    },
    {
      intencao: "Peço sede e fome de caridade. Que Maria me conceda disposição para ir ao encontro daqueles que precisam, que sofrem e que necessitam de auxílio. Que eu não permaneça fechado em mim mesmo, mas aprenda com ela a levar Cristo aos outros.",
      pontos: [
        "Minha caridade tem pressa em socorrer ou sempre encontra desculpas?",
        "Consigo reconhecer Cristo nas necessidades daqueles que me cercam?",
        "Tenho amado concretamente ou apenas desejado amar?",
        "Minha presença leva Cristo aos outros?",
        "Sou capaz de interromper meus próprios interesses para servir alguém?",
        "Procuro os necessitados ou espero que eles venham até mim?",
        "Minha caridade é silenciosa ou precisa ser reconhecida?",
        "Consigo servir sem esperar gratidão?",
        "Meu coração se comove verdadeiramente diante do sofrimento alheio?",
        "Quando alguém encontra comigo, encontra um pouco da caridade de Maria?"
      ]
    },
    {
      intencao: "Assim como Maria formou Cristo em seu ventre, peço que me forme para Cristo. Que me eduque, me corrija, me ensine suas virtudes e trabalhe em minha alma até que Jesus seja formado em mim. Que eu seja dócil às suas mãos maternas.",
      pontos: [
        "Tenho permitido que Maria forme Cristo em minha alma?",
        "O que em mim ainda precisa ser corrigido para que Jesus cresça?",
        "Sou dócil às correções ou me justifico diante delas?",
        "Tenho oferecido a Cristo uma morada digna ou um coração ocupado por tantas coisas?",
        "Aceito a pequenez e a simplicidade que acompanham o nascimento de Jesus?",
        "Estou disposto a ser formado lentamente, sem exigir resultados imediatos?",
        "Que atitudes minhas ainda não se parecem com as de Cristo?",
        "Tenho acolhido Jesus como Ele se apresenta ou apenas como gostaria que Ele fosse?",
        "Maria encontra espaço para trabalhar em minha alma?",
        "O que precisa nascer em mim para que Cristo seja mais visível?"
      ]
    },
    {
      intencao: "Assim como Maria levou Jesus ao Templo e o apresentou ao Pai, peço que me conduza ao Templo que é Cristo. Que me apresente a Ele como seu escravo de amor, oferecendo-me inteiramente, sem reservas, para que pertença a Jesus por suas mãos.",
      pontos: [
        "Tenho me oferecido inteiramente a Deus ou ainda reservo algo para mim?",
        "O que ainda não coloquei sobre o altar?",
        "Estou disposto a pertencer a Deus sem condições?",
        "Minha consagração é uma realidade vivida ou apenas uma intenção pronunciada?",
        "Aceito que Maria apresente também minhas limitações e misérias ao Senhor?",
        "Tenho consciência de que minha vida não me pertence?",
        "Estou disposto a ser instrumento nas mãos de Maria?",
        "Consigo acolher os desígnios de Deus mesmo quando atravessam minhas expectativas?",
        "O que significa, concretamente, ser uma oferta agradável a Deus?",
        "Quando Deus olha para mim, encontra alguém que se entregou ou alguém que ainda se reserva?"
      ]
    },
    {
      intencao: "Peço que Maria me conceda a graça de nunca cessar de encontrar Jesus na Santa Igreja, na Sagrada Comunhão, nas orações e nela mesma. Que, mesmo nas noites de aridez e nas ocasiões em que parecer distante, eu nunca deixe de procurá-lo e permanecer junto dele.",
      pontos: [
        "Onde tenho procurado Jesus quando parece que o perdi?",
        "Reconheço sua presença na Santa Igreja?",
        "Tenho buscado Cristo na Eucaristia com verdadeiro desejo?",
        "Minha oração é encontro ou apenas cumprimento de uma obrigação?",
        "Sou perseverante na busca de Deus quando não sinto sua presença?",
        "Tenho permitido que minhas distrações me afastem da contemplação?",
        "Maria me ensina a procurar Jesus ou tenho procurado outras consolações?",
        "Sou capaz de abandonar tudo para reencontrar aquele que é meu único bem?",
        "Tenho permanecido onde Cristo deseja ser encontrado?",
        "Se Jesus me perguntasse por que o procuro, qual seria minha resposta?"
      ]
    }
  ],

  luminosos: [
    {
      intencao: "Peço que Maria me preserve dos pecados mortais e veniais, especialmente daqueles que nascem da impulsividade, das minhas imperfeições e daqueles que não consigo enxergar. Que me alcance vigilância, discernimento, contrição e verdadeira disposição para a purificação.",
      pontos: [
        "Tenho vivido como filho de Deus ou ainda me comporto como escravo do pecado?",
        "O que em mim ainda precisa ser purificado?",
        "Tenho combatido somente os pecados que reconheço ou também minhas más inclinações?",
        "Quais pecados podem estar escondidos sob a aparência de virtudes?",
        "Tenho vigilância sobre minhas pequenas infidelidades?",
        "Minha impulsividade tem governado minhas palavras e ações?",
        "Procuro evitar as ocasiões de pecado ou brinco perigosamente com elas?",
        "Tenho verdadeira contrição ou apenas desgosto pelas consequências dos meus erros?",
        "Permito que o Espírito Santo revele aquilo que não consigo enxergar em mim?",
        "Minha vida corresponde à dignidade de alguém que pertence a Deus?"
      ]
    },
    {
      intencao: "Peço a graça de fazer tudo nela, com ela, por ela e para ela. Que eu siga seu pedido e faça tudo aquilo que Jesus me pedir. Que Maria disponha de minhas ações, intenções e disposições, para que nada faça senão por amor a Deus.",
      pontos: [
        "Tenho feito tudo aquilo que Jesus me pede?",
        "Reconheço a voz de Maria quando me diz: fazei tudo o que Ele vos disser?",
        "Tenho confiado na intercessão de Maria mesmo quando não vejo resultados?",
        "Minha vida está inteiramente disponível para os desígnios de Deus?",
        "Procuro fazer tudo por Maria ou ainda ajo predominantemente por mim?",
        "Minha obediência é imediata ou precisa ser constantemente convencida?",
        "Tenho colocado minhas necessidades nas mãos de Maria?",
        "Consigo servir a Deus mesmo quando não compreendo o sentido daquilo que faço?",
        "Estou disposto a encher as talhas, mesmo sem saber quando virá o vinho?",
        "Minhas ações cotidianas são realizadas com Maria, por Maria, em Maria e para Maria?"
      ]
    },
    {
      intencao: "Peço que a Palavra de seu Filho me conforme, me molde, me incomode e inspire meu agir. Que Maria me ensine a acolher verdadeiramente o Evangelho, sem resistências, justificativas ou seletividade, e que a Palavra produza frutos concretos em minha vida.",
      pontos: [
        "Permito que a Palavra de Cristo contradiga minhas convicções?",
        "Quais palavras de Jesus ainda me incomodam porque não quero obedecer?",
        "Tenho escutado a Palavra para me converter ou apenas para adquirir conhecimento?",
        "Minha vida está sendo moldada pelo Evangelho ou pelo espírito do mundo?",
        "Sou capaz de abandonar uma atitude quando reconheço que ela não agrada a Deus?",
        "Tenho acolhido as correções da Palavra sem procurar justificativas?",
        "Quais ensinamentos de Cristo ainda não se tornaram atitudes concretas em mim?",
        "Minha língua anuncia aquilo que meu coração realmente vive?",
        "Tenho permitido que a Palavra desmonte minhas falsas seguranças?",
        "Se o Evangelho fosse a única medida de minhas decisões, o que precisaria mudar hoje?"
      ]
    },
    {
      intencao: "Peço que Maria me conduza à união plena com seu Filho, a ponto de ser inteiramente transfigurado nele. Que eu já não viva para mim, mas que Cristo viva em mim. Que toda minha existência seja transformada à sua imagem e que nada em mim permaneça alheio à sua santidade.",
      pontos: [
        "Desejo verdadeiramente ser transformado em Cristo?",
        "O que ainda pertence ao velho homem em mim?",
        "Tenho buscado a santidade ou apenas uma vida espiritualmente confortável?",
        "Estou disposto a deixar que Cristo transforme até minhas disposições mais profundas?",
        "Minha oração me conduz a uma maior semelhança com Jesus?",
        "Tenho descido do monte levando comigo a luz de Cristo?",
        "Minha vida manifesta algo da beleza e da santidade do Senhor?",
        "Estou disposto a perder minha antiga identidade para viver a identidade de Cristo?",
        "Quais aspectos meus ainda resistem à ação transformadora do Espírito Santo?",
        "Posso dizer com verdade: já não sou eu que vivo, mas Cristo vive em mim?"
      ]
    },
    {
      intencao: "Peço que Maria me conserve sempre em plena comunhão com Jesus, com o Pai e com o Espírito Santo. Que me mantenha em comunhão com ela, com os santos e anjos e com toda a Santa Igreja. Que minha vida seja inteiramente eucarística, unida à entrega de Cristo.",
      pontos: [
        "Tenho desejado receber Jesus ou apenas me acostumado a recebê-lo?",
        "Minha alma se prepara verdadeiramente para a Comunhão?",
        "Tenho correspondido ao amor daquele que se entrega inteiramente a mim?",
        "Sou capaz de me oferecer a Cristo como Ele se oferece a mim?",
        "Minha comunhão eucarística produz uma vida mais conforme à dele?",
        "Tenho procurado permanecer unido à Igreja, mesmo quando isso exige sacrifícios?",
        "Reconheço no Corpo de Cristo a comunhão que me une aos irmãos?",
        "Tenho cultivado uma amizade verdadeira com o Espírito Santo?",
        "Minha vida se torna ação de graças depois de receber a Eucaristia?",
        "Desejo uma comunhão tão profunda com Cristo que nada me queira separar dele?"
      ]
    }
  ],

  dolorosos: [
    {
      intencao: "Peço que todo meu coração tenha um único apego: Jesus. Que nada mais ocupe meu coração senão Ele ou aquilo que nele encontra seu lugar. Que eu ame Maria, os santos e a Igreja nele, e que Maria purifique meus apegos, afetos e intenções, ordenando-os inteiramente a Cristo.",
      pontos: [
        "O que ainda ocupa em meu coração o lugar que pertence somente a Deus?",
        "Amo alguma criatura mais do que deveria?",
        "Tenho amado as coisas em Deus ou procurado Deus nas coisas?",
        "Quais apegos disfarçados de virtude ainda me prendem?",
        "Consigo dizer não aos meus desejos quando eles contrariam a vontade divina?",
        "Minha entrega permanece firme quando chega a angústia?",
        "Tenho procurado fugir das provações que poderiam me santificar?",
        "Quais intenções minhas precisam ser purificadas?",
        "Sou capaz de dizer: não se faça a minha vontade, mas a tua?",
        "Se Deus me pedisse hoje aquilo a que mais estou apegado, conseguiria entregar?"
      ]
    },
    {
      intencao: "Peço que Maria me conduza à pureza integral: no olhar, no pensar, no falar e no agir. Que purifique minhas intenções, desejos, pensamentos e afetos. Que nada em mim seja ocasião de pecado, mas que meu corpo, minha mente e minha alma pertençam inteiramente a Deus.",
      pontos: [
        "Meus olhos procuram aquilo que conduz à santidade?",
        "Tenho permitido que pensamentos impuros permaneçam em minha mente?",
        "Minha língua é instrumento de caridade ou ocasião de pecado?",
        "Tenho domínio sobre meus impulsos e desejos?",
        "Procuro mortificar aquilo que me conduz ao pecado?",
        "Minhas intenções são puras mesmo quando minhas ações parecem boas?",
        "Tenho alimentado curiosidades que não convêm à minha alma?",
        "Sou senhor dos meus sentidos ou escravo deles?",
        "Tenho cuidado da pureza do coração ou apenas das aparências exteriores?",
        "Que feridas de Jesus ainda não me ensinaram a rejeitar o pecado?"
      ]
    },
    {
      intencao: "Peço que Maria me conceda um coração humilde e simples. Que eu nunca perca de vista minha miséria e minha pequenez, que não me envaideça com minhas virtudes, conhecimentos ou obras e que reconheça sempre que todo bem procede da graça de Deus.",
      pontos: [
        "Tenho necessidade de ser admirado pelos outros?",
        "O que acontece em meu coração quando sou corrigido ou humilhado?",
        "Procuro reconhecimento até mesmo nas minhas práticas espirituais?",
        "Tenho consciência de minha miséria sem perder a confiança na misericórdia?",
        "Sou capaz de aceitar que os outros não reconheçam minhas boas intenções?",
        "Minha humildade é verdadeira ou apenas uma imagem que desejo transmitir?",
        "Tenho me comparado aos outros para me considerar superior?",
        "Consigo permanecer pequeno mesmo quando recebo elogios?",
        "Aceito ser desconhecido e esquecido quando isso agrada a Deus?",
        "Se me retirassem todas as honras, ainda encontraria minha alegria em Cristo?"
      ]
    },
    {
      intencao: "Peço que Maria me ensine a acolher e amar as cruzes que me forem enviadas. Que conte com ela como Jesus contou com o auxílio de Simão Cireneu. Que eu não tire os olhos da santidade a cada passo que der neste desterro, permanecendo fiel mesmo nas dificuldades e provações.",
      pontos: [
        "Tenho acolhido minhas cruzes ou passado a vida tentando escapar delas?",
        "Sou capaz de amar a vontade de Deus quando ela se manifesta pelo sofrimento?",
        "Procuro Maria quando a cruz se torna pesada?",
        "Tenho permitido que Cristo me ensine a carregar a cruz?",
        "Sou fiel à santidade também nas pequenas contrariedades?",
        "Minhas dificuldades me aproximam de Deus ou me tornam ressentido?",
        "Tenho oferecido meus sofrimentos pela salvação das almas?",
        "Sou capaz de ajudar a carregar a cruz de alguém?",
        "Continuo caminhando quando desaparecem as consolações?",
        "A cada passo que dou neste desterro, estou caminhando em direção à santidade?"
      ]
    },
    {
      intencao: "Peço que eu morra para todo obstáculo, apego ou ocasião que me afaste ou impeça de me entregar totalmente a Cristo por meio de Maria. Que morra para mim mesmo, para minhas vontades desordenadas e para tudo aquilo que não pertence a Deus, vivendo somente para Ele.",
      pontos: [
        "O que ainda precisa morrer em mim para que Cristo viva plenamente?",
        "Tenho medo de perder alguma coisa por amor a Deus?",
        "Quais ocasiões me afastam da entrega total a Cristo?",
        "Estou disposto a renunciar até mesmo às minhas vontades legítimas quando Deus me pede?",
        "Tenho crucificado meus desejos desordenados?",
        "Minha consagração a Maria alcança também aquilo que mais me custa entregar?",
        "Sou capaz de permanecer aos pés da cruz sem fugir do sofrimento?",
        "Tenho amado a Cristo mais do que minha própria vida?",
        "Se tivesse de escolher entre Cristo e qualquer criatura, escolheria Cristo?",
        "O que ainda me impede de morrer inteiramente para mim e viver somente para Ele?"
      ]
    }
  ],

  gloriosos: [
    {
      intencao: "Peço que eu tenha a disposição de tudo sofrer ou perder em prol da eternidade. Que prefira padecer a colocar-me na ocasião de perder a Cristo e a eternidade. Que meu amor por Ele seja maior que qualquer temor, apego ou bem passageiro.",
      pontos: [
        "Vivo como alguém que realmente acredita na eternidade?",
        "O que estou disposto a perder para não perder Cristo?",
        "Tenho preferido as consolações passageiras aos bens eternos?",
        "Minha esperança está depositada em Deus ou nas circunstâncias?",
        "Tenho medo de sofrer mais do que medo de pecar?",
        "Sou capaz de abandonar uma ocasião de pecado mesmo que isso me custe muito?",
        "Minhas escolhas revelam que espero a ressurreição?",
        "Tenho vivido para a eternidade ou apenas para os dias que passam?",
        "O que ainda pertence à morte e precisa ressuscitar em Cristo?",
        "Se hoje fosse meu último dia, encontraria minha alma preparada para a eternidade?"
      ]
    },
    {
      intencao: "Peço que Maria eleve minhas orações e meu amor a Jesus, mas antes os purifique, mergulhando-os nela. Que minhas orações, intenções e afetos sejam apresentados por suas mãos maternas, livres das imperfeições que os tornam menos agradáveis a Deus.",
      pontos: [
        "Para onde se elevam meus pensamentos quando estou livre das preocupações?",
        "Tenho buscado as coisas do alto ou me deixado absorver pelas coisas passageiras?",
        "Minhas orações são oferecidas com amor ou permanecem presas às minhas imperfeições?",
        "Tenho confiado a Maria a purificação das minhas intenções?",
        "Consigo elevar a Deus até mesmo as pequenas ações cotidianas?",
        "Minha esperança está verdadeiramente no Céu?",
        "Tenho vivido como peregrino ou como alguém que deseja estabelecer aqui sua morada definitiva?",
        "Procuro aproximar os outros de Deus?",
        "Tenho permitido que Maria eleve meu coração até Cristo?",
        "Tudo aquilo que faço me aproxima da pátria celeste?"
      ]
    },
    {
      intencao: "Peço que o Espírito Santo me mergulhe inteiramente em Cristo, a ponto de ser derretido e transformado pela graça. Que Maria remova minhas impurezas e imperfeições e, depois de purificado, me derrame no seu molde de santidade, formando em mim a imagem de seu Filho.",
      pontos: [
        "Tenho me deixado conduzir pelo Espírito Santo ou pelas minhas inclinações?",
        "Quais impurezas ainda impedem que eu seja inteiramente de Deus?",
        "Estou disposto a ser desfeito e refeito pela graça?",
        "Minha alma está verdadeiramente disponível para a ação do Espírito?",
        "Tenho permitido que Maria me forme segundo a imagem de Cristo?",
        "O que ainda precisa ser retirado para que eu me torne mais semelhante a ela?",
        "Tenho resistido às inspirações divinas por comodidade ou medo?",
        "Minha vida manifesta os frutos do Espírito Santo?",
        "Desejo receber a santidade sem aceitar o processo de purificação?",
        "Estou disposto a ser moldado por Maria até que em mim se forme perfeitamente Jesus Cristo?"
      ]
    },
    {
      intencao: "Peço que Maria me aproxime cada vez mais dela e me mantenha sempre perto, a ponto de poder ouvir as batidas de seu coração e as de seu Filho. Que eu viva em sua intimidade materna, aprendendo a amá-la, imitá-la e permanecer unido a Jesus por meio dela.",
      pontos: [
        "Tenho procurado permanecer próximo de Maria em todos os momentos?",
        "Minha devoção mariana me aproxima efetivamente de Cristo?",
        "Tenho desejado a santidade com a mesma seriedade com que desejo a salvação?",
        "Permito que Maria me acompanhe nas minhas decisões mais íntimas?",
        "Procuro sua companhia também quando não tenho necessidades a apresentar?",
        "Tenho cultivado uma intimidade filial com ela?",
        "Minha alma aprende com Maria a desejar o Céu?",
        "Tenho procurado imitar suas virtudes nas pequenas coisas?",
        "Sou capaz de permanecer fiel a ela nas noites de aridez espiritual?",
        "Estou vivendo de maneira que um dia possa participar da glória para a qual ela foi elevada?"
      ]
    },
    {
      intencao: "Peço que minha coroa seja a de um escravo de amor que satisfaça Maria e a alegre, que a faça se felicitar por minha entrega. Que minha vida seja uma oferta agradável ao seu Imaculado Coração, que eu seja fiel à minha consagração e que, por meio dela, pertença inteiramente a Jesus.",
      pontos: [
        "Tenho sido um escravo de amor ou ainda quero conservar o domínio sobre mim?",
        "Minha vida é motivo de alegria para o Coração de Maria?",
        "Tenho procurado satisfazer seus desejos, que são inteiramente ordenados a Deus?",
        "Sou fiel às promessas da minha consagração?",
        "Tenho permitido que Maria disponha livremente de meus bens, méritos e orações?",
        "Minha maior alegria está em pertencer inteiramente a ela e, por ela, a Cristo?",
        "Tenho procurado ser um filho que não lhe cause tristeza pela infidelidade?",
        "Minha vida revela a realeza de Cristo ou ainda manifesta o domínio do meu ego?",
        "Se Maria pudesse dispor de toda a minha existência, encontraria resistência?",
        "Que coroa desejo oferecer a Maria no fim da minha vida?"
      ]
    }
  ]
};
