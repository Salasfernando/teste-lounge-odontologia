import React from 'react';
import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import imgLentes from '../assets/images/lentes-de-contato.svg';
import imgImplantes from '../assets/images/implante.svg';
import imgAlinhadores from '../assets/images/alinhadores.jpeg';
import imgClareamento from '../assets/images/Clareamento.svg';
import imgCaries from '../assets/images/carie.svg';
import imgSabia from '../assets/images/voce-sabia.svg';


const PageContainer = styled.div`

  padding: 10px 0 100px;

  @media (max-width: 576px) {
    padding: 0  0 100px;
  }

  @media (max-width: 768px) {
    padding: 10px 20px 100px;

    margin: 0 auto;
    width: 90%;
  }

  
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
  background-color: var(--primary-color);
  padding: 100px 0 90px;
  color: white;
  
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
`;

const PageDescription = styled.p`
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
  }
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const BlogCard = styled.article`
  background-color: white;
  border-radius: 9px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: var(--transition);
  height: 100%;
  max-width: 320px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    
    .blog-image img {
      transform: scale(1.03);
    }
  }
`;

const BlogImage = styled.div`
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: linear-gradient(180deg, #eef2f5 0%, #f7f7f4 100%);
  padding: 10px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    transition: transform 0.5s ease;
  }

  @media (max-width: 768px) {
    aspect-ratio: 4 / 3;
    padding: 8px;
  }
`;

const BlogContent = styled.div`
  padding: 16px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const BlogMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 10px;
  font-size: 0.82rem;
  color: var(--gray-color);
`;

const MetaItem = styled.span`
  display: flex;
  align-items: center;
  margin-right: 14px;
  margin-bottom: 4px;
  
  svg {
    margin-right: 5px;
    color: var(--primary-color);
  }
`;

const BlogTitle = styled.h2`
  font-size: 1.08rem;
  margin-bottom: 10px;
  
  a {
    color: var(--primary-color);
    transition: var(--transition);
    
    &:hover {
      color: var(--secondary-color);
    }
  }
`;

const BlogExcerpt = styled.p`
  margin-bottom: 14px;
  font-size: 0.95rem;
  line-height: 1.55;
  flex-grow: 1;

  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ReadMoreLink = styled(Link)`
  display: inline-block;
  color: var(--primary-color);
  font-weight: 600;
  font-size: 0.95rem;
  position: relative;
  padding-bottom: 5px;
  align-self: flex-start;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--secondary-color);
    transition: var(--transition);
  }
  
  &:hover {
    color: var(--secondary-color);
    
    &:after {
      width: 100%;
    }
  }
`;

const ShareActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.55rem;
`;

const ShareButton = styled.a`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    color: white;
  }

  &.facebook {
    background: #1877f2;
  }

  &.linkedin {
    background: #0a66c2;
  }

  &.whatsapp {
    background: #25d366;
  }
