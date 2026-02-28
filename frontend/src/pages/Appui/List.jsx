import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import appuiService from '../../services/appuiService';

const List = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [personnel, setPersonnel] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { loadPersonnel(); }, []);

    const loadPersonnel = async () => {
        try {
            setLoading(true);
            const res = await appuiService.getAll();
            setPersonnel(res.data || res);
        } catch (error) { console.error(error); } finally { setLoading(false); }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('app.confirmDelete'))) {
            try { await appuiService.delete(id); loadPersonnel(); } catch (e) { }
        }
    };

    const filtered = personnel.filter(emp => {
        if (!emp) return false;
        const search = searchTerm.toLowerCase();
        return (emp.cin || '').toLowerCase().includes(search) ||
            (emp.nomFrancais || '').toLowerCase().includes(search) ||
            (emp.nomArabe || '').toLowerCase().includes(search);
    });

    const getNom = (emp) => {
        if (i18n.language === 'ar') return `${emp.prenomArabe || ''} ${emp.nomArabe || ''}`.trim();
        return `${emp.prenomFrancais || emp.prenomArabe || ''} ${emp.nomFrancais || emp.nomArabe || ''}`.trim();
    };

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-3">
                <h5 className="mb-0 fw-bold d-flex align-items-center"><span className="badge bg-success p-2 me-2 rounded-circle"> </span> {t('app.appui')}</h5>
                <div className="d-flex gap-2">
                    <input type="text" className="form-control rounded-pill px-4" placeholder={t('app.search')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    <Link to="/appui/create" className="btn btn-primary btn-premium text-nowrap"><FiPlus /> {t('app.add')}</Link>
                </div>
            </div>
            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-premium mb-0">
                        <thead>
                            <tr>
                                <th>{t('employe.cin')}</th>
                                <th>{t('employe.nom')}</th>
                                <th>{t('employe.fonctionActuelle')}</th>
                                <th>{t('employe.nomEtablissement') || 'Établissement'}</th>
                                <th className="text-center">{t('app.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? <tr><td colSpan="5" className="text-center p-4">{t('app.loading')}</td></tr> :
                                filtered.length === 0 ? <tr><td colSpan="5" className="text-center p-4">{t('app.noData')}</td></tr> :
                                    filtered.map((emp) => (
                                        <tr key={emp._id}>
                                            <td><span className="fw-semibold text-primary">{emp.cin}</span></td>
                                            <td className="fw-bold">{getNom(emp)}</td>
                                            <td>{emp.fonctionActuelle}</td>
                                            <td>{emp.nomEtablissement}</td>
                                            <td className="text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    <button className="btn btn-light btn-icon text-primary shadow-sm" onClick={() => navigate(`/appui/view/${emp._id}`)}><FiEye /></button>
                                                    <button className="btn btn-light btn-icon text-warning shadow-sm" onClick={() => navigate(`/appui/edit/${emp._id}`)}><FiEdit /></button>
                                                    <button className="btn btn-light btn-icon text-danger shadow-sm" onClick={() => handleDelete(emp._id)}><FiTrash2 /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default List;
