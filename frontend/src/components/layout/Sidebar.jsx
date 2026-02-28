import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
    FiHome,
    FiUsers,
    FiBriefcase,
    FiUserCheck,
    FiXOctagon
} from 'react-icons/fi';

const Sidebar = () => {
    const { t } = useTranslation();

    const menuItems = [
        { path: '/dashboard', name: t('app.dashboard'), icon: <FiHome /> },
        { path: '/employes', name: t('app.employes'), icon: <FiUsers /> },
        { path: '/externes', name: t('app.externes'), icon: <FiBriefcase /> },
        { path: '/appui', name: t('app.appui'), icon: <FiUserCheck /> },
        { path: '/fermes', name: t('app.fermes'), icon: <FiXOctagon /> },
    ];

    return (
        <div className="sidebar pb-4">
            <div className="brand-logo mb-4">
                <span>MINISTÈRE</span>
            </div>

            <div className="nav-menu">
                {menuItems.map((item, index) => (
                    <div className="nav-item" key={index}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </NavLink>
                    </div>
                ))}
            </div>

            <div className="mt-auto px-4 pb-4">
                <div className="card-premium border-0 shadow-none text-center p-3 mb-0" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(236,72,153,0.2))' }}>
                    <small className="d-block mb-1 text-white opacity-75">Employé Management</small>
                    <strong className="text-white">V 2.0.0</strong>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
