import React from 'react';
import './AboutUsSection.css';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AboutSectionImg from '../../utils/images/about-section-img.jpg';

function AboutUsSection() {
  return (
    <div className="container my-5">
        <div className="flex-column-reverse flex-lg-row row">
            <motion.div 
                className="col-lg-6 d-flex justify-content-center"
                initial={{ opacity: 0, x: -300 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <img src={AboutSectionImg} className='about-section-img img-fluid mt-5 mt-lg-0 shadow' alt="nuestro restaurante" />
            </motion.div>
            <motion.div 
                className="col-lg-6 d-flex flex-column justify-content-center"
                initial={{ opacity: 0, x: 350 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
            >
                <h2 className='text-uppercase fw-bold fs-1 mb-4 mb-lg-5'>Sobre nosotros</h2>
                <p>¡Bienvenido a A GOZAR! Somos el lugar perfecto para los amantes del buen sabor y la tradición. Nos especializamos en preparar el mejor pollo y chancho a la caja china y al cilindro, garantizando una carne jugosa y con ese toque ahumado que nos hace únicos.</p>
                <p className='mb-4 mb-lg-5'>Nuestra pasión es la parrilla, pero también ofrecemos una gran variedad de platos para todos los gustos: desde nuestras deliciosas alitas y salchipapas variadas hasta una amplia carta de bebidas. ¡Ven y descubre una experiencia llena de sabor con tus amigos y familia!</p>
                <Link to='/about'>
                    <button type='button' className='btn btn-dark btn-lg rounded-0 text-capitalize shadow'>Más sobre nosotros</button>
                </Link>
            </motion.div>
        </div>
    </div>
  )
}

export default AboutUsSection;