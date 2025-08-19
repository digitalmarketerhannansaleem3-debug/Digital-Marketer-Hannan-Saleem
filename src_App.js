import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import {
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Inter', Arial, sans-serif;
    background: #090909;
    color: #fff;
    scroll-behavior: smooth;
  }
  * { box-sizing: border-box; }
`;

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Section = styled.section`
  padding: 80px 0 60px;
  @media (max-width: 600px) {
    padding: 50px 0 30px;
  }
`;

const Hero = styled(Section)`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  min-height: 90vh;
  background: #0c0c0c;
  border-bottom: 1px solid #222;
`;

const HeroContent = styled.div`
  flex: 2;
  z-index: 2;
`;

const HeroTitle = styled.h1`
  font-size: 2.7rem;
  font-weight: bold;
  line-height: 1.15;
  margin: 0 0 18px 0;
  letter-spacing: -1px;
`;

const HeroSub = styled.p`
  font-size: 1.27rem;
  color: #cfcfcf;
  margin-bottom: 32px;
  max-width: 480px;
`;

const HeroBtn = styled.a`
  display: inline-block;
  padding: 17px 37px;
  background: #fff;
  color: #090909;
  border-radius: 40px;
  font-weight: 700;
  font-size: 1.1rem;
  text-decoration: none;
  transition: 0.2s;
  box-shadow: 0 4px 32px 0 #0003;
  &:hover { background: #ededed; }
`;

const HeroImg = styled.img`
  flex: 1;
  min-width: 220px;
  max-width: 280px;
  width: 100%;
  border-radius: 50%;
  border: 5px solid #fff;
  object-fit: cover;
  margin-left: 50px;
  box-shadow: 0 2px 24px 0 #0005;
  @media (max-width: 900px) {
    margin: 40px 0 0 0;
    max-width: 220px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.1rem;
  font-weight: 700;
  margin-bottom: 20px;
  letter-spacing: -0.5px;
`;

const AboutText = styled.p`
  color: #bdbdbd;
  font-size: 1.13rem;
  margin-bottom: 18px;
`;

const SkillsList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  padding: 0;
  margin: 0;
`;

const Skill = styled.li`
  background: #181818;
  color: #fff;
  border-radius: 30px;
  padding: 9px 22px;
  font-weight: 500;
  font-size: 1rem;
  margin-bottom: 8px;
  border: 1px solid #262626;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 32px;
`;

const ServiceCard = styled.div`
  background: #111;
  border-radius: 18px;
  padding: 32px 25px 25px;
  box-shadow: 0 2px 16px 0 #0002;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border: 1.5px solid #191919;
  transition: transform 0.18s;
  &:hover { transform: translateY(-6px) scale(1.03); }
`;

const ServiceIcon = styled.div`
  font-size: 2.3rem;
  margin-bottom: 20px;
  color: #fff;
`;

const ServiceTitle = styled.h3`
  font-size: 1.13rem;
  font-weight: 600;
  margin: 0 0 7px 0;
`;

const ServiceDesc = styled.p`
  font-size: 0.99rem;
  color: #cfcfcf;
  margin: 0;
`;

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 26px;
`;

const PortfolioCard = styled.div`
  background: #121212;
  border-radius: 15px;
  padding: 28px 22px;
  border-left: 4px solid #fff;
  color: #fff;
  font-weight: 500;
  font-size: 1.09rem;
  box-shadow: 0 1px 8px 0 #0002;
`;

const ExperienceList = styled.ul`
  list-style: none;
  font-size: 1.12rem;
  color: #bcbcbc;
  padding: 0;
  margin: 0;
`;

const ExperienceItem = styled.li`
  margin-bottom: 12px;
  font-weight: 500;
`;

const ContactGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  align-items: flex-start;
`;

const ContactBlock = styled.div`
  flex: 1;
  min-width: 230px;
`;

const ContactItem = styled.div`
  margin-bottom: 17px;
  font-size: 1.04rem;
  color: #eaeaea;
`;

const ContactLabel = styled.span`
  font-weight: 600;
  color: #fff;
  margin-right: 8px;
`;

const ContactBtn = styled.a`
  display: inline-flex;
  align-items: center;
  background: #25d366;
  color: #111;
  font-weight: 700;
  border-radius: 30px;
  padding: 12px 30px;
  margin-bottom: 10px;
  text-decoration: none;
  font-size: 1.08rem;
  transition: 0.18s;
  &:hover { background: #1b9c48; color: #fff; }
  svg { margin-right: 8px; }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 18px;
  margin-top: 12px;
  a {
    color: #fff;
    font-size: 1.45rem;
    transition: 0.18s;
    &:hover { color: #bdbdbd; }
  }
`;

const Footer = styled.footer`
  border-top: 1px solid #181818;
  padding: 35px 0 18px;
  text-align: center;
  color: #bbb;
  font-size: 1rem;
  background: #0c0c0c;
  margin-top: 60px;
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Hero>
        <HeroContent>
          <HeroTitle>
            Hi, I’m Hannan Saleem –<br />
            Expert Digital Marketer from Pakistan
          </HeroTitle>
          <HeroSub>
            Helping businesses grow with smart digital strategies & impactful marketing.
          </HeroSub>
          <HeroBtn
            href="https://wa.me/923136902955"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hire Me on WhatsApp
          </HeroBtn>
        </HeroContent>
        <HeroImg
          src="https://via.placeholder.com/280x280.png?text=Your+Photo"
          alt="Hannan Saleem"
        />
      </Hero>
      <Container>
        <Section id="about">
          <SectionTitle>About Me</SectionTitle>
          <AboutText>
            I am Hannan Saleem, a passionate and result-driven Digital Marketer from Pakistan with years of experience in social media marketing, YouTube growth, TikTok promotions, SEO, and brand building.
          </AboutText>
          <SkillsList>
            <Skill>YouTube Growth</Skill>
            <Skill>TikTok Marketing</Skill>
            <Skill>Paid Ads</Skill>
            <Skill>Social Media Strategy</Skill>
            <Skill>Sales Funnel Design</Skill>
          </SkillsList>
        </Section>
        <Section id="services">
          <SectionTitle>Services</SectionTitle>
          <ServicesGrid>
            <ServiceCard>
              <ServiceIcon><FaYoutube /></ServiceIcon>
              <ServiceTitle>YouTube Marketing & Growth</ServiceTitle>
              <ServiceDesc>Grow your YouTube channel and reach new heights with proven strategies.</ServiceDesc>
            </ServiceCard>
            <ServiceCard>
              <ServiceIcon><FaTiktok /></ServiceIcon>
              <ServiceTitle>TikTok Promotions & Live Boost</ServiceTitle>
              <ServiceDesc>Promote your TikTok content and boost live engagement for viral success.</ServiceDesc>
            </ServiceCard>
            <ServiceCard>
              <ServiceIcon><FaFacebook /></ServiceIcon>
              <ServiceTitle>Social Media Management</ServiceTitle>
              <ServiceDesc>Professional management of your brand’s online presence across all social platforms.</ServiceDesc>
            </ServiceCard>
            <ServiceCard>
              <ServiceIcon><FaInstagram /></ServiceIcon>
              <ServiceTitle>Paid Ads (Facebook, Instagram, YouTube, TikTok)</ServiceTitle>
              <ServiceDesc>ROI-focused paid campaigns for maximum reach and conversions.</ServiceDesc>
            </ServiceCard>
            <ServiceCard>
              <ServiceIcon><FaLinkedin /></ServiceIcon>
              <ServiceTitle>SEO & Website Optimization</ServiceTitle>
              <ServiceDesc>Improve your website ranking and visibility with expert SEO and technical optimization.</ServiceDesc>
            </ServiceCard>
            <ServiceCard>
              <ServiceIcon><FaYoutube /></ServiceIcon>
              <ServiceTitle>Digital Branding & Sales Funnel Creation</ServiceTitle>
              <ServiceDesc>Build a powerful digital brand and high-converting sales funnels.</ServiceDesc>
            </ServiceCard>
          </ServicesGrid>
        </Section>
        <Section id="portfolio">
          <SectionTitle>Portfolio</SectionTitle>
          <PortfolioGrid>
            <PortfolioCard>
              <strong>Boosted a YouTube channel to 100K subscribers in 3 months.</strong>
            </PortfolioCard>
            <PortfolioCard>
              <strong>Helped a TikTok creator get 1M+ live views.</strong>
            </PortfolioCard>
            <PortfolioCard>
              <strong>Managed ad campaigns with 10x ROI.</strong>
            </PortfolioCard>
          </PortfolioGrid>
        </Section>
        <Section id="experience">
          <SectionTitle>Experience</SectionTitle>
          <ExperienceList>
            <ExperienceItem>3+ years of experience in Digital Marketing</ExperienceItem>
            <ExperienceItem>Worked with 50+ clients worldwide</ExperienceItem>
            <ExperienceItem>Generated thousands of organic followers & millions of views</ExperienceItem>
          </ExperienceList>
        </Section>
        <Section id="contact">
          <SectionTitle>Contact</SectionTitle>
          <ContactGrid>
            <ContactBlock>
              <ContactItem>
                <ContactLabel>Phone:</ContactLabel>
                03211530578
              </ContactItem>
              <ContactItem>
                <ContactLabel>WhatsApp:</ContactLabel>
                <ContactBtn
                  href="https://wa.me/923136902955"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp /> Chat on WhatsApp
                </ContactBtn>
              </ContactItem>
              <ContactItem>
                <ContactLabel>Email:</ContactLabel>
                <span>your@email.com</span>
              </ContactItem>
            </ContactBlock>
            <ContactBlock>
              <ContactLabel>Connect:</ContactLabel>
              <SocialIcons>
                <a href="#" title="Facebook" aria-label="Facebook"><FaFacebook /></a>
                <a href="#" title="Instagram" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" title="LinkedIn" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="#" title="YouTube" aria-label="YouTube"><FaYoutube /></a>
                <a href="#" title="TikTok" aria-label="TikTok"><FaTiktok /></a>
              </SocialIcons>
            </ContactBlock>
          </ContactGrid>
        </Section>
      </Container>
      <Footer>
        © 2025 Digital Marketer Hannan Saleem. All Rights Reserved.
      </Footer>
    </>
  );
}

export default App;