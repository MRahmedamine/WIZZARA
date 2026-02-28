import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import fermeService from '../../services/fermeService';

const List = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [fermes, setFermes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => { loadFermes(); }, []);

    const loadFermes = async () => {
        try {
            setLoading(true);
            const res = await fermeService.getAll();
            setFermes(res.data || res);
        } catch (error) { console.error(error); } finally { setLoading(false); }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('app.confirmDelete'))) {
            try { await fermeService.delete(id); loadFermes(); } catch (e) { }
        }
    };

    const filtered = fermes.filter(emp => {
        if (!emp) return false;
        const search = searchTerm.toLowerCase();
        return (emp.nomEtablissement || '').toLowerCase().includes(search) ||
            (emp.categorie || '').toLowerCase().includes(search) ||
            (emp.directionProvinciale || '').toLowerCase().includes(search);
    });

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-3">
                <h5 className="mb-0 fw-bold d-flex align-items-center"><span className="badge bg-warning text-dark p-2 me-2 rounded-circle"> </span> {t('app.fermes')}</h5>
                <div className="d-flex gap-2">
                    <input type="text" className="form-control rounded-pill px-4" placeholder={t('app.search')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    <Link to="/fermes/create" className="btn btn-primary btn-premium text-nowrap"><FiPlus /> {t('app.add')}</Link>
                </div>
            </div>
            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-premium mb-0">
                        <thead>
                            <tr>
                                <th>{t('employe.nomEtablissement') || 'Nom Établissement'}</th>
                                <th>Catégorie</th>
                                <th>Type Fermeture</th>
                                <th>{t('employe.directionProvinciale')}</th>
                                <th className="text-center">{t('app.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? <tr><td colSpan="5" className="text-center p-4">{t('app.loading')}</td></tr> :
                                filtered.length === 0 ? <tr><td colSpan="5" className="text-center p-4">{t('app.noData')}</td></tr> :
                                    filtered.map((emp) => (
                                        <tr key={emp._id}>
                                            <td className="fw-bold fs-6">{emp.nomEtablissement}</td>
                                            <td><span className="badge bg-light text-dark shadow-sm">{emp.categorie}</span></td>
                                            <td>{emp.typeFermeture}</td>
                                            <td>{emp.directionProvinciale}</td>
                                            <td className="text-center">
                                                <div className="d-flex justify-content-center gap-2">
                                                    <button className="btn btn-light btn-icon text-primary shadow-sm" onClick={() => navigate(`/fermes/view/${emp._id}`)}><FiEye /></button>
                                                    <button className="btn btn-light btn-icon text-warning shadow-sm" onClick={() => navigate(`/fermes/edit/${emp._id}`)}><FiEdit /></button>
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
