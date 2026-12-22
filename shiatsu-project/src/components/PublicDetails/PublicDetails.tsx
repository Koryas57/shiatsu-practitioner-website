import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUser,
    faBuilding,
    faMoneyBillWave,
    faChevronDown,
    faChevronUp,
} from '@fortawesome/free-solid-svg-icons';
import './PublicDetails.scss';

export const PublicDetails: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(true);

    const toggleExpand = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <section className="public-details">
            <button
                type="button"
                onClick={toggleExpand}
                className="toggle-header"
                aria-expanded={isExpanded}
                aria-controls="practical-details"
            >
                Infos pratiques {' '}
                <FontAwesomeIcon className='toggle-header-icon' icon={isExpanded ? faChevronUp : faChevronDown} />
            </button>
            <div id="practical-details" className={`details-content ${isExpanded ? 'expanded' : ''}`}>
                <div className="detail">
                    <h3>
                        <FontAwesomeIcon icon={faUser} /> Type de public
                    </h3>
                    <ul>
                        <li>Adulte</li>
                        <li>Adolescent</li>
                        <li>Enfant</li>
                    </ul>
                </div>
                <div className="detail">
                    <h3>
                        <FontAwesomeIcon icon={faBuilding} /> Lieux
                    </h3>
                    <ul>
                        <li>Cabinet</li>
                        <li>Entreprise</li>
                    </ul>
                </div>
                <div className="detail">
                    <h3>
                        <FontAwesomeIcon icon={faMoneyBillWave} /> Types de paiement
                    </h3>
                    <ul>
                        <li>Espèces</li>
                        <li>Virement instantané</li>
                        <li>PayPal</li>
                        <li>Wero</li>
                    </ul>
                </div>
                <div className="legal-section">
                    <h3>Informations légales</h3>
                    <p>
                        Numéro SIRET : <strong>98743655700019</strong>
                    </p>
                </div>
            </div>
        </section>
    );
};
