import React from "react";
import SEO from "../components/seo/Seo";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import {
  FaCalendarAlt,
  FaUser,
  FaTag,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import imgLentes from "../assets/images/lentes-de-contato.svg";
import imgImplantes from "../assets/images/implante.svg";
import imgAlinhadores from "../assets/images/alinhadores.jpeg";
import imgClareamento from "../assets/images/Clareamento.svg";
import imgCarie from "../assets/images/carie.svg";
import imgSabia from "../assets/images/voce-sabia.svg";
import videoLentes from "../assets/videos/lente-de-contato.mp4";

const PageContainer = styled.div`
  padding: 0;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
  background-color: var(--primary-color);
  padding: 70px 0;

  color: white;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
`;

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`;

const PostImage = styled.div`
  width: 60%;
  border-radius: 10px;
  overflow: hidden;
  margin: 30px auto;

  img {
    width: 100%;
    height: 100%;
    object-fit: hidden;
  }

  @media (max-width: 768px) {
    width: 100%;
    aspect-ratio: 4 / 3;
  }
`;

const PostMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e9ecef;
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  margin-right: 20px;
  margin-bottom: 10px;
  color: var(--gray-color);

  svg {
    margin-right: 5px;
    color: var(--primary-color);
  }
`;

const PostContent = styled.div`
  margin-bottom: 40px;

  h2 {
    font-size: 1.8rem;
    margin: 30px 0 20px;
    color: var(--primary-color);
  }

  h3 {
    font-size: 1.4rem;
    margin: 25px 0 15px;
    color: var(--primary-color);
  }

  p {
    margin-bottom: 20px;
    line-height: 1.8;
  }

  ul,
  ol {
    margin-bottom: 20px;
    padding-left: 20px;
  }

  li {
    margin-bottom: 10px;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    margin: 20px 0;
  }

  blockquote {
    border-left: 4px solid var(--secondary-color);
    padding: 15px 20px;
    margin: 20px 0;
    background-color: #f8f9fa;
    font-style: italic;
  }
`;

const ShareSection = styled.div`
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
`;

const ShareTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 15px;
  color: var(--primary-color);
`;

const ShareButtons = styled.div`
  display: flex;
  gap: 10px;
`;

const ShareButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: white;
  transition: var(--transition);

  &:hover {
    transform: translateY(-3px);
  }

  &.facebook {
    background-color: #3b5998;
  }

  &.twitter {
    background-color: #1da1f2;
  }

  &.linkedin {
    background-color: #0077b5;
  }

  &.whatsapp {
    background-color: #25d366;
  }
`;

const RelatedPosts = styled.div`
  margin-top: 60px;
`;

const RelatedTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  text-align: center;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
`;

const RelatedCard = styled.div`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: var(--transition);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

    img {
      transform: scale(1.1);
    }
  }
`;

const RelatedImage = styled.div`
  height: 150px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
`;

const RelatedContent = styled.div`
  padding: 15px;
`;

const RelatedPostTitle = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 10px;

  a {
    color: var(--primary-color);

    &:hover {
      color: var(--secondary-color);
    }
  }
`;

