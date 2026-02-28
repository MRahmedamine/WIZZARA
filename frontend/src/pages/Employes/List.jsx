import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiSearch } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import employeeService from '../../services/employeeService';

const List = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [employes, setEmployes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadEmployes();
    }, []);

    const loadEmployes = async () => {
        try {
            setLoading(true);
            const res = await employeeService.getAll();
            setEmployes(res.data || res);
        } catch (error) {
            console.error("Error loading employes", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('app.confirmDelete'))) {
            try {
                await employeeService.delete(id);
                loadEmployes();
            } catch (error) {
                console.error("Error deleting employe", error);
            }
        }
    };

    const filteredEmployes = employes.filter(emp => {
        if (!emp) return false;
        const search = searchTerm.toLowerCase();
        const matricule = (emp.matricule || '').toLowerCase();
        const cin = (emp.cin || '').toLowerCase();
        const nom = (emp.nomFrancais || emp.nomArabe || '').toLowerCase();
        const prenom = (emp.prenomFrancais || emp.prenomArabe || '').toLowerCase();
        return matricule.includes(search) || cin.includes(search) || nom.includes(search) || prenom.includes(search);
    });

    const getNom = (emp) => {
        if (i18n.language === 'ar') {
            return `${emp.prenomArabe} ${emp.nomArabe}`;
        }
        return `${emp.prenomFrancais} ${emp.nomFrancais}`;
    };

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-3">
                <h5 className="mb-0 fw-bold">{t('app.employes')}</h5>

                <div className="d-flex gap-2 align-items-center">
                    <div className="position-relative">
                        <FiSearch className="position-absolute top-50 translate-middle-y text-muted" style={{ [i18n.language === 'ar' ? 'right' : 'left']: '10px' }} />
                        <input
                            type="text"
                            className="form-control"
                            placeholder={t('app.search')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ paddingLeft: i18n.language === 'fr' ? '30px' : '12px', paddingRight: i18n.language === 'ar' ? '30px' : '12px', borderRadius: '20px' }}
                        />
                    </div>
                    <Link to="/employes/create" className="btn btn-primary btn-premium">
                        <FiPlus />
                        {t('app.add')}
                    </Link>
                </div>
            </div>

            <div className="card-body p-0">
                <div className="table-responsive">
                    <table className="table table-premium mb-0">
                        <thead>
                            <tr>
                                <th>{t('employe.matricule')}</th>
                                <th>{t('employe.nom')} & {t('employe.prenom')}</th>
                                <th>{t('employe.cin')}</th>
                                <th>{t('employe.cadreGrade')}</th>
                                <th>{t('employe.fonctionActuelle')}</th>
                                <th className="text-center">{t('app.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="6" className="text-center p-4">{t('app.loading')}</td></tr>
                            ) : filteredEmployes.length === 0 ? (
                                <tr><td colSpan="6" className="text-center p-4">{t('app.noData')}</td></tr>
                            ) : (
                                filteredEmployes.map((emp) => (
                                    <tr key={emp._id}>
                                        <td><span className="badge bg-light text-dark fw-bold border">{emp.matricule}</span></td>
                                        <td className="fw-semibold">{getNom(emp)}</td>
                                        <td>{emp.cin}</td>
                                        <td><span className="text-muted small">{emp.cadreGrade}</span></td>
                                        <td>{emp.fonctionActuelle}</td>
                                        <td className="text-center">
                                            <div className="d-flex justify-content-center gap-2">
                                                <button className="btn btn-light btn-icon text-primary shadow-sm" onClick={() => navigate(`/employes/view/${emp._id}`)} title={t('app.view')}>
                                                    <FiEye />
                                                </button>
                                                <button className="btn btn-light btn-icon text-warning shadow-sm" onClick={() => navigate(`/employes/edit/${emp._id}`)} title={t('app.edit')}>
                                                    <FiEdit />
                                                </button>
                                                <button className="btn btn-light btn-icon text-danger shadow-sm" onClick={() => handleDelete(emp._id)} title={t('app.delete')}>
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default List;
