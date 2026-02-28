import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiEdit } from 'react-icons/fi';
import appuiService from '../../services/appuiService';

const View = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const [emp, setEmp] = useState(null);

    useEffect(() => {
        appuiService.getById(id).then(res => setEmp(res.data || res));
    }, [id]);

    if (!emp) return <div className="p-4 text-center">{t('app.loading')}</div>;

    const FieldInfo = ({ label, value }) => (
        <div className="col-md-4 col-sm-6 mb-4">
            <div className="text-muted small text-uppercase mb-1 fw-bold">{t(`employe.${label}`) || label}</div>
            <div className="fs-6 fw-semibold bg-light px-3 py-2 rounded-3 border-start border-success border-4">{value || '-'}</div>
        </div>
    );

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom-0 pt-4 pb-0">
                <h5 className="mb-0 fw-bold d-flex align-items-center gap-3">
                    <button className="btn btn-light rounded-circle shadow-sm" onClick={() => navigate(-1)}><FiArrowLeft size={18} /></button>
                    <div className="d-flex flex-column">
                        <span>{i18n.language === 'ar' ? `${emp.prenomArabe} ${emp.nomArabe}` : `${emp.prenomFrancais} ${emp.nomFrancais}`}</span>
                        <span className="badge bg-success fs-6 mt-1">{t('app.appui')} - {emp.fonctionActuelle}</span>
                    </div>
                </h5>
                <button className="btn btn-warning btn-premium text-white" onClick={() => navigate(`/appui/edit/${emp._id}`)}><FiEdit /> {t('app.edit')}</button>
            </div>

            <div className="card-body mt-4 row">
                <FieldInfo label="cin" value={emp.cin} />
                <FieldInfo label="sexe" value={emp.sexe} />
                <FieldInfo label="fonctionActuelle" value={emp.fonctionActuelle} />
                <FieldInfo label="dateNaissance" value={emp.dateNaissance ? new Date(emp.dateNaissance).toLocaleDateString() : ''} />
                <FieldInfo label="dateDebutFonction" value={emp.dateDebutFonction ? new Date(emp.dateDebutFonction).toLocaleDateString() : ''} />
                <FieldInfo label="diplome" value={emp.diplome} />
                <FieldInfo label="specialite" value={emp.specialite} />
                <FieldInfo label="situationJuridique" value={emp.situationJuridique} />
                <FieldInfo label="directionRegionale" value={emp.directionRegionale} />
                <FieldInfo label="directionProvinciale" value={emp.directionProvinciale} />
                <FieldInfo label="nomEtablissement" value={emp.nomEtablissement} />
            </div>
        </div>
    );
};
export default View;
