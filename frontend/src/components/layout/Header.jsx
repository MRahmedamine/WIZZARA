import React from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar, Nav, Dropdown } from 'react-bootstrap';
import { FiGlobe, FiBell, FiUser } from 'react-icons/fi';
import { useLocation } from 'react-router-dom';

const Header = () => {
    const { t, i18n } = useTranslation();
    const location = useLocation();

    const toggleLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    // Simple mapping for current page title
    const getPageTitle = () => {
        const path = location.pathname;
        if (path.includes('/dashboard')) return t('app.dashboard');
        if (path.includes('/employes')) return t('app.employes');
        if (path.includes('/externes')) return t('app.externes');
        if (path.includes('/appui')) return t('app.appui');
        if (path.includes('/fermes')) return t('app.fermes');
        return t('app.title');
    };

    return (
        <header className="top-header">
            <div className="d-flex align-items-center">
                <h4 className="page-title mb-0">{getPageTitle()}</h4>
            </div>

            <div className="d-flex align-items-center gap-3">
                {/* Language Switcher */}
                <Dropdown align="end">
                    <Dropdown.Toggle variant="link" className="text-white text-decoration-none border-0 d-flex align-items-center gap-2 shadow-none">
                        <FiGlobe size={20} />
                        <span className="d-none d-md-inline">{i18n.language === 'ar' ? 'العربية' : 'Français'}</span>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="border-0 mt-2">
                        <Dropdown.Item
                            onClick={() => toggleLanguage('fr')}
                            active={i18n.language === 'fr'}
                        >
                            {t('app.fr')}
                        </Dropdown.Item>
                        <Dropdown.Item
                            onClick={() => toggleLanguage('ar')}
                            active={i18n.language === 'ar'}
                        >
                            {t('app.ar')}
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>

                {/* Action icons */}
                <button className="btn btn-icon mx-1 me-2 shadow-none">
                    <FiBell size={20} />
                </button>

                <button className="btn btn-primary btn-premium rounded-circle p-0 mx-1 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    <FiUser size={20} />
                </button>
            </div>
        </header>
    );
};

export default Header;
