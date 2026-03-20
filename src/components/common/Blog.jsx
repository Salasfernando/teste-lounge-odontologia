import React from 'react';
import styled from 'styled-components';
import { FaCalendarAlt, FaUser, FaTag, FaFacebookF, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import imgLentes from '../../assets/images/lentes-de-contato.svg';
import imgImplantes from '../../assets/images/implante.svg';
import imgAlinhadores from '../../assets/images/alinhadores.jpeg';


const BlogSection = styled.section`
  background-color: var(--light-color);

  padding: 50px 0 50px 0;
  

  @media (max-width: 768px) {
    padding: 60px 0;
  }
  @media (max-width: 576px) {
    padding: 40px 0;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 60px;
  

  @media (max-width: 768px) {
    margin-bottom: 40px;
  }
  @media (max-width: 576px) {
    margin-bottom: 30px;
  }
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--text-subtitle-color);
  margin-bottom: 15px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionDescription = styled.p`
  margin-bottom: 0;
  color: var(--primary-color);
  

`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 14px;
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
    gap: 16px;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    gap: 15px;
    
  }
`;

const BlogCard = styled.article`
  background-color: white;
  border-radius: 9px;
  box-shadow: 0 5px 20px var(--primary-color);
  overflow: hidden;
  transition: var(--transition);
  height: 100%;
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 992px) {
    width: 100%;
    margin: 0 auto;
  }
  
  @media (max-width: 768px) {
    width: 90%;
    margin: 0 auto;
}
  @media (max-width: 576px) {
    width: 90%;
    margin: 0 auto;
  }
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    
    .blog-image img {
      transform: scale(1.1);
    }

  }
    
`;

const BlogImage = styled.div`
  height: 300px;
  overflow: hidden;

  @media (max-width: 992px) {
    height: 280px;
  }

  @media (max-width: 768px) {
    height: 250px;
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
    transition: transform 0.5s ease;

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

const BlogTitle = styled.h3`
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
  width: 26px;
  height: 26px;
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

const ViewAllButton = styled(Link)`
  display: block;
  width: fit-content;
  margin: 50px auto 0;
  background-color: var(--primary-color);
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  
  &:hover {
    background-color: var(--dark-color);
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const ConversionCTA = styled.a`
  display: block;
  margin: 90px auto 0;
  background-color: #25d366;
  color: white;
  padding: 11px 24px;
  border-radius: 50px;
  text-align: center;
  text-decoration: none;
  font-weight: 700;
  transition: var(--transition);
  animation: pulse 2s infinite;

  @keyframes pulse {
    0%   { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
    70%  { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
    100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
  }

  &:hover {
    background-color: #128c7e;
    color: white;
    transform: translateY(-2px);
  }
`;

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Lentes de Contato Dental: Tudo o que você precisa saber',
      excerpt: 'Descubra como as lentes de contato dental podem transformar seu sorriso de forma rápida e minimamente invasiva, proporcionando resultados naturais e duradouros.',
      date: '15 de março de 2025',
      author: 'Dr. Murilo Salas',
      category: 'Estética Dental',
      image: `${imgLentes}`,
      slug: 'lentes-de-contato-dental-tudo-que-voce-precisa-saber'
    },
    {
      id: 2,
      title: 'Implantes Dentários: Mitos e Verdades',
      excerpt: 'Esclareça suas dúvidas sobre implantes dentários e conheça os mitos e verdades sobre este procedimento que revolucionou a odontologia moderna.',
      date: '28 de fevereiro de 2025',
      author: 'Dr. Murilo Salas',
      category: 'Implantodontia',
      image: `${imgImplantes}`,
      slug: 'implantes-dentarios-mitos-e-verdades'
    },
    {
      id: 4,
      title: 'Alinhadores Transparentes vs. Aparelhos Convencionais',
      excerpt: 'Conheça as diferenças entre alinhadores transparentes e aparelhos convencionais para decidir qual é a melhor opção para o seu caso.',
      date: '25 de janeiro de 2025',
      author: 'Dr. Murilo Salas',
      category: 'Ortodontia',
      image: `${imgAlinhadores}`,
      slug: 'alinhadores-transparentes-vs-aparelhos-convencionais'
    },
  ];

  return (
    <BlogSection id="blog">
      <div className="container">
        <SectionHeader>
          <SectionTitle>Conteúdos que apoiam sua decisão</SectionTitle>
          <SectionDescription>
            Nosso blog ajuda você a entender melhor os tratamentos, sem substituir
            a avaliação individual com nossa equipe.
          </SectionDescription>
        </SectionHeader>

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
                  <MetaItem>
                    <FaCalendarAlt /> <span>{post.date}</span>
                  </MetaItem>
                  <MetaItem>
                    <FaUser /> <span>{post.author}</span>
                  </MetaItem>
                  <MetaItem>
                    <FaTag /> <span>{post.category}</span>
                  </MetaItem>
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
                    <FaFacebookF size={13} />
                  </ShareButton>
                  <ShareButton
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`https://loungeodontologia.com.br/blog/${post.slug}`)}&title=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin"
                    aria-label={`Compartilhar ${post.title} no LinkedIn`}
                  >
                    <FaLinkedinIn size={13} />
                  </ShareButton>
                  <ShareButton
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${post.title} https://loungeodontologia.com.br/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whatsapp"
                    aria-label={`Compartilhar ${post.title} no WhatsApp`}
                  >
                    <FaWhatsapp size={13} />
                  </ShareButton>
                </ShareActions>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>

        <ViewAllButton to="/blog">Ver todos os artigos</ViewAllButton>
        <ConversionCTA
          href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o"
          target="_blank"
          rel="noopener noreferrer"
        >
          Quero agendar minha avaliação
        </ConversionCTA>
      </div>
    </BlogSection>
  );
};

export default Blog;
