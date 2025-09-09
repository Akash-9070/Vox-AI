import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { Mic, Brain, Volume2, Repeat } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const words = ['Confidence', 'Clarity', 'Charisma', 'Eloquence'];

const Home = () => {
  const [index, setIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleStartPractice = () => {
    navigate('/practice');
  };

  return (
    <MainContainer>
      <HeroSection>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroTitle>Master Your Speech with</HeroTitle>
          <AnimatedWordContainer>
            <AnimatedWord
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {words[index]}
            </AnimatedWord>
          </AnimatedWordContainer>
          <HeroDescription>
            Elevate your public speaking skills with AI-powered feedback and personalized practice sessions.
          </HeroDescription>
          <StartButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartPractice}
          >
            Start Practicing Now
          </StartButton>
        </motion.div>
      </HeroSection>

      <FeatureSection>
        <FeatureTitle>Powerful Features to Enhance Your Speaking Skills</FeatureTitle>
        <FeatureGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <FeatureIcon as={feature.icon} />
              <FeatureCardTitle>{feature.title}</FeatureCardTitle>
              <FeatureCardDescription>{feature.description}</FeatureCardDescription>
            </FeatureCard>
          ))}
        </FeatureGrid>
      </FeatureSection>

      <CTASection>
        <CTATitle>Ready to Improve Your Speaking Skills?</CTATitle>
        <CTADescription>
          Start a practice session now and receive instant AI-powered feedback.
        </CTADescription>
        <CTAButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartPractice}
          className={`CTAButton ${isRecording ? 'recording' : ''}`}
        >
          {isRecording ? 'Stop Recording' : 'Start Speaking'}
        </CTAButton>
      </CTASection>
    </MainContainer>
  );
};

const features = [
  { icon: Mic, title: 'Speech Recognition', description: 'Advanced AI listens and analyzes your speech in real-time.' },
  { icon: Brain, title: 'AI Feedback', description: 'Get instant, personalized feedback on your delivery and content.' },
  { icon: Volume2, title: 'Pronunciation Guide', description: 'Perfect your pronunciation with our interactive guide.' },
  { icon: Repeat, title: 'Practice Sessions', description: 'Customizable practice sessions to hone your skills.' },
];

const MainContainer = styled.main`
  min-height: 100vh;
  background: linear-gradient(to bottom right, #EFE9E1, #D1C7BD);
`;

const HeroSection = styled.section`
  padding: 5rem 1rem;
  text-align: center;
  background-color: #EFE9E1;
`;

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #322D29;
  margin-bottom: 1.5rem;

  @media (min-width: 768px) {
    font-size: 3.75rem;
  }
`;

const AnimatedWordContainer = styled.div`
  height: 5rem;
  margin-bottom: 1.5rem;
`;

const AnimatedWord = styled(motion.span)`
  font-size: 2.5rem;
  font-weight: bold;
  color: #72383D;
  display: block;

  @media (min-width: 768px) {
    font-size: 3.75rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.25rem;
  color: #72383D;
  margin-bottom: 2rem;
`;

const StartButton = styled(motion.button)`
  background-color: #72383D;
  color: #EFE9E1;
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-size: 1.125rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(50, 45, 41, 0.1);
  transition: background-color 0.3s;

  &:hover {
    background-color: #322D29;
  }
`;

const FeatureSection = styled.section`
  padding: 5rem 1rem;
  background-color: #D1C7BD;
`;

const FeatureTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  color: #322D29;
  margin-bottom: 3rem;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  max-width: 72rem;
  margin: 0 auto;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const FeatureCard = styled(motion.div)`
  background-color: #EFE9E1;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px rgba(50, 45, 41, 0.1);
`;

const FeatureIcon = styled.svg`
  width: 3rem;
  height: 3rem;
  color: #72383D;
  margin-bottom: 1rem;
`;

const FeatureCardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #322D29;
  margin-bottom: 0.5rem;
`;

const FeatureCardDescription = styled.p`
  color: #72383D;
`;

const CTASection = styled.section`
  padding: 5rem 1rem;
  background-color: #EFE9E1;
  text-align: center;
`;

const CTATitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #322D29;
  margin-bottom: 1.5rem;

  @media (min-width: 768px) {
    font-size: 2.5rem;
  }
`;

const CTADescription = styled.p`
  font-size: 1.25rem;
  color: #72383D;
  margin-bottom: 2rem;
  max-width: 36rem;
  margin-left: auto;
  margin-right: auto;
`;

const CTAButton = styled(motion.button)`
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  font-size: 1.125rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(50, 45, 41, 0.1);
  transition: background-color 0.3s;
  background-color: #72383D;
  color: #EFE9E1;

  &:hover {
    background-color: #322D29;
  }

  &.recording {
    background-color: #72383D;
    &:hover {
      background-color: #322D29;
    }
  }
`;

export default Home;

