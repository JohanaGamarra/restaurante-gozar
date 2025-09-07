import React, { useState } from 'react';
import './ContactForm.css';
import Form from 'react-bootstrap/Form';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import ValidFeedback from './ValidFeedback';
import InvalidFeedback from './InvalidFeedback';
import { motion } from 'framer-motion';

function ContactForm() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [emailAddress, setEmailAddress] = useState('');
    const [date, setDate] = useState('');
    const [numberOfGuests, setNumberOfGuests] = useState('');
    const [comments, setComments] = useState('');
    const [validated, setValidated] = useState(false);

    const handleSubmit = (event) => {
        const form = event.currentTarget;
        
        event.preventDefault();
        event.stopPropagation();
        
        if (form.checkValidity() === false) {
            setValidated(true);
            return;
        }

        try {
            const results = document.getElementById('results');
            if (!results) {
                throw new Error("El elemento 'results' no fue encontrado en el DOM.");
            }

            // Si el formulario es válido y el elemento existe, procedemos a mostrar el modal.
            results.innerHTML = `
                <div class="modal" id="modal">
                    <div class="modal-dialog d-flex align-items-center">
                        <div class="modal-content rounded-0">
                            <div class="modal-header">
                                <h5 class="modal-title">¡Gracias por tu reserva!</h5>
                            </div>
                            <div class="modal-body">
                                <p>Estimado/a ${firstName} ${lastName},</p>
                                <p>Gracias por tu reserva para ${numberOfGuests} personas en la fecha de ${date}. Recibirás un correo de confirmación en breve en ${emailAddress}.</p>
                                <p>¡Nos vemos pronto!</p>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-success btn-lg rounded-0" data-bs-dismiss="modal" onclick="window.location.reload()">Cerrar</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('contact-page').classList.add('scrolling-stop');
            document.getElementById('footer').style.display = 'none';

        } catch (error) {
            // Manejamos el error si algo falla en el bloque try
            console.error("Error al procesar la reserva:", error);
            const results = document.getElementById('results');
            if (results) {
                results.innerHTML = `
                    <div class="alert alert-danger" role="alert">
                        Hubo un problema al procesar su reserva. Por favor, inténtelo de nuevo más tarde.
                    </div>
                `;
            }
        }
        
        setValidated(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 350 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
        >
            <Form noValidate validated={validated} className="bg-dark text-light p-5 needs-validation" id="form" onSubmit={handleSubmit}>
                <Form.Group className="row mb-3">
                    <Col className="mb-3 mb-md-0" md={6}>
                        <Form.Label htmlFor="first-name" className="text-capitalize">Nombres</Form.Label>
                        <Form.Control className='rounded-0' type="text" name="first-name" id="first-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, ingresa tu nombre.' />
                    </Col>
                    <Col md={6}>
                        <Form.Label htmlFor="last-name" className="text-capitalize">Apellidos</Form.Label>
                        <Form.Control className='rounded-0' type="text" name="last-name" id="last-name" value={lastName} onChange={(event) => setLastName(event.target.value)}required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, ingresa tu apellido.' />
                    </Col>
                </Form.Group>

                <Form.Group className="row mb-3">
                    <Col className="mb-3 mb-md-0" md={6}>
                        <Form.Label htmlFor="phone-number" className="text-capitalize">Número de teléfono</Form.Label>
                        <Form.Control className='rounded-0' type="tel" pattern="[0-9]{5}[0-9]{6}" name="phone-number" id="phone-number" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, ingresa tu número de teléfono.' />
                    </Col>
                    <Col md={6}>
                        <Form.Label htmlFor="email" className="text-capitalize">Correo electrónico</Form.Label>
                        <Form.Control className='rounded-0' type="email" name="email" id="email" value={emailAddress} onChange={(event) => setEmailAddress(event.target.value)} required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, ingresa tu correo electrónico.' />
                    </Col>
                </Form.Group>

                <Form.Group className="row mb-3">
                    <Col className="mb-3 mb-md-0" md={6}>
                        <Form.Label htmlFor="date">Fecha</Form.Label>
                        <Form.Control className='rounded-0' type="date" name="date" id="date" value={date} onChange={(event) => setDate(event.target.value)}required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, elige una fecha.' />
                    </Col>
                    <Col md={6}>
                        <Form.Label htmlFor="guests" className="text-capitalize">Número de personas</Form.Label>
                        <Form.Control className='rounded-0' type="number" name="guests" id="guests" value={numberOfGuests} onChange={(event) => setNumberOfGuests(event.target.value)} required />
                        <ValidFeedback />
                        <InvalidFeedback message='Por favor, elige el número de personas.' />
                    </Col>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label htmlFor="comments">Comentarios adicionales</Form.Label>
                    <Form.Control className='rounded-0' as="textarea" name="comments" cols={20} rows={3} id="comments" value={comments} onChange={(event) => setComments(event.target.value)} />
                </Form.Group>

                <Button variant="success" type="submit" className='btn btn-lg rounded-0 mt-4' id="submit-btn">
                    Enviar Reserva
                </Button>
            </Form>

            <div id="results"></div>
        </motion.div>
    )
}

export default ContactForm;