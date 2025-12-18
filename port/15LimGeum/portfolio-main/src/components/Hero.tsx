import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="hero" className="container-fluid bg-dark text-white text-center py-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="display-1">{t('임금')}</h1>
        <p className="lead">{t('Front-end | iOS Developer')}</p>
      </motion.div>
    </section>
  );
};

export default Hero;