const BlogPostPage = () => {
  const { slug } = useParams();

  const blogPostsData = {
    "lentes-de-contato-dental-tudo-que-voce-precisa-saber": {
      title: "Lentes de Contato Dental: Tudo o que você precisa saber",
      category: "Estética Dental",
      image: `${imgLentes}`,
      content: `
      <video width="100%" height="auto" controls autoplay muted>
        <source src="${videoLentes}" type="video/mp4">
        Seu navegador não suporta o elemento de vídeo.
      </video>
        <p>As lentes de contato dental são uma das soluções estéticas mais procuradas na odontologia moderna. Também conhecidas como facetas de porcelana, elas são finas películas de cerâmica que são fixadas na parte frontal dos dentes, proporcionando um sorriso mais harmônico e esteticamente agradável.</p>
        
        <h2>O que são lentes de contato dental?</h2>
        
        <p>As lentes de contato dental são lâminas ultrafinas de porcelana (com espessura entre 0,2 e 0,5 mm) que são coladas na parte frontal dos dentes. Elas são personalizadas para cada paciente, levando em consideração a cor, formato e tamanho ideais para harmonizar o sorriso.</p>
        
        <p>Diferentemente das facetas tradicionais, as lentes de contato dental geralmente requerem pouco ou nenhum desgaste do dente natural, preservando a estrutura dental saudável.</p>
        
        <h2>Indicações para lentes de contato dental</h2>
        
        <p>As lentes de contato dental são indicadas para corrigir diversos problemas estéticos, como:</p>
        
        <ul>
          <li>Dentes manchados ou com alteração de cor</li>
          <li>Dentes levemente desalinhados</li>
          <li>Pequenos espaçamentos entre os dentes (diastemas)</li>
          <li>Dentes com formato irregular</li>
          <li>Dentes desgastados</li>
          <li>Dentes lascados ou quebrados</li>
        </ul>
        
        <h2>O procedimento</h2>
        
        <p>O procedimento para colocação de lentes de contato dental geralmente envolve as seguintes etapas:</p>
        
        <h3>1. Avaliação e planejamento</h3>
        
        <p>O primeiro passo é uma consulta de avaliação, onde o dentista irá examinar seus dentes, discutir suas expectativas e determinar se você é um bom candidato para o procedimento. Nesta fase, são realizadas fotografias, moldagens e, em alguns casos, um escaneamento digital da arcada dentária.</p>
        
        <h3>2. Planejamento digital do sorriso</h3>
        
        <p>Utilizando softwares especializados, o dentista realiza um planejamento digital do sorriso, permitindo que você visualize como ficará o resultado final antes mesmo de iniciar o tratamento.</p>
        
        <h3>3. Preparo dos dentes</h3>
        
        <p>Dependendo do caso, pode ser necessário um leve desgaste da superfície do dente para acomodar a lente. Em muitos casos, especialmente com as lentes "no-prep", esse desgaste é mínimo ou inexistente.</p>
        
        <h3>4. Moldagem</h3>
        
        <p>Após o preparo, é realizada uma moldagem precisa dos dentes, que será enviada ao laboratório para a confecção das lentes.</p>
        
        <h3>5. Confecção das lentes</h3>
        
        <p>As lentes são confeccionadas em laboratório especializado, utilizando cerâmica de alta qualidade. Este processo pode levar de 1 a 2 semanas.</p>
        
        <h3>6. Prova e ajustes</h3>
        
        <p>Antes da cimentação definitiva, as lentes são provadas para verificar adaptação, cor e forma. Ajustes podem ser realizados nesta fase.</p>
        
        <h3>7. Cimentação</h3>
        
        <p>Após a aprovação, as lentes são cimentadas aos dentes utilizando materiais adesivos especiais, que garantem uma fixação duradoura.</p>
        
        <h2>Cuidados após o procedimento</h2>
        
        <p>Após a colocação das lentes de contato dental, é importante seguir alguns cuidados:</p>
        
        <ul>
          <li>Manter uma boa higiene bucal, com escovação regular e uso de fio dental</li>
          <li>Evitar alimentos muito duros ou pegajosos</li>
          <li>Não utilizar os dentes como "ferramentas" para abrir embalagens ou cortar objetos</li>
          <li>Utilizar protetor bucal durante a prática de esportes de contato</li>
          <li>Realizar consultas regulares para manutenção</li>
        </ul>
        
        <h2>Durabilidade das lentes de contato dental</h2>
        
        <p>Com os cuidados adequados, as lentes de contato dental podem durar de 10 a 15 anos. A durabilidade depende do material utilizado, da qualidade da cimentação e dos hábitos do paciente.</p>
        
        <h2>Vantagens das lentes de contato dental</h2>
        
        <ul>
          <li>Procedimento minimamente invasivo</li>
          <li>Resultados naturais e estéticos</li>
          <li>Resistência a manchas</li>
          <li>Correção de múltiplos problemas estéticos em um único procedimento</li>
          <li>Durabilidade</li>
          <li>Manutenção da estrutura dental saudável</li>
        </ul>
        
        <h2>Conclusão</h2>
        
        <p>As lentes de contato dental são uma excelente opção para quem busca melhorar a estética do sorriso de forma minimamente invasiva e com resultados naturais. No entanto, é fundamental realizar o procedimento com um profissional qualificado e experiente, que possa avaliar adequadamente cada caso e oferecer o melhor tratamento.</p>
        
        <p>Na Lounge Odontologia, contamos com profissionais especializados e tecnologia de ponta para oferecer o melhor tratamento com lentes de contato dental. Entre em contato conosco para agendar uma avaliação e descobrir como podemos transformar o seu sorriso.</p>
      `,
      relatedPosts: [2, 4, 5],
      seo: {
        title:
          "Lentes de Contato Dental: Tudo o que você precisa saber | Lounge Odontologia",
        description:
          "Descubra como as lentes de contato dental podem transformar seu sorriso. Entenda o procedimento, indicações, vantagens e cuidados necessários.",
        keywords:
          "lentes de contato dental, facetas de porcelana, transformação do sorriso, estética dental, dentista águas claras",
      },
    },
    "implantes-dentarios-mitos-e-verdades": {
      title: "Implantes Dentários: Mitos e Verdades",
      category: "Implantodontia",
      image: `${imgImplantes}`,
      content: `
        <p>Os implantes dentários revolucionaram a odontologia moderna, oferecendo uma solução definitiva para a substituição de dentes perdidos. No entanto, ainda existem muitos mitos e concepções errôneas sobre este procedimento. Neste artigo, vamos esclarecer os principais mitos e verdades sobre implantes dentários.</p>
        
        <h2>O que são implantes dentários?</h2>
        
        <p>Antes de abordarmos os mitos e verdades, é importante entender o que são implantes dentários. Um implante dentário é um dispositivo de titânio em forma de parafuso que é inserido cirurgicamente no osso maxilar, funcionando como uma raiz artificial para suportar uma coroa, ponte ou prótese total.</p>
        
        <h2>Mito 1: Implantes dentários são dolorosos</h2>
        
        <p><strong>Verdade:</strong> O procedimento de colocação de implantes é realizado sob anestesia local, garantindo que o paciente não sinta dor durante a cirurgia. Após o procedimento, pode haver algum desconforto, que geralmente é controlado com medicação prescrita pelo dentista. A maioria dos pacientes relata que o desconforto pós-operatório é menor do que esperavam e comparável ao de uma extração dentária.</p>
        
        <h2>Mito 2: Implantes dentários são visíveis e parecem artificiais</h2>
        
        <p><strong>Verdade:</strong> Os implantes modernos são projetados para parecer, sentir e funcionar como dentes naturais. A parte visível do implante (a coroa) é personalizada para combinar com a cor, forma e tamanho dos seus dentes existentes, tornando praticamente impossível distinguir um implante de um dente natural.</p>
        
        <h2>Mito 3: Implantes dentários são apenas para pessoas idosas</h2>
        
        <p><strong>Verdade:</strong> Implantes dentários são uma opção de tratamento para adultos de todas as idades que perderam um ou mais dentes. O fator determinante não é a idade, mas sim a saúde geral e bucal do paciente, bem como a quantidade e qualidade do osso disponível para receber o implante.</p>
        
        <h2>Mito 4: Implantes dentários requerem cuidados especiais</h2>
        
        <p><strong>Verdade:</strong> Implantes dentários requerem os mesmos cuidados de higiene que os dentes naturais: escovação regular, uso de fio dental e consultas periódicas ao dentista. Não são necessários produtos especiais ou procedimentos complicados para manter os implantes saudáveis.</p>
        
        <h2>Mito 5: Implantes dentários têm alta taxa de rejeição</h2>
        
        <p><strong>Verdade:</strong> Os implantes dentários têm uma taxa de sucesso de aproximadamente 95-98%. A rejeição é rara e geralmente está associada a fatores como tabagismo, diabetes não controlado, doenças ósseas ou higiene bucal inadequada. Com uma avaliação adequada antes do procedimento e seguindo as orientações pós-operatórias, a chance de sucesso é muito alta.</p>
        
        <h2>Mito 6: Implantes dentários são muito caros</h2>
        
        <p><strong>Verdade:</strong> Embora o investimento inicial em implantes dentários possa ser maior do que outras opções de substituição de dentes, eles oferecem uma solução de longo prazo que pode durar toda a vida com os cuidados adequados. Quando consideramos o custo ao longo do tempo, os implantes podem ser mais econômicos do que outras opções que requerem substituição periódica.</p>
        
        <h2>Mito 7: O procedimento de implante é demorado e requer muitas visitas ao dentista</h2>
        
        <p><strong>Verdade:</strong> O processo tradicional de implante pode levar alguns meses, pois é necessário aguardar a osseointegração (fusão do implante ao osso) antes de colocar a coroa definitiva. No entanto, existem técnicas modernas, como carga imediata ou implantes de um dia, que permitem a colocação do implante e de uma coroa provisória no mesmo dia. O número de visitas ao dentista varia de acordo com o caso e a técnica utilizada.</p>
        
        <h2>Mito 8: Qualquer dentista pode colocar implantes</h2>
        
        <p><strong>Verdade:</strong> Embora muitos dentistas possam realizar procedimentos de implante, é recomendável procurar um especialista em implantodontia ou um dentista com formação específica e experiência comprovada nesta área. A colocação de implantes requer conhecimentos avançados de cirurgia oral e planejamento protético.</p>
        
        <h2>Conclusão</h2>
        
        <p>Os implantes dentários são uma opção segura, eficaz e duradoura para substituir dentes perdidos. Com o avanço da tecnologia e das técnicas cirúrgicas, o procedimento se tornou mais acessível, menos invasivo e com resultados cada vez mais naturais.</p>
        
        <p>Na Lounge Odontologia, contamos com profissionais especializados em implantodontia e utilizamos as técnicas mais modernas para garantir o sucesso do seu tratamento. Entre em contato conosco para agendar uma avaliação e descobrir se os implantes dentários são a melhor opção para o seu caso.</p>
      `,
      relatedPosts: [1, 3, 6],
      seo: {
        title: "Implantes Dentários: Mitos e Verdades | Lounge Odontologia",
        description:
          "Esclareça suas dúvidas sobre implantes dentários. Conheça os mitos e verdades sobre este procedimento que revolucionou a odontologia moderna.",
        keywords:
          "implantes dentários, mitos implantes, verdades implantes, implantodontia, dentista águas claras, dentes perdidos",
      },
    },
    "alinhadores-transparentes-vs-aparelhos-convencionais": {
      title: "Alinhadores Transparentes vs. Aparelhos Convencionais",
      category: "Ortodontia",
      image: `${imgAlinhadores}`,
      content: `
        <p>Os alinhadores transparentes e os aparelhos convencionais são duas opções populares para corrigir problemas de alinhamento dental. Ambos têm suas vantagens e desvantagens, e a escolha entre eles depende das necessidades individuais de cada paciente. Neste artigo, vamos comparar os dois métodos para ajudá-lo a tomar uma decisão informada.</p>
        <h2>O que são alinhadores transparentes?</h2>
        <p>Os alinhadores transparentes são dispositivos ortodônticos feitos de plástico transparente e moldados sob medida para os dentes do paciente. Eles são projetados para mover os dentes gradualmente para a posição desejada, sendo praticamente invisíveis quando usados. Os alinhadores são removíveis, o que facilita a higiene bucal e a alimentação.</p>
        <h2>O que são aparelhos convencionais?</h2>
        <p>Os aparelhos convencionais, também conhecidos como aparelhos fixos, consistem em brackets (bráquetes) colados aos dentes e conectados por fios metálicos. Eles aplicam pressão constante nos dentes para movê-los para a posição correta. Os aparelhos convencionais são visíveis e não podem ser removidos pelo paciente.</p>
        <h2>Vantagens dos alinhadores transparentes</h2>
        <ul>
          <li><strong>Estética:</strong> Os alinhadores são praticamente invisíveis, tornando-os uma opção mais discreta para adultos e adolescentes.</li>  
          <li><strong>Conforto:</strong> Os alinhadores são feitos de plástico suave, o que reduz o desconforto e a irritação nas gengivas e bochechas.</li>
          <li><strong>Removíveis:</strong> Os alinhadores podem ser removidos para comer, escovar os dentes e usar fio dental, facilitando a higiene bucal.</li>
          <li><strong>Menos consultas:</strong> Os pacientes geralmente precisam visitar o dentista com menos frequência para ajustes, pois os alinhadores são trocados a cada duas semanas.</li>
        </ul>
        <h2>Vantagens dos aparelhos convencionais</h2>
        <ul>
          <li><strong>Versatilidade:</strong> Os aparelhos convencionais podem corrigir uma ampla gama de problemas ortodônticos, incluindo casos mais complexos.</li>
          <li><strong>Maior controle:</strong> O dentista tem mais controle sobre o movimento dos dentes, o que pode ser benéfico em casos complicados.</li>
          <li><strong>Tratamento mais rápido:</strong> Em alguns casos, os aparelhos convencionais podem oferecer resultados mais rápidos do que os alinhadores transparentes.</li>
          <li><strong>Menos responsabilidade do paciente:</strong> Como os aparelhos são fixos, não há risco de o paciente esquecer de usar o aparelho ou não seguir as instruções corretamente.</li>
        </ul>
        <h2>Desvantagens dos alinhadores transparentes</h2>
        <ul>
          <li><strong>Limitações de tratamento:</strong> Os alinhadores podem não ser adequados para todos os casos, especialmente os mais complexos.</li>
          <li><strong>Responsabilidade do paciente:</strong> Os alinhadores devem ser usados por pelo menos 20 a 22 horas por dia para serem eficazes, o que requer disciplina do paciente.</li>
          <li><strong>Troca frequente:</strong> Os alinhadores precisam ser trocados a cada duas semanas, o que pode ser inconveniente para alguns pacientes.</li>
        </ul>
        <h2>Desvantagens dos aparelhos convencionais</h2>
        <ul>
          <li><strong>Estética:</strong> Os aparelhos convencionais são visíveis e podem causar desconforto estético para alguns pacientes.</li>
          <li><strong>Conforto:</strong> Os brackets e fios podem causar irritação nas gengivas e bochechas, especialmente no início do tratamento.</li>
          <li><strong>Dificuldade na higiene bucal:</strong> A escovação e o uso do fio dental podem ser mais difíceis com aparelhos fixos, aumentando o risco de cáries e problemas gengivais.</li>
          <li><strong>Mais consultas:</strong> Os pacientes precisam visitar o dentista com mais frequência para ajustes e manutenção do aparelho.</li>
        </ul>
        <h2>Conclusão</h2>
        <p>A escolha entre alinhadores transparentes e aparelhos convencionais depende das necessidades individuais de cada paciente. Os alinhadores transparentes são uma excelente opção para quem busca um tratamento estético e confortável, enquanto os aparelhos convencionais podem ser mais adequados para casos mais complexos.</p>
        <p>Na Lounge Odontologia, contamos com uma equipe de especialistas em ortodontia que pode ajudá-lo a escolher a melhor opção para o seu caso. Agende uma consulta e descubra como podemos transformar o seu sorriso!</p>
      `,
      relatedPosts: [1, 2, 5],
      seo: {
        title:
          "Alinhadores Transparentes vs. Aparelhos Convencionais | Lounge Odontologia",
        description:
          "Descubra as diferenças entre alinhadores transparentes e aparelhos convencionais. Conheça as vantagens e desvantagens de cada método.",
        keywords:
          "alinhadores transparentes, aparelhos convencionais, ortodontia, tratamento ortodôntico, dentista águas claras",
      },
    },
    "clareamento-dental-tipos-e-cuidados": {
      title: "Clareamento Dental: Tipos e Cuidados",
      category: "Estética Dental",
      image: `${imgClareamento}`,
      content: `
        <p>O clareamento dental é um dos procedimentos estéticos mais procurados na odontologia. Ele visa melhorar a cor dos dentes, proporcionando um sorriso mais branco e radiante. Neste artigo, vamos explorar os diferentes tipos de clareamento dental, como funcionam e quais cuidados são necessários para manter os resultados.</p>
        <h2>O que é clareamento dental?</h2>
        <p>O clareamento dental é um procedimento que utiliza agentes clareadores para remover manchas e descolorações dos dentes. Ele pode ser realizado em consultório ou em casa, dependendo do método escolhido e das necessidades do paciente.</p>
        <h2>Tipos de clareamento dental</h2>
        <h3>1. Clareamento em consultório</h3>
        <p>O clareamento em consultório é realizado por um dentista e utiliza agentes clareadores mais potentes. O procedimento geralmente envolve a aplicação de um gel clareador nos dentes, seguido de uma fonte de luz que potencializa o efeito do gel. Este método oferece resultados rápidos e visíveis em uma única sessão.</p>
        <h3>2. Clareamento em casa</h3>
        <p>O clareamento em casa é realizado pelo próprio paciente, utilizando moldeiras personalizadas e gel clareador. O dentista fornece as instruções sobre como usar o gel e por quanto tempo. Este método pode levar mais tempo para mostrar resultados, mas é uma opção conveniente e econômica.</p>
        <h3>3. Clareamento a laser</h3>
        <p>O clareamento a laser é uma técnica avançada que utiliza um laser para ativar o gel clareador aplicado nos dentes. Este método oferece resultados rápidos e eficazes, mas pode ser mais caro do que os outros métodos.</p>
        <h2>Cuidados após o clareamento dental</h2>
        <p>Após o clareamento dental, é importante seguir algumas orientações para manter os resultados e evitar sensibilidade:</p>
        <ul>
          <li>Evitar alimentos e bebidas que possam manchar os dentes, como café, chá, vinho tinto e refrigerantes, por pelo menos 48 horas após o procedimento.</li>
          <li>Evitar fumar ou usar produtos de tabaco, pois podem causar manchas nos dentes.</li>
          <li>Manter uma boa higiene bucal, escovando os dentes pelo menos duas vezes ao dia e usando fio dental diariamente.</li>
          <li>Utilizar cremes dentais clareadores com moderação, pois o uso excessivo pode causar desgaste do esmalte dental.</li>
          <li>Consultar o dentista regularmente para avaliações e limpezas profissionais.</li>
          <li>Se sentir sensibilidade dental, informe ao dentista, que pode recomendar produtos específicos para aliviar o desconforto.</li>
        </ul>
        <h2>Conclusão</h2>  
        <p>O clareamento dental é uma excelente opção para quem deseja melhorar a estética do sorriso. Com os cuidados adequados, é possível obter resultados duradouros e satisfatórios. Na Lounge Odontologia, contamos com profissionais especializados em clareamento dental e tecnologia de ponta para oferecer o melhor tratamento. Agende uma consulta e descubra como podemos transformar o seu sorriso!</p>
      `,
      relatedPosts: [1, 2, 3],
      seo: {
        title: "Clareamento Dental: Tipos e Cuidados | Lounge Odontologia",
        description:
          "Descubra os diferentes tipos de clareamento dental e como manter os resultados. Conheça os cuidados necessários para um sorriso radiante.",
        keywords:
          "clareamento dental, tipos de clareamento, cuidados clareamento, estética dental, dentista águas claras",
      },
    },
    "como-prevenir-a-carie-dental-em-todas-as-idades": {
      title: "Como prevenir a cárie dental em todas as idades",
      category: "Saúde Bucal",
      image: `${imgCarie}`,
      content: `
        <p>A cárie dental é uma das doenças bucais mais comuns e afeta pessoas de todas as idades. Ela ocorre quando as bactérias presentes na boca produzem ácidos que atacam o esmalte dental, levando à formação de cavidades. A boa notícia é que a cárie é uma doença prevenível. Neste artigo, vamos discutir como prevenir a cárie dental em todas as idades.</p>
        
        <h2>1. Manter uma boa higiene bucal</h2>
        <p>A escovação regular dos dentes é fundamental para prevenir a cárie. Escove os dentes pelo menos duas vezes ao dia, utilizando um creme dental com flúor. O fio dental deve ser usado diariamente para remover a placa bacteriana entre os dentes e abaixo da linha da gengiva.</p>
        <h2>2. Alimentação saudável</h2>
        <p>Uma dieta equilibrada e saudável é essencial para a saúde bucal. Evite o consumo excessivo de açúcares e carboidratos, que podem alimentar as bactérias causadoras da cárie. Prefira alimentos ricos em fibras, frutas, vegetais e laticínios, que ajudam a fortalecer os dentes.</p>
        <h2>3. Visitas regulares ao dentista</h2>
        <p>Consultas regulares ao dentista são fundamentais para a prevenção da cárie. O dentista pode realizar limpezas profissionais, aplicar flúor e identificar problemas precocemente, evitando que se tornem mais sérios.</p>
        <h2>4. Uso de selantes dentais</h2>
        <p>Os selantes dentais são uma camada protetora aplicada nas superfícies de mastigação dos dentes posteriores. Eles ajudam a prevenir a cárie, especialmente em crianças e adolescentes, que são mais suscetíveis a esse tipo de problema.</p>
        <h2>5. Evitar bebidas açucaradas</h2>
        <p>Bebidas açucaradas, como refrigerantes e sucos industrializados, podem aumentar o risco de cárie dental. Prefira água ou bebidas sem açúcar e evite o consumo excessivo de bebidas ácidas, que podem desgastar o esmalte dental.</p>
        <h2>6. Uso de enxaguantes bucais</h2>
        <p>Os enxaguantes bucais com flúor podem ajudar a fortalecer o esmalte dental e prevenir a cárie. Consulte seu dentista para saber qual é o melhor enxaguante para você.</p>
        <h2>7. Evitar o tabagismo</h2>
        <p>O tabagismo não só prejudica a saúde bucal, mas também aumenta o risco de cárie e doenças gengivais. Se você fuma, considere parar e procure ajuda profissional para isso.</p>
        <h2>8. Cuidados especiais para crianças</h2>
        <p>As crianças são mais suscetíveis à cárie dental, por isso é importante ensinar desde cedo a importância da higiene bucal. Supervisione a escovação dos dentes e leve seu filho ao dentista regularmente. Além disso, evite dar mamadeiras com líquidos açucarados antes de dormir.</p>
        <h2>9. Cuidados especiais para idosos</h2>
        <p>Os idosos também estão em risco de desenvolver cáries, especialmente aqueles que usam próteses dentárias. É importante manter uma boa higiene bucal e visitar o dentista regularmente para garantir a saúde dos dentes naturais e das próteses.</p>
        <h2>10. Conclusão</h2>
        <p>A prevenção da cárie dental é fundamental para manter a saúde bucal em todas as idades. Com hábitos saudáveis, boa higiene bucal e visitas regulares ao dentista, é possível evitar esse problema e garantir um sorriso saudável e bonito.</p>
        <p>Na Lounge Odontologia, contamos com uma equipe de profissionais especializados em saúde bucal e prevenção. Agende uma consulta e descubra como podemos ajudar você a manter um sorriso saudável!</p>
      `,
      relatedPosts: [1, 2, 3],
      seo: {
        title:
          "Como prevenir a cárie dental em todas as idades | Lounge Odontologia",
        description:
          "Descubra como prevenir a cárie dental em todas as idades. Dicas de higiene bucal, alimentação saudável e cuidados especiais.",
        keywords:
          "prevenção cárie dental, saúde bucal, cuidados dentários, dentista águas claras",
      },
    },
    "voce-sabia": {
      title:
        "Você sabia que a saúde bucal está diretamente ligada à saúde geral do corpo?",
      category: "Saúde Bucal",
      image: `${imgSabia}`,
      content: `
        <p>A saúde bucal vai muito além de um sorriso bonito. Estudos mostram que problemas dentários, como gengivite e periodontite, podem estar associados a doenças sistêmicas, como diabetes, doenças cardíacas e até mesmo complicações na gravidez. Isso acontece porque as bactérias presentes na boca podem entrar na corrente sanguínea e afetar outras partes do corpo.</p>
        <p>Por isso, é fundamental manter uma boa higiene bucal, escovando os dentes pelo menos duas vezes ao dia, usando fio dental diariamente e realizando consultas regulares ao dentista. Além disso, uma alimentação saudável e equilibrada também contribui para a saúde bucal e geral.</p>
        <p>Na Lounge Odontologia, acreditamos que a prevenção é o melhor caminho para garantir a saúde do seu sorriso e do seu corpo. Agende uma consulta e descubra como podemos ajudar você a manter uma saúde bucal impecável!</p>
        <h2>Fatores que afetam a saúde bucal e geral</h2>
        <ul>
          <li><strong>Tabagismo:</strong> O uso de tabaco está associado a doenças gengivais e câncer bucal.</li>
          <li><strong>Alimentação:</strong> Dietas ricas em açúcares e carboidratos aumentam o risco de cáries.</li>
          <li><strong>Estresse:</strong> O estresse pode levar ao bruxismo, que causa desgaste dental e dor.</li>
          <li><strong>Doenças sistêmicas:</strong> Condições como diabetes e hipertensão podem afetar a saúde bucal.</li>
          <li><strong>Medicamentos:</strong> Alguns medicamentos podem causar boca seca, aumentando o risco de cáries.</li>
          <li><strong>Idade:</strong> A saúde bucal pode piorar com o envelhecimento, tornando a prevenção ainda mais importante.</li>
        </ul>
        <h2>Importância da saúde bucal</h2>
        <p>Manter uma boa saúde bucal é essencial para a qualidade de vida. Além de prevenir doenças, uma boca saudável contribui para a autoestima e o bem-estar emocional. Um sorriso bonito pode abrir portas e criar oportunidades, tanto pessoais quanto profissionais.</p>
        <p>Além disso, a saúde bucal está diretamente ligada à saúde geral do corpo. Problemas dentários podem afetar a digestão, a fala e até mesmo a qualidade do sono. Portanto, cuidar da saúde bucal é cuidar da saúde como um todo.</p>
        <h2>Conclusão</h2>
        <p>A saúde bucal é um reflexo da saúde geral do corpo. Manter uma boa higiene bucal, realizar consultas regulares ao dentista e adotar hábitos saudáveis são fundamentais para garantir um sorriso bonito e saudável.</p>
        <p>Na Lounge Odontologia, estamos comprometidos em oferecer o melhor atendimento e cuidados para a sua saúde bucal. Agende uma consulta e descubra como podemos ajudar você a manter um sorriso saudável e bonito!</p>
        
      
      `,
      relatedPosts: [1, 2, 3],
      seo: {
        title:
          "Você sabia que a saúde bucal está diretamente ligada à saúde geral do corpo? | Lounge Odontologia",
        description:
          "Descubra como a saúde bucal pode afetar sua saúde geral. Dicas de higiene bucal e cuidados para um sorriso saudável.",
        keywords:
          "saúde bucal, saúde geral, prevenção dental, dentista águas claras",
      },
    },
  };

  const postData = blogPostsData[slug] || {
    title: "Post não encontrado",
    category: "",
    image: "/images/blog/default.jpg",
    content: "<p>O post solicitado não foi encontrado.</p>",
    relatedPosts: [],
    seo: {
      title: "Post não encontrado | Lounge Odontologia",
      description:
        "O post solicitado não foi encontrado no blog da Lounge Odontologia.",
      keywords: "lounge odontologia, blog odontologia",
    },
  };

  const allPosts = [
    {
      id: 1,
      title: "Lentes de Contato Dental: Tudo o que você precisa saber",
      excerpt:
        "Descubra como as lentes de contato dental podem transformar seu sorriso de forma rápida e minimamente invasiva, proporcionando resultados naturais e duradouros.",
      category: "Estética Dental",
      image: `${imgLentes}`,
      video: `${videoLentes}`,
      slug: "lentes-de-contato-dental-tudo-que-voce-precisa-saber",
    },

    {
      id: 2,
      title: "Implantes Dentários: Mitos e Verdades",
      excerpt:
        "Esclareça suas dúvidas sobre implantes dentários e conheça os mitos e verdades sobre este procedimento que revolucionou a odontologia moderna.",
      category: "Implantodontia",
      image: `${imgImplantes}`,
      slug: "implantes-dentarios-mitos-e-verdades",
    },

    {
      id: 3,
      title: "Alinhadores Transparentes vs. Aparelhos Convencionais",
      excerpt:
        "Conheça as diferenças entre alinhadores transparentes e aparelhos convencionais para decidir qual é a melhor opção para o seu caso.",
      category: "Ortodontia",
      image: `${imgAlinhadores}`,
      slug: "alinhadores-transparentes-vs-aparelhos-convencionais",
    },

    {
      id: 4,
      title: "Clareamento Dental: Tipos e Cuidados",
      excerpt:
        "Saiba mais sobre os diferentes tipos de clareamento dental disponíveis e os cuidados necessários para manter seu sorriso branco e saudável.",
      category: "Estética Dental",
      image: `${imgClareamento}`,
      slug: "clareamento-dental-tipos-e-cuidados",
    },

    {
      id: 5,
      title: "Como prevenir a cárie dental em todas as idades",
      excerpt:
        "Descubra as melhores práticas para prevenir a cárie dental em crianças, adultos e idosos, garantindo uma saúde bucal duradoura.",
      category: "Prevenção",
      image: `${imgCarie}`,
      slug: "como-prevenir-a-carie-dental-em-todas-as-idades",
    },

    {
      id: 6,
      title:
        "Você sabia que a saúde bucal está diretamente ligada à saúde geral do corpo?",
      excerpt:
        "Você sabia que a saúde bucal e a saúde do corpo estão conectadas?.",
      category: "Você sabia?",
      image: `${imgSabia}`,
      slug: "voce-sabia",
    },
  ];

  const relatedPostsData = postData.relatedPosts
    ? allPosts.filter((post) => postData.relatedPosts.includes(post.id))
    : [];

  return (
    <>
      <SEO
        title={postData.seo.title}
        description={postData.seo.description}
        keywords={postData.seo.keywords}
        canonicalUrl={`https://loungeodontologia.com.br/blog/${slug}`}
        ogImage={
          postData.featuredImage ||
          "https://loungeodontologia.com.br/assets/lentes-de-contato-BZCYhB8J.svg"
        }
        ogImageAlt={postData.title}
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Início",
                item: "https://loungeodontologia.com.br/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Blog",
                item: "https://loungeodontologia.com.br/blog",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: postData.title,
                item: `https://loungeodontologia.com.br/blog/${slug}`,
              },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: postData.title,
            image: postData.image,
            author: {
              "@type": "Person",
              name: postData.author || "Equipe Lounge Odontologia",
            },
            datePublished: "2025-01-01",
            dateModified: "2025-01-01",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://loungeodontologia.com.br/blog/${slug}`,
            },
            publisher: {
              "@type": "Organization",
              name: "Lounge Odontologia",
              logo: {
                "@type": "ImageObject",
                url: "https://loungeodontologia.com.br/logo.png",
              },
            },
            description: postData.seo.description,
          },
        ]}
      />
      <PageHeader>
        <div className="container">
          <PageTitle>{postData.title}</PageTitle>
        </div>
      </PageHeader>

      <PageContainer>
        <ContentContainer>
          <PostImage>
            <img src={postData.image} alt={postData.title} loading="lazy" />
          </PostImage>

          <PostMeta>
            <MetaItem>
              <FaTag /> {postData.category}
            </MetaItem>
          </PostMeta>

          <PostContent dangerouslySetInnerHTML={{ __html: postData.content }} />

          <ShareSection>
            <ShareTitle>Compartilhe este artigo</ShareTitle>
            <ShareButtons>
              <ShareButton
                href={`https://www.facebook.com/sharer/sharer.php?u=https://loungeodontologia.com.br/blog/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="facebook"
                aria-label="Compartilhar no Facebook"
              >
                <FaFacebook />
              </ShareButton>
              <ShareButton
                href={`https://twitter.com/intent/tweet?url=https://loungeodontologia.com.br/blog/${slug}&text=${postData.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="twitter"
                aria-label="Compartilhar no Twitter"
              >
                <FaTwitter />
              </ShareButton>
              <ShareButton
                href={`https://www.linkedin.com/shareArticle?mini=true&url=https://loungeodontologia.com.br/blog/${slug}&title=${postData.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin"
                aria-label="Compartilhar no LinkedIn"
              >
                <FaLinkedin />
              </ShareButton>
              <ShareButton
                href={`https://api.whatsapp.com/send?text=${postData.title} https://loungeodontologia.com.br/blog/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp"
                aria-label="Compartilhar no WhatsApp"
              >
                <FaWhatsapp />
              </ShareButton>
            </ShareButtons>
          </ShareSection>

          {relatedPostsData.length > 0 && (
            <RelatedPosts>
              <RelatedTitle>Posts Relacionados</RelatedTitle>
              <RelatedGrid>
                {relatedPostsData.map((post) => (
                  <RelatedCard key={post.id}>
                    <RelatedImage>
                      <img src={post.image} alt={post.title} loading="lazy" />
                    </RelatedImage>
                    <RelatedContent>
                      <RelatedPostTitle>
                        <a href={`/blog/${post.slug}`}>{post.title}</a>
                      </RelatedPostTitle>
                    </RelatedContent>
                  </RelatedCard>
                ))}
              </RelatedGrid>
            </RelatedPosts>
          )}
        </ContentContainer>
      </PageContainer>
    </>
  );
};

export default BlogPostPage;