`;

const BlogPage = () => {

  const blogPosts = [
    {
      id: 1,
      title: 'Lentes de Contato Dental: Tudo o que você precisa saber',
      excerpt: 'Descubra como as lentes de contato dental podem transformar seu sorriso de forma rápida e minimamente invasiva, proporcionando resultados naturais e duradouros.',
      //date: '15 de março de 2025',
      //author: 'Dr. Murilo Salas',
      //category: 'Estética Dental',
      image: `${imgLentes}`,
      slug: 'lentes-de-contato-dental-tudo-que-voce-precisa-saber'
    },

    {
      id: 2,
      title: 'Implantes Dentários: Mitos e Verdades',
      excerpt: 'Esclareça suas dúvidas sobre implantes dentários e conheça os mitos e verdades sobre este procedimento que revolucionou a odontologia moderna.',
      //date: '28 de fevereiro de 2025',
      //author: 'Dr. Murilo Salas',
      //category: 'Implantodontia',
      image: `${imgImplantes}`,
      slug: 'implantes-dentarios-mitos-e-verdades'
    },

    {
      id: 3,
      title: 'Alinhadores Transparentes vs. Aparelhos Convencionais',
      excerpt: 'Conheça as diferenças entre alinhadores transparentes e aparelhos convencionais para decidir qual é a melhor opção para o seu caso.',
      //date: '25 de janeiro de 2025',
      // author: 'Dr. Murilo Salas',
      //category: 'Ortodontia',
      image: `${imgAlinhadores}`,
      slug: 'alinhadores-transparentes-vs-aparelhos-convencionais'
    },

    {
      id: 4,
      title: 'Clareamento Dental: Tipos e Cuidados',
      excerpt: 'Saiba mais sobre os diferentes tipos de clareamento dental disponíveis e os cuidados necessários para manter seu sorriso branco e saudável.',
      //date: '5 de janeiro de 2025',
      //author: 'Dr. Murilo Salas',
      //category: 'Estética Dental',
      image: `${imgClareamento}`,
      slug: 'clareamento-dental-tipos-e-cuidados'
    },

    {
      id: 5,
      title: 'Como prevenir a cárie dental em todas as idades',
      excerpt: 'Descubra as melhores práticas para prevenir a cárie dental em crianças, adultos e idosos, garantindo uma saúde bucal duradoura.',
      //date: '15 de dezembro de 2024',
      //author: 'Dr. Murilo Salas',
      //category: 'Prevenção',
      image: `${imgCaries}`,
      slug: 'como-prevenir-a-carie-dental-em-todas-as-idades'
    },

    {
      id: 6,
      title: 'Você sabia que a saúde bucal está diretamente ligada à saúde geral do corpo?',
      excerpt: 'Você sabia que a saúde bucal e a saúde do corpo estão conectadas?.',
      //date: '20 de novembro de 2024',
      //author: 'Dr. Murilo Salas',
      //category: 'Você sabia?',
      image: `${imgSabia}`,
      slug: 'voce-sabia'
    }
  ];

  return (
    <>
    <SEO
        title="Blog | Lounge Odontologia - Artigos sobre Saúde Bucal"
        description="Confira nosso blog com artigos informativos sobre saúde bucal, procedimentos odontológicos e dicas para manter seu sorriso saudável e bonito."
        keywords="sobre lounge odontologia, dentista águas claras, clínica odontológica brasília, dr murilo salas, equipe odontológica"
        canonicalUrl="https://loungeodontologia.com.br/blog"
        ogImage="https://loungeodontologia.com.br/assets/imgMurilo-removebg-CI23ruVf.png"
        ogImageAlt="Blog da Lounge Odontologia"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Início", "item": "https://loungeodontologia.com.br/"},
            {"@type": "ListItem", "position": 2, "name": "Blog", "item": "https://loungeodontologia.com.br/blog"}
          ]
        }}
      />
      <PageHeader>
        <div className="container">
          <PageTitle>Blog</PageTitle>
          <PageDescription>
            Compartilhamos conhecimento e informações relevantes sobre saúde bucal,
            procedimentos odontológicos e cuidados com o sorriso.
          </PageDescription>
        </div>
      </PageHeader>

      <PageContainer>
        <div className="container">
          <BlogGrid>
            {blogPosts.map(post => (
              <BlogCard key={post.id}>

                <BlogImage className="blog-image">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                  />
                </BlogImage>
                <BlogContent>
                  <BlogMeta>
                    <MetaItem>{post.date}</MetaItem>
                    <MetaItem>{post.author}</MetaItem>
                    <MetaItem>{post.category}</MetaItem>
                  </BlogMeta>
                  <BlogTitle>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </BlogTitle>
                  <BlogExcerpt>{post.excerpt}</BlogExcerpt>
                  <ReadMoreLink to={`/blog/${post.slug}`}>Ler mais</ReadMoreLink>
                  <ShareActions>
                    <ShareButton
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://loungeodontologia.com.br/blog/${post.slug}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="facebook"
                      aria-label={`Compartilhar ${post.title} no Facebook`}
                    >
                      <FaFacebookF size={14} />
                    </ShareButton>
                    <ShareButton
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`https://loungeodontologia.com.br/blog/${post.slug}`)}&title=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="linkedin"
                      aria-label={`Compartilhar ${post.title} no LinkedIn`}
                    >
                      <FaLinkedinIn size={14} />
                    </ShareButton>
                    <ShareButton
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${post.title} https://loungeodontologia.com.br/blog/${post.slug}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp"
                      aria-label={`Compartilhar ${post.title} no WhatsApp`}
                    >
                      <FaWhatsapp size={14} />
                    </ShareButton>
                  </ShareActions>
                </BlogContent>
              </BlogCard>
            ))}
          </BlogGrid>
        </div>
      </PageContainer>
    </>
  );
};

export default BlogPage;
