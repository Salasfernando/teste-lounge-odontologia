import imgLentes from '../assets/images/lentes-de-contato.svg';
import imgImplantes from '../assets/images/implante.svg';
import imgAlinhadores from '../assets/images/alinhadores.jpeg';
import imgClareamento from '../assets/images/Clareamento.svg';
import imgOrtodontia from '../assets/images/Ortodontia.svg';
import imgReabilitacao from '../assets/images/Reabilitação.svg';
import imgCarie from '../assets/images/carie.png';
import imgGeneric from '../assets/images/imgheader_compressed.jpg';

export const serviceCategories = [
  {
    id: 'estetica-harmonizacao',
    title: 'Estética e Harmonização do Sorriso',
    description: 'Procedimentos para valorizar o sorriso, melhorar proporções e realçar a harmonia facial.',
    services: [
      {
        id: 'odontologia-estetica',
        slug: 'odontologia-estetica',
        title: 'Odontologia Estética',
        excerpt: 'Planejamento estético personalizado para corrigir forma, cor e simetria dos dentes com naturalidade.',
        image: imgGeneric,
        featured: true,
        seo: {
          title: 'Odontologia Estética | Lounge Odontologia - Águas Claras',
          description: 'Conheça os tratamentos de odontologia estética da Lounge Odontologia para harmonizar o sorriso com segurança e planejamento individualizado.',
          keywords: 'odontologia estética, sorriso harmônico, estética dental, dentista em Águas Claras'
        },
        content: {
          intro: 'A odontologia estética reúne procedimentos indicados para melhorar cor, forma, textura e proporção dos dentes, sempre respeitando as características do rosto e o estilo do sorriso de cada paciente.',
          benefits: [
            'Planejamento individualizado do sorriso',
            'Correção de pequenas imperfeições dentárias',
            'Melhora da harmonia facial e dental',
            'Resultados naturais e proporcionais',
            'Possibilidade de combinar diferentes técnicas estéticas'
          ],
          procedure: 'O tratamento começa com avaliação clínica, análise fotográfica, escaneamento e definição dos objetivos estéticos. A partir disso, indicamos as técnicas mais adequadas, como clareamento, recontorno, facetas, restaurações estéticas ou outros procedimentos complementares.',
          aftercare: 'A manutenção depende do tratamento realizado, mas em geral envolve boa higiene bucal, consultas periódicas e cuidados com hábitos que possam comprometer o esmalte ou desgastar os dentes.',
          faqs: [
            {
              question: 'Odontologia estética é só para quem quer dentes mais brancos?',
              answer: 'Não. Além da cor, a odontologia estética pode corrigir formato, proporção, alinhamento visual e pequenos defeitos que afetam a aparência do sorriso.'
            },
            {
              question: 'O planejamento é igual para todos os pacientes?',
              answer: 'Não. Cada sorriso é avaliado de forma individual para que o resultado fique coerente com o rosto, a mordida e os objetivos do paciente.'
            },
            {
              question: 'É possível combinar mais de um procedimento?',
              answer: 'Sim. Em muitos casos, o melhor resultado acontece com a combinação de técnicas, sempre após avaliação clínica detalhada.'
            }
          ]
        }
      },
      {
        id: 'lentes-de-contato-dental',
        slug: 'lentes-de-contato-dental',
        aliases: ['lentes-de-contato'],
        title: 'Lentes de Contato Dental',
        excerpt: 'Lâminas ultrafinas para transformar o sorriso com mínimo desgaste e alta previsibilidade estética.',
        image: imgLentes,
        featured: true,
        seo: {
          title: 'Lentes de Contato Dental | Lounge Odontologia - Águas Claras',
          description: 'Transforme seu sorriso com lentes de contato dental na Lounge Odontologia. Procedimento minimamente invasivo com resultado natural.',
          keywords: 'lentes de contato dental, facetas dentais, estética dental, sorriso natural'
        },
        content: {
          intro: 'As lentes de contato dental são laminados ultrafinos aplicados sobre a face frontal dos dentes para corrigir cor, formato, pequenas assimetrias e espaçamentos, preservando ao máximo a estrutura dental.',
          benefits: [
            'Mudança estética com aspecto natural',
            'Pouco ou nenhum desgaste dental em casos selecionados',
            'Correção de manchas, bordas irregulares e pequenos espaços',
            'Alta durabilidade com manutenção adequada',
            'Planejamento previsível com prova estética'
          ],
          procedure: 'O processo envolve avaliação, planejamento digital, testes estéticos e, quando necessário, preparo mínimo dos dentes. Depois disso, as peças são confeccionadas em laboratório e cimentadas com técnica adesiva precisa.',
          aftercare: 'Após o procedimento, é importante manter higiene bucal rigorosa, evitar usar os dentes como ferramenta e comparecer às consultas de revisão para acompanhamento da adaptação e integridade das peças.',
          faqs: [
            {
              question: 'Toda pessoa pode colocar lentes de contato dental?',
              answer: 'Nem sempre. O tratamento depende de saúde gengival, alinhamento, oclusão e quantidade de esmalte. A avaliação é essencial para indicar com segurança.'
            },
            {
              question: 'As lentes ficam com aparência artificial?',
              answer: 'Quando bem planejadas, não. O objetivo é respeitar proporções, translucidez e formato para que o resultado seja elegante e natural.'
            },
            {
              question: 'Quanto tempo elas costumam durar?',
              answer: 'Com bons hábitos e manutenção adequada, as lentes podem durar muitos anos. A longevidade varia conforme material, técnica e rotina do paciente.'
            }
          ]
        }
      },
      {
        id: 'clareamento-dental',
        slug: 'clareamento-dental',
        aliases: ['clareamento'],
        title: 'Clareamento Dental',
        excerpt: 'Tratamento seguro para devolver luminosidade ao sorriso e reduzir manchas de forma controlada.',
        image: imgClareamento,
        featured: true,
        seo: {
          title: 'Clareamento Dental | Lounge Odontologia - Águas Claras',
          description: 'Tenha um sorriso mais branco com clareamento dental supervisionado pela Lounge Odontologia, com segurança e previsibilidade.',
          keywords: 'clareamento dental, dentes mais brancos, estética dental, clareamento supervisionado'
        },
        content: {
          intro: 'O clareamento dental é indicado para reduzir pigmentações e deixar o sorriso mais claro de forma segura, sempre com avaliação profissional para definir a técnica mais adequada.',
          benefits: [
            'Melhora da cor dos dentes com supervisão profissional',
            'Tratamento adaptado ao grau de escurecimento',
            'Opções em consultório, caseiras ou combinadas',
            'Planejamento para minimizar sensibilidade',
            'Resultado mais uniforme e previsível'
          ],
          procedure: 'Após avaliação clínica e identificação das causas do escurecimento, definimos o protocolo ideal. O tratamento pode ser realizado em consultório, com moldeiras personalizadas em casa, ou de forma combinada.',
          aftercare: 'Nos dias seguintes ao clareamento, orientamos evitar alimentos e bebidas com pigmentos intensos, além de seguir corretamente o protocolo indicado para preservar o resultado.',
          faqs: [
            {
              question: 'Clareamento enfraquece os dentes?',
              answer: 'Não quando é bem indicado e acompanhado pelo dentista. O procedimento atua nos pigmentos sem remover estrutura dental.'
            },
            {
              question: 'Existe sensibilidade durante o tratamento?',
              answer: 'Pode ocorrer em alguns pacientes, mas o protocolo pode ser ajustado para reduzir desconfortos e tornar a experiência mais confortável.'
            },
            {
              question: 'O resultado é permanente?',
              answer: 'Não. A duração depende da alimentação, higiene, tabagismo e rotina do paciente, mas pode ser mantida com acompanhamento e reforços quando necessário.'
            }
          ]
        }
      },
      {
        id: 'alinhadores-invisiveis',
        slug: 'alinhadores-invisiveis',
        aliases: ['alinhadores'],
        title: 'Alinhadores Invisíveis',
        excerpt: 'Correção ortodôntica discreta, removível e planejada digitalmente para mais conforto no dia a dia.',
        image: imgAlinhadores,
        featured: true,
        seo: {
          title: 'Alinhadores Invisíveis | Lounge Odontologia - Águas Claras',
          description: 'Corrija o alinhamento dental com alinhadores invisíveis na Lounge Odontologia. Tratamento moderno, discreto e previsível.',
          keywords: 'alinhadores invisíveis, aparelho invisível, alinhamento dental, ortodontia estética'
        },
        content: {
          intro: 'Os alinhadores invisíveis são placas transparentes e removíveis usadas para movimentar os dentes de forma gradual, com planejamento digital e maior discrição durante o tratamento.',
          benefits: [
            'Estética discreta durante o tratamento',
            'Remoção para alimentação e higiene bucal',
            'Planejamento digital da movimentação dental',
            'Maior conforto em comparação a alternativas fixas',
            'Acompanhamento previsível da evolução'
          ],
          procedure: 'O tratamento começa com documentação ortodôntica, escaneamento e simulação digital. Em seguida, uma sequência de alinhadores é produzida e trocada conforme o plano definido para cada fase.',
          aftercare: 'É essencial usar os alinhadores pelo tempo recomendado, higienizá-los corretamente e comparecer às revisões para que as movimentações aconteçam como planejado.',
          faqs: [
            {
              question: 'Alinhadores invisíveis servem para qualquer caso?',
              answer: 'Não. Muitos casos podem ser tratados com alinhadores, mas a indicação depende da complexidade da movimentação e da avaliação ortodôntica.'
            },
            {
              question: 'Preciso usar o alinhador o dia todo?',
              answer: 'Sim. O uso contínuo é fundamental para o resultado. Em geral, só devem ser removidos durante as refeições e a higiene.'
            },
            {
              question: 'O tratamento dói?',
              answer: 'Pode haver pressão leve nos primeiros dias de cada placa, o que é esperado e indica que a movimentação está acontecendo.'
            }
          ]
        }
      },
      {
        id: 'gengivoplastia',
        slug: 'gengivoplastia',
        title: 'Gengivoplastia',
        excerpt: 'Procedimento para remodelar o contorno gengival e equilibrar a exposição dos dentes no sorriso.',
        image: imgGeneric,
        seo: {
          title: 'Gengivoplastia | Lounge Odontologia - Águas Claras',
          description: 'Ajuste o contorno gengival com gengivoplastia na Lounge Odontologia e conquiste um sorriso mais harmônico.',
          keywords: 'gengivoplastia, contorno gengival, sorriso gengival, estética gengival'
        },
        content: {
          intro: 'A gengivoplastia é indicada para remodelar o tecido gengival, corrigindo excessos ou irregularidades e deixando a moldura do sorriso mais equilibrada.',
          benefits: [
            'Melhora da proporção entre dentes e gengiva',
            'Correção de assimetrias no contorno gengival',
            'Valorização do resultado estético de outros tratamentos',
            'Recuperação relativamente rápida',
            'Procedimento conservador quando bem indicado'
          ],
          procedure: 'Após análise periodontal e estética, delimitamos a nova linha gengival e realizamos o procedimento com técnica precisa para preservar os tecidos e favorecer uma cicatrização adequada.',
          aftercare: 'No pós-operatório, orientamos higiene cuidadosa, alimentação mais macia nos primeiros dias e acompanhamento para monitorar cicatrização e estabilidade do resultado.',
          faqs: [
            {
              question: 'Gengivoplastia e gengivectomia são a mesma coisa?',
              answer: 'Não exatamente. Embora sejam parecidas, cada técnica tem indicações específicas conforme o objetivo estético e a condição periodontal.'
            },
            {
              question: 'O procedimento é doloroso?',
              answer: 'A cirurgia é feita com anestesia local. Depois, pode haver sensibilidade leve, normalmente controlada com a medicação prescrita.'
            },
            {
              question: 'Quando vejo o resultado final?',
              answer: 'A melhora já costuma ser perceptível logo após o procedimento, mas o contorno final fica mais definido após a cicatrização.'
            }
          ]
        }
      },
      {
        id: 'harmonizacao-facial',
        slug: 'harmonizacao-facial',
        title: 'Harmonização Facial',
        excerpt: 'Tratamentos complementares para equilibrar lábios, terço inferior da face e a estética do sorriso.',
        image: imgGeneric,
        seo: {
          title: 'Harmonização Facial | Lounge Odontologia - Águas Claras',
          description: 'Conheça os procedimentos de harmonização facial da Lounge Odontologia para integrar estética facial e sorriso.',
          keywords: 'harmonização facial, estética facial, sorriso harmônico, lábios e sorriso'
        },
        content: {
          intro: 'A harmonização facial na odontologia busca integrar o sorriso aos traços da face, com procedimentos planejados para valorizar proporções, contornos e equilíbrio estético.',
          benefits: [
            'Integração entre sorriso e rosto',
            'Planejamento personalizado conforme anatomia facial',
            'Resultados sutis e proporcionais',
            'Possibilidade de complementar tratamentos odontológicos',
            'Valorização do contorno do terço inferior da face'
          ],
          procedure: 'A indicação depende da avaliação facial e funcional. A partir desse estudo, definimos os procedimentos mais adequados, sempre respeitando limites anatômicos, segurança e objetivo estético realista.',
          aftercare: 'Os cuidados variam conforme o procedimento realizado, mas geralmente incluem evitar manipulação da área, seguir as recomendações clínicas e retornar para reavaliação.',
          faqs: [
            {
              question: 'Harmonização facial substitui o tratamento odontológico?',
              answer: 'Não. Ela complementa o planejamento quando faz sentido, mas não substitui tratamentos necessários para saúde bucal e função mastigatória.'
            },
            {
              question: 'O resultado fica exagerado?',
              answer: 'Não quando o planejamento é conservador. O foco é equilíbrio e naturalidade, não transformação artificial.'
            },
            {
              question: 'Posso fazer junto com tratamentos estéticos dentais?',
              answer: 'Sim. Em muitos casos, a associação é indicada para um resultado global mais coerente entre sorriso e face.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'saude-bucal-tratamentos-clinicos',
    title: 'Saúde Bucal e Tratamentos Clínicos',
    description: 'Atendimento preventivo e clínico para preservar dentes, gengiva e desenvolvimento saudável da boca.',
    services: [
      {
        id: 'prevencao-odontologica',
        slug: 'prevencao-odontologica',
        title: 'Prevenção Odontológica',
        excerpt: 'Acompanhamento periódico para evitar doenças bucais e manter a saúde do sorriso em longo prazo.',
        image: imgCarie,
        seo: {
          title: 'Prevenção Odontológica | Lounge Odontologia - Águas Claras',
          description: 'Invista em prevenção odontológica com consultas regulares, profilaxia e orientações personalizadas na Lounge Odontologia.',
          keywords: 'prevenção odontológica, profilaxia, limpeza dental, saúde bucal'
        },
        content: {
          intro: 'A prevenção odontológica é a base de um sorriso saudável. Ela inclui avaliação periódica, profilaxia, orientações de higiene e identificação precoce de alterações bucais.',
          benefits: [
            'Redução do risco de cáries e doenças gengivais',
            'Diagnóstico precoce de alterações bucais',
            'Menor necessidade de tratamentos invasivos',
            'Acompanhamento individualizado da saúde oral',
            'Mais previsibilidade e economia ao longo do tempo'
          ],
          procedure: 'Nas consultas preventivas, avaliamos dentes, gengivas, mordida e hábitos do paciente. Quando indicado, realizamos limpeza profissional, aplicação tópica de flúor e reforço das orientações de higiene.',
          aftercare: 'A manutenção preventiva depende da rotina em casa e da periodicidade correta das consultas. Escovação adequada, fio dental e controle alimentar fazem parte dos cuidados contínuos.',
          faqs: [
            {
              question: 'Mesmo sem dor preciso fazer revisão?',
              answer: 'Sim. Muitas doenças bucais evoluem sem sintomas no início. A avaliação periódica ajuda a identificar problemas antes que se agravem.'
            },
            {
              question: 'De quanto em quanto tempo devo ir ao dentista?',
              answer: 'A frequência varia conforme o perfil de cada paciente, mas revisões regulares costumam ser essenciais para manter a saúde bucal em dia.'
            },
            {
              question: 'Prevenção inclui limpeza dental?',
              answer: 'Sim. A profilaxia profissional faz parte do cuidado preventivo e ajuda a controlar placa, tártaro e manchas superficiais.'
            }
          ]
        }
      },
      {
        id: 'tratamento-de-canal-endodontia',
        slug: 'tratamento-de-canal-endodontia',
        aliases: ['tratamento-de-canal'],
        title: 'Tratamento de Canal (Endodontia)',
        excerpt: 'Tratamento indicado para remover infecções e preservar dentes comprometidos pela polpa dentária.',
        image: imgCarie,
        seo: {
          title: 'Tratamento de Canal | Lounge Odontologia - Águas Claras',
          description: 'Realize tratamento de canal com segurança na Lounge Odontologia e preserve dentes comprometidos por infecção ou inflamação.',
          keywords: 'tratamento de canal, endodontia, dor de dente, canal dentário'
        },
        content: {
          intro: 'O tratamento de canal é necessário quando a polpa do dente está inflamada ou contaminada. O objetivo é eliminar a infecção, aliviar sintomas e manter o dente na boca.',
          benefits: [
            'Preservação do dente natural',
            'Controle de dor e inflamação',
            'Remoção de focos infecciosos',
            'Recuperação da função mastigatória',
            'Evita extrações desnecessárias quando indicado'
          ],
          procedure: 'Após diagnóstico clínico e radiográfico, realizamos a limpeza interna dos canais, desinfecção e preenchimento do sistema radicular. Depois, o dente é reabilitado para voltar a funcionar com segurança.',
          aftercare: 'Após o tratamento, é importante seguir a orientação medicamentosa, evitar mastigação excessiva no dente até a reabilitação final e retornar para finalizar a restauração ou coroa quando necessário.',
          faqs: [
            {
              question: 'Tratamento de canal dói?',
              answer: 'O procedimento é feito com anestesia e técnicas atuais para oferecer conforto. Em muitos casos, ele é justamente o tratamento que resolve a dor intensa.'
            },
            {
              question: 'O dente fica fraco depois do canal?',
              answer: 'Ele pode exigir uma reabilitação adequada, como restauração ou coroa, para recuperar resistência e vedação.'
            },
            {
              question: 'Quando o canal é necessário?',
              answer: 'Quando a polpa dentária sofre inflamação irreversível, necrose ou contaminação por cárie profunda, trauma ou infiltração.'
            }
          ]
        }
      },
      {
        id: 'tratamento-de-gengiva-periodontia',
        slug: 'tratamento-de-gengiva-periodontia',
        aliases: ['tratamento-de-gengiva'],
        title: 'Tratamento de Gengiva (Periodontia)',
        excerpt: 'Cuidados especializados para controlar gengivite, periodontite e preservar a sustentação dos dentes.',
        image: imgGeneric,
        seo: {
          title: 'Tratamento de Gengiva | Lounge Odontologia - Águas Claras',
          description: 'Cuide da saúde gengival com tratamento periodontal na Lounge Odontologia e previna perda óssea e mobilidade dentária.',
          keywords: 'tratamento de gengiva, periodontia, gengivite, periodontite'
        },
        content: {
          intro: 'A periodontia trata as doenças que afetam gengiva e estruturas de suporte dos dentes. O objetivo é controlar inflamação, remover agentes infecciosos e preservar a estabilidade bucal.',
          benefits: [
            'Controle de sangramento e inflamação gengival',
            'Redução da progressão da doença periodontal',
            'Preservação do suporte ósseo e dental',
            'Melhora do hálito e do conforto ao mastigar',
            'Base mais saudável para outros tratamentos odontológicos'
          ],
          procedure: 'O tratamento pode incluir raspagem, descontaminação, ajuste do plano de higiene e, em situações específicas, procedimentos complementares para estabilizar a condição periodontal.',
          aftercare: 'A resposta ao tratamento depende muito da higiene diária e do acompanhamento periódico. Manutenção periodontal regular é parte fundamental do sucesso em longo prazo.',
          faqs: [
            {
              question: 'Sangramento na escovação é normal?',
              answer: 'Não. Sangramento frequente costuma ser sinal de inflamação e deve ser avaliado para evitar evolução da doença gengival.'
            },
            {
              question: 'Periodontite tem cura?',
              answer: 'Ela pode ser controlada com tratamento e manutenção. O foco é estabilizar a doença e preservar os tecidos de suporte.'
            },
            {
              question: 'Doença gengival pode causar perda dentária?',
              answer: 'Sim. Quando não tratada, pode levar à perda óssea, mobilidade e até perda dos dentes.'
            }
          ]
        }
      },
      {
        id: 'ortodontia',
        slug: 'ortodontia',
        title: 'Ortodontia',
        excerpt: 'Tratamentos ortodônticos para corrigir a mordida, alinhar os dentes e melhorar função e estética.',
        image: imgOrtodontia,
        featured: true,
        seo: {
          title: 'Ortodontia | Lounge Odontologia - Águas Claras',
          description: 'Alinhe dentes e mordida com tratamentos de ortodontia na Lounge Odontologia, com planejamento personalizado.',
          keywords: 'ortodontia, aparelho ortodôntico, mordida, alinhamento dental'
        },
        content: {
          intro: 'A ortodontia corrige desalinhamentos dentários e alterações de mordida, contribuindo para estética, função mastigatória, higiene e equilíbrio do sorriso.',
          benefits: [
            'Melhora do alinhamento dental e da mordida',
            'Facilita a higiene e reduz retenção de placa',
            'Melhora estética do sorriso e da face',
            'Acompanhamento planejado para cada fase do tratamento',
            'Pode prevenir desgastes e sobrecargas funcionais'
          ],
          procedure: 'O tratamento é definido após documentação ortodôntica, exame clínico e análise do crescimento ou da oclusão. A partir disso, indicamos o aparelho ou técnica mais adequada ao caso.',
          aftercare: 'A colaboração do paciente, a higiene bucal e o uso de contenções após a finalização são indispensáveis para manter os resultados obtidos.',
          faqs: [
            {
              question: 'Ortodontia é só para adolescentes?',
              answer: 'Não. Adultos também podem realizar tratamento ortodôntico, desde que haja avaliação adequada das condições bucais.'
            },
            {
              question: 'Quanto tempo dura o tratamento?',
              answer: 'A duração varia conforme a complexidade do caso, a resposta biológica e a colaboração com as orientações clínicas.'
            },
            {
              question: 'Depois de terminar preciso usar contenção?',
              answer: 'Sim. A contenção é importante para estabilizar o resultado e evitar recidivas.'
            }
          ]
        }
      },
      {
        id: 'odontopediatria',
        slug: 'odontopediatria',
        title: 'Odontopediatria',
        excerpt: 'Atendimento infantil com foco em prevenção, acompanhamento do crescimento e experiência acolhedora.',
        image: imgGeneric,
        seo: {
          title: 'Odontopediatria | Lounge Odontologia - Águas Claras',
          description: 'Cuide da saúde bucal das crianças com atendimento de odontopediatria acolhedor e preventivo na Lounge Odontologia.',
          keywords: 'odontopediatria, dentista infantil, saúde bucal infantil, prevenção infantil'
        },
        content: {
          intro: 'A odontopediatria acompanha a saúde bucal desde os primeiros anos de vida, orientando pais e crianças sobre higiene, hábitos e desenvolvimento saudável da boca.',
          benefits: [
            'Prevenção precoce de cáries e hábitos nocivos',
            'Acompanhamento da troca dentária e crescimento facial',
            'Orientação para higiene e alimentação',
            'Atendimento humanizado e adaptado à criança',
            'Construção de uma relação positiva com o dentista'
          ],
          procedure: 'As consultas incluem exame clínico, avaliação do desenvolvimento, profilaxia quando indicada e orientações para pais e responsáveis. O tratamento é conduzido de forma lúdica e gradual.',
          aftercare: 'A rotina em casa faz toda a diferença: supervisão da escovação, controle da dieta e retorno nas revisões ajudam a manter a criança protegida e tranquila.',
          faqs: [
            {
              question: 'Quando deve ser a primeira consulta da criança?',
              answer: 'O ideal é iniciar o acompanhamento cedo, inclusive nos primeiros anos de vida, para orientar prevenção e acompanhar o desenvolvimento bucal.'
            },
            {
              question: 'Dente de leite precisa ser tratado?',
              answer: 'Sim. Ele tem função importante para mastigação, fala, espaço dos dentes permanentes e conforto da criança.'
            },
            {
              question: 'Como evitar medo de dentista?',
              answer: 'Consultas preventivas, sem urgência e em ambiente acolhedor, ajudam a criança a criar uma relação mais leve com o atendimento.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'reabilitacao-oral',
    title: 'Reabilitação Oral',
    description: 'Soluções para recuperar estrutura, função mastigatória e estética em casos simples ou complexos.',
    services: [
      {
        id: 'implantes-dentarios',
        slug: 'implantes-dentarios',
        aliases: ['implantes'],
        title: 'Implantes Dentários',
        excerpt: 'Substituição de dentes perdidos com estabilidade, função e estética próximas ao natural.',
        image: imgImplantes,
        featured: true,
        seo: {
          title: 'Implantes Dentários | Lounge Odontologia - Águas Claras',
          description: 'Recupere dentes perdidos com implantes dentários na Lounge Odontologia, com planejamento seguro e reabilitação personalizada.',
          keywords: 'implantes dentários, implantodontia, dente perdido, reabilitação oral'
        },
        content: {
          intro: 'Os implantes dentários são estruturas instaladas no osso para substituir a raiz do dente perdido e sustentar coroas, próteses ou reabilitações mais amplas.',
          benefits: [
            'Reposição fixa de dentes ausentes',
            'Melhora da mastigação e da fala',
            'Preservação do volume ósseo em muitos casos',
            'Estética próxima ao dente natural',
            'Possibilidade de reabilitações unitárias ou múltiplas'
          ],
          procedure: 'O tratamento passa por exames clínicos e de imagem, planejamento cirúrgico e instalação do implante. Após a fase de integração ao osso, realizamos a etapa protética para devolver forma e função.',
          aftercare: 'Boa higiene, acompanhamento periódico e controle de fatores de risco são fundamentais para a longevidade do implante e da prótese instalada.',
          faqs: [
            {
              question: 'Implante parece um dente natural?',
              answer: 'Quando bem planejado, sim. O conjunto implante, componente e coroa é feito para se integrar ao sorriso com naturalidade.'
            },
            {
              question: 'Toda perda dentária pode ser tratada com implante?',
              answer: 'A indicação depende de avaliação clínica, volume ósseo, saúde geral e planejamento da reabilitação.'
            },
            {
              question: 'Quanto tempo leva o tratamento?',
              answer: 'O prazo varia conforme o caso, a necessidade de enxertos e a resposta biológica de cicatrização.'
            }
          ]
        }
      },
      {
        id: 'protese-dentaria',
        slug: 'protese-dentaria',
        title: 'Prótese Dentária',
        excerpt: 'Reabilitação personalizada para devolver função mastigatória, estabilidade e estética ao sorriso.',
        image: imgReabilitacao,
        seo: {
          title: 'Prótese Dentária | Lounge Odontologia - Águas Claras',
          description: 'Conheça as opções de prótese dentária da Lounge Odontologia para recuperar conforto, função e estética.',
          keywords: 'prótese dentária, coroa dentária, ponte fixa, reabilitação protética'
        },
        content: {
          intro: 'A prótese dentária é indicada para reconstruir dentes danificados ou substituir perdas dentárias, devolvendo equilíbrio funcional e estético ao sorriso.',
          benefits: [
            'Reposição de estruturas dentárias perdidas',
            'Melhora da mastigação e da fala',
            'Recuperação do suporte estético do sorriso',
            'Adaptação às necessidades de cada caso',
            'Integração com tratamentos como implantes e reabilitação oral'
          ],
          procedure: 'Após avaliação, definimos o tipo de prótese mais indicado, que pode ser fixa, removível ou sobre implantes. O planejamento considera mordida, estética, conforto e estabilidade.',
          aftercare: 'A conservação da prótese depende de higiene adequada, ajustes quando necessários e revisões periódicas para manter adaptação e longevidade.',
          faqs: [
            {
              question: 'Prótese fixa é melhor que removível?',
              answer: 'Não existe uma resposta única. A indicação depende da quantidade de dentes perdidos, estrutura disponível, saúde bucal e objetivo funcional.'
            },
            {
              question: 'A prótese precisa de manutenção?',
              answer: 'Sim. Mesmo próteses bem adaptadas precisam de revisão para avaliar desgaste, vedação e estabilidade.'
            },
            {
              question: 'Consigo mastigar normalmente com prótese?',
              answer: 'Esse é justamente um dos objetivos da reabilitação, desde que a prótese seja bem indicada e o paciente siga as orientações de adaptação.'
            }
          ]
        }
      },
      {
        id: 'restauracoes-dentarias',
        slug: 'restauracoes-dentarias',
        title: 'Restaurações Dentárias',
        excerpt: 'Reconstrução de dentes com cáries, fraturas ou desgaste para recuperar função e aparência.',
        image: imgReabilitacao,
        seo: {
          title: 'Restaurações Dentárias | Lounge Odontologia - Águas Claras',
          description: 'Recupere dentes com cárie, fraturas ou desgastes por meio de restaurações dentárias feitas com técnica e precisão.',
          keywords: 'restaurações dentárias, resina composta, dente quebrado, cárie'
        },
        content: {
          intro: 'As restaurações dentárias recuperam dentes comprometidos por cáries, infiltrações, fraturas ou desgaste, devolvendo função, vedação e estética ao elemento dental.',
          benefits: [
            'Reposição de estrutura perdida',
            'Recuperação da forma e da função do dente',
            'Vedação contra infiltrações e progressão de cárie',
            'Melhora estética com materiais modernos',
            'Tratamento conservador quando realizado precocemente'
          ],
          procedure: 'Após remover tecido comprometido e preparar a área, escolhemos o material restaurador mais indicado para devolver resistência, anatomia e integração estética ao sorriso.',
          aftercare: 'Manter boa higiene, evitar hábitos parafuncionais e comparecer às revisões ajuda a preservar as restaurações e identificar necessidade de reparos antes de falhas maiores.',
          faqs: [
            {
              question: 'Restauração em resina é resistente?',
              answer: 'Sim, desde que bem indicada e preservada. A resistência depende do tamanho da cavidade, da técnica e dos hábitos do paciente.'
            },
            {
              question: 'Quando a restauração precisa ser trocada?',
              answer: 'Quando há infiltração, fratura, desgaste, perda de adaptação ou alteração funcional identificada na avaliação clínica.'
            },
            {
              question: 'Dente restaurado pode voltar a ter cárie?',
              answer: 'Sim. A restauração não elimina o risco se a higiene e o controle dos fatores causais não forem mantidos.'
            }
          ]
        }
      }
    ]
  },
  {
    id: 'urgencia-cirurgias',
    title: 'Urgência e Cirurgias',
    description: 'Atendimentos cirúrgicos e resolutivos para dor, infecção, remoções e procedimentos especializados.',
    services: [
      {
        id: 'emergencia-odontologica',
        slug: 'emergencia-odontologica',
        title: 'Emergência Odontológica',
        excerpt: 'Atendimento para dor intensa, trauma, infecção e situações que exigem avaliação rápida.',
        image: imgGeneric,
        seo: {
          title: 'Emergência Odontológica | Lounge Odontologia - Águas Claras',
          description: 'Conte com atendimento para emergência odontológica na Lounge Odontologia em casos de dor, trauma e infecção.',
          keywords: 'emergência odontológica, dor de dente, urgência dentária, trauma dental'
        },
        content: {
          intro: 'A emergência odontológica atende situações agudas como dor intensa, fraturas, infecções, traumas e outras condições que precisam de intervenção rápida para controle do quadro.',
          benefits: [
            'Avaliação rápida de situações agudas',
            'Controle de dor e inflamação',
            'Redução do risco de agravamento do quadro',
            'Definição do tratamento imediato e do plano complementar',
            'Atendimento focado na estabilização do paciente'
          ],
          procedure: 'O atendimento varia conforme o quadro, mas envolve diagnóstico clínico, exames quando necessários e medidas para aliviar sintomas, controlar a causa e orientar a continuidade do tratamento.',
          aftercare: 'Após a urgência, o paciente deve seguir corretamente as medicações prescritas, manter o retorno indicado e dar continuidade ao tratamento definitivo para evitar recidivas.',
          faqs: [
            {
              question: 'Dor forte sempre é emergência?',
              answer: 'Dor intensa merece avaliação rápida, porque pode estar relacionada a infecção, inflamação pulpar, trauma ou fratura.'
            },
            {
              question: 'Se o dente quebrar, o que devo fazer?',
              answer: 'Procure atendimento o quanto antes. Em alguns casos, guardar o fragmento e evitar mastigar na região pode ajudar até a avaliação.'
            },
            {
              question: 'Emergência resolve o problema definitivo?',
              answer: 'Nem sempre. Muitas vezes ela estabiliza o quadro e organiza a próxima etapa do tratamento completo.'
            }
          ]
        }
      },
      {
        id: 'extracao-de-siso',
        slug: 'extracao-de-siso',
        title: 'Extração de Siso',
        excerpt: 'Remoção planejada de terceiros molares com foco em segurança, conforto e recuperação orientada.',
        image: imgGeneric,
        seo: {
          title: 'Extração de Siso | Lounge Odontologia - Águas Claras',
          description: 'Realize extração de siso com avaliação criteriosa e acompanhamento pós-operatório na Lounge Odontologia.',
          keywords: 'extração de siso, terceiro molar, cirurgia oral, siso inflamado'
        },
        content: {
          intro: 'A extração de siso é indicada quando o terceiro molar causa dor, inflamação, infecção, dificuldade de higienização, falta de espaço ou risco para dentes vizinhos.',
          benefits: [
            'Prevenção de inflamações e infecções recorrentes',
            'Redução do risco de danos aos dentes vizinhos',
            'Alívio de dor e desconforto local',
            'Planejamento cirúrgico mais seguro com exames adequados',
            'Acompanhamento pós-operatório individualizado'
          ],
          procedure: 'A indicação é baseada em exame clínico e radiográfico. A cirurgia é planejada conforme posição do siso, relação com estruturas anatômicas e condição inflamatória da região.',
          aftercare: 'No pós-operatório, é importante respeitar repouso, alimentação adequada, uso correto das medicações, controle local e retorno para avaliação da cicatrização.',
          faqs: [
            {
              question: 'Todo siso precisa ser extraído?',
              answer: 'Não. A extração depende de indicação clínica e radiográfica. Sisos bem posicionados e saudáveis podem apenas ser acompanhados.'
            },
            {
              question: 'A cirurgia é complicada?',
              answer: 'A complexidade varia conforme a posição do dente e sua relação com estruturas próximas. Por isso o planejamento é indispensável.'
            },
            {
              question: 'Quanto tempo dura a recuperação?',
              answer: 'A fase inicial costuma ocorrer nos primeiros dias, mas o tempo total depende da extensão da cirurgia e da resposta individual do paciente.'
            }
          ]
        }
      },
      {
        id: 'cirurgias-orais',
        slug: 'cirurgias-orais',
        title: 'Cirurgias Orais',
        excerpt: 'Procedimentos cirúrgicos planejados para resolver alterações funcionais, infecciosas ou estruturais da cavidade bucal.',
        image: imgGeneric,
        seo: {
          title: 'Cirurgias Orais | Lounge Odontologia - Águas Claras',
          description: 'Conheça os procedimentos de cirurgias orais realizados com planejamento e segurança pela Lounge Odontologia.',
          keywords: 'cirurgias orais, cirurgia bucal, procedimentos odontológicos, cirurgia dental'
        },
        content: {
          intro: 'As cirurgias orais abrangem diferentes procedimentos indicados para remover lesões, corrigir alterações anatômicas, tratar infecções ou viabilizar reabilitações futuras.',
          benefits: [
            'Tratamento resolutivo para casos específicos',
            'Planejamento conforme exames clínicos e de imagem',
            'Melhora funcional e controle de focos infecciosos',
            'Execução segura com técnica adequada',
            'Acompanhamento pós-operatório direcionado'
          ],
          procedure: 'Cada cirurgia é definida conforme diagnóstico e objetivo terapêutico. Antes do procedimento, avaliamos histórico de saúde, exames complementares e o melhor protocolo operatório.',
          aftercare: 'O pós-operatório inclui cuidados locais, controle medicamentoso, restrições temporárias e reavaliação da cicatrização conforme o tipo de cirurgia realizada.',
          faqs: [
            {
              question: 'Cirurgias orais são sempre feitas em hospital?',
              answer: 'Não. Muitos procedimentos podem ser realizados em ambiente odontológico, desde que haja indicação adequada e estrutura compatível.'
            },
            {
              question: 'Preciso fazer exames antes da cirurgia?',
              answer: 'Em muitos casos, sim. Os exames ajudam a planejar o procedimento e reduzir riscos.'
            },
            {
              question: 'Como sei se meu caso precisa de cirurgia?',
              answer: 'A indicação depende da avaliação clínica e do diagnóstico preciso. Nem toda alteração bucal exige abordagem cirúrgica.'
            }
          ]
        }
      },
      {
        id: 'frenectomia',
        slug: 'frenectomia',
        title: 'Frenectomia',
        excerpt: 'Remoção ou reposicionamento do freio labial ou lingual quando há limitação funcional ou indicação ortodôntica.',
        image: imgGeneric,
        seo: {
          title: 'Frenectomia | Lounge Odontologia - Águas Claras',
          description: 'Entenda quando a frenectomia é indicada e realize o procedimento com segurança na Lounge Odontologia.',
          keywords: 'frenectomia, freio lingual, freio labial, cirurgia oral'
        },
        content: {
          intro: 'A frenectomia é indicada quando o freio labial ou lingual interfere na fala, amamentação, higiene, fechamento de espaços ou outras funções da cavidade oral.',
          benefits: [
            'Melhora funcional da língua ou lábio',
            'Auxílio em tratamentos ortodônticos e fonoaudiológicos',
            'Correção de limitações anatômicas',
            'Procedimento rápido em muitos casos',
            'Acompanhamento orientado para boa cicatrização'
          ],
          procedure: 'Após avaliação da inserção do freio e do impacto funcional, realizamos o procedimento para remover ou reposicionar o tecido, conforme a indicação do caso.',
          aftercare: 'Os cuidados incluem higiene local, alimentação compatível nos primeiros dias e, quando indicado, exercícios ou acompanhamento complementar com outros profissionais.',
          faqs: [
            {
              question: 'Frenectomia é indicada só para crianças?',
              answer: 'Não. Adultos também podem precisar do procedimento, dependendo da limitação funcional ou da indicação clínica.'
            },
            {
              question: 'A cirurgia é demorada?',
              answer: 'Em muitos casos, é um procedimento relativamente rápido, mas o tempo varia conforme a anatomia e a técnica utilizada.'
            },
            {
              question: 'Preciso de acompanhamento depois?',
              answer: 'Sim. O acompanhamento garante boa cicatrização e, em alguns casos, pode ser associado a orientação fonoaudiológica ou ortodôntica.'
            }
          ]
        }
      },
      {
        id: 'bichectomia',
        slug: 'bichectomia',
        title: 'Bichectomia',
        excerpt: 'Procedimento indicado em casos selecionados para reduzir volume interno das bochechas e favorecer o contorno facial.',
        image: imgGeneric,
        seo: {
          title: 'Bichectomia | Lounge Odontologia - Águas Claras',
          description: 'Saiba quando a bichectomia é indicada e conheça a avaliação criteriosa realizada pela Lounge Odontologia.',
          keywords: 'bichectomia, contorno facial, cirurgia estética facial, bochechas'
        },
        content: {
          intro: 'A bichectomia é um procedimento cirúrgico indicado em casos selecionados para reduzir o volume das bolas de Bichat, contribuindo para o contorno do terço médio e inferior da face.',
          benefits: [
            'Definição do contorno facial em casos indicados',
            'Avaliação individual da anatomia e da função',
            'Possibilidade de complementar planejamento estético',
            'Procedimento intraoral, sem cicatriz externa',
            'Condução cuidadosa conforme critérios de segurança'
          ],
          procedure: 'O procedimento só deve ser indicado após análise criteriosa da anatomia facial, objetivos do paciente e contraindicações. Quando aprovado, a cirurgia é feita por acesso intraoral e planejamento preciso.',
          aftercare: 'No pós-operatório, os cuidados envolvem repouso relativo, higiene local, dieta orientada e acompanhamento da redução do edema e cicatrização.',
          faqs: [
            {
              question: 'Bichectomia é indicada para qualquer rosto?',
              answer: 'Não. O procedimento exige avaliação muito criteriosa, porque o volume facial precisa ser analisado em médio e longo prazo.'
            },
            {
              question: 'O resultado aparece imediatamente?',
              answer: 'Existe edema inicial. O contorno tende a ficar mais perceptível conforme a recuperação evolui.'
            },
            {
              question: 'É um procedimento apenas estético?',
              answer: 'Em geral, a principal busca é estética, mas a indicação deve considerar anatomia, segurança e expectativa realista.'
            }
          ]
        }
      },
      {
        id: 'enxertos-osseos',
        slug: 'enxertos-osseos',
        title: 'Enxertos Ósseos',
        excerpt: 'Procedimentos para ganho ou preservação óssea em casos que exigem suporte para implantes e reabilitação.',
        image: imgImplantes,
        seo: {
          title: 'Enxertos Ósseos | Lounge Odontologia - Águas Claras',
          description: 'Conheça os enxertos ósseos realizados pela Lounge Odontologia para viabilizar implantes e reconstruções bucais.',
          keywords: 'enxertos ósseos, ganho ósseo, implantes dentários, reabilitação oral'
        },
        content: {
          intro: 'Os enxertos ósseos são indicados quando há perda ou insuficiência de volume ósseo, especialmente em planejamentos que envolvem implantes ou reconstrução de áreas comprometidas.',
          benefits: [
            'Criação de suporte ósseo para reabilitação',
            'Melhor condição para instalação de implantes em casos selecionados',
            'Planejamento cirúrgico individualizado',
            'Preservação ou reconstrução de estruturas bucais',
            'Integração com tratamentos reabilitadores'
          ],
          procedure: 'A técnica depende do defeito ósseo, do volume necessário e do objetivo clínico. Após avaliação por imagem, definimos o tipo de enxerto e o melhor momento para a reabilitação.',
          aftercare: 'O sucesso do enxerto depende do pós-operatório cuidadoso, controle de fatores de risco e cumprimento rigoroso das orientações até a cicatrização adequada.',
          faqs: [
            {
              question: 'Todo paciente que vai colocar implante precisa de enxerto?',
              answer: 'Não. O enxerto só é indicado quando o volume ou a qualidade óssea não são suficientes para a reabilitação planejada.'
            },
            {
              question: 'O enxerto e o implante podem ser feitos juntos?',
              answer: 'Em alguns casos, sim. Em outros, é necessário aguardar a cicatrização do enxerto antes da próxima etapa.'
            },
            {
              question: 'Como é feita a avaliação para enxerto ósseo?',
              answer: 'A decisão depende de exame clínico, tomografia e análise detalhada do objetivo funcional e reabilitador.'
            }
          ]
        }
      }
    ]
  }
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryDescription: category.description
  }))
);

export const featuredServices = allServices.filter((service) => service.featured);

export const getCategoryById = (categoryId) =>
  serviceCategories.find((category) => category.id === categoryId);

export const getServiceBySlug = (slug) =>
  allServices.find(
    (service) => service.slug === slug || service.aliases?.includes(slug)
  );