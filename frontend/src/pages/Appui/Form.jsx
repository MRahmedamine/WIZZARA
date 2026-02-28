import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSave, FiX, FiArrowLeft } from 'react-icons/fi';
import appuiService from '../../services/appuiService';

const Form = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        cin: '', nomFrancais: '', prenomFrancais: '',
        nomArabe: '', prenomArabe: '', sexe: 'ذكر', situationFamiliale: 'متزوج',
        dateNaissance: '', diplome: '', specialite: '',
        fonctionActuelle: '', dateDebutFonction: '', situationJuridique: '',
        directionRegionale: 'الرباط سلا القنيطرة', directionProvinciale: 'الصخيرات تمارة',
        typeEtablissement: '', nomEtablissement: '', observations: ''
    });
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit) {
            appuiService.getById(id).then(res => {
                const data = res.data || res;
                if (data.dateNaissance) data.dateNaissance = data.dateNaissance.split('T')[0];
                if (data.dateDebutFonction) data.dateDebutFonction = data.dateDebutFonction.split('T')[0];
                setFormData(data);
                setLoading(false);
            });
        }
    }, [id]);

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEdit) await appuiService.update(id, formData);
            else await appuiService.create(formData);
            navigate('/appui');
        } catch (error) { alert(t('app.error')); } finally { setSaving(false); }
    };

    const renderInput = (name, type = 'text', required = false) => (
        <div className="mb-3">
            <label className="form-label text-muted small text-uppercase">{t(`employe.${name}`) || name}</label>
            <input type={type} className="form-control bg-light border-0 py-2 custom-input" name={name} value={formData[name] || ''} onChange={handleChange} required={required} />
        </div>
    );

    if (loading) return <div className="p-4 text-center">{t('app.loading')}</div>;

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
                    <button type="button" className="btn btn-sm btn-light rounded-circle shadow-sm" onClick={() => navigate(-1)}><FiArrowLeft /></button>
                    {isEdit ? t('app.edit') : t('app.add')} - {t('app.appui')}
                </h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-12"><h6 className="fw-bold text-success border-bottom pb-2">Identification</h6></div>
                        <div className="col-md-12">{renderInput('cin', 'text', true)}</div>

                        <div className="col-md-3">{renderInput('nomFrancais', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('prenomFrancais', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('nomArabe', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('prenomArabe', 'text', true)}</div>

                        <div className="col-md-4">{renderInput('dateNaissance', 'date')}</div>
                        <div className="col-md-4">{
                            <div className="mb-3">
                                <label className="form-label text-muted small text-uppercase">{t('employe.sexe')}</label>
                                <select className="form-select bg-light border-0 py-2 custom-input" name="sexe" value={formData.sexe} onChange={handleChange}><option value="ذكر">ذكر</option><option value="أنثى">أنثى</option></select>
                            </div>
                        }</div>
                        <div className="col-md-4">{renderInput('situationJourique' || 'situationJuridique', 'text')}</div>

                        <div className="col-md-6">{renderInput('fonctionActuelle', 'text')}</div>
                        <div className="col-md-6">{renderInput('dateDebutFonction', 'date')}</div>

                        <div className="col-md-6">{renderInput('typeEtablissement', 'text')}</div>
                        <div className="col-md-6">{renderInput('nomEtablissement', 'text')}</div>
                    </div>
                    <div className="d-flex justify-content-end gap-3 mt-4 border-top pt-4">
                        <button type="button" className="btn btn-light px-4 py-2 fw-semibold" onClick={() => navigate('/appui')}><FiX className="me-2" /> {t('app.cancel')}</button>
                        <button type="submit" className="btn btn-success px-4 py-2 fw-semibold shadow-sm text-white d-flex align-items-center gap-2" disabled={saving}><FiSave /> {saving ? t('app.loading') : t('app.save')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default Form;
