import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSave, FiX, FiArrowLeft } from 'react-icons/fi';
import fermeService from '../../services/fermeService';

const Form = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        directionRegionale: 'الرباط سلا القنيطرة', directionProvinciale: 'الصخيرات تمارة',
        typeFermeture: '', categorie: '', nomEtablissement: '',
        distanceSiege: '', raisonFermeture: '', milieu: 'حضرية',
        dateFermeture: '', observations: ''
    });
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit) {
            fermeService.getById(id).then(res => {
                const data = res.data || res;
                if (data.dateFermeture) data.dateFermeture = data.dateFermeture.split('T')[0];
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
            if (isEdit) await fermeService.update(id, formData);
            else await fermeService.create(formData);
            navigate('/fermes');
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
                    {isEdit ? t('app.edit') : t('app.add')} - {t('app.fermes')}
                </h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                        <div className="col-12"><h6 className="fw-bold text-warning border-bottom pb-2">Informations Générales</h6></div>

                        <div className="col-md-6">{renderInput('nomEtablissement', 'text', true)}</div>
                        <div className="col-md-6">{
                            <div className="mb-3">
                                <label className="form-label text-muted small text-uppercase">Milieu</label>
                                <select className="form-select bg-light border-0 py-2 custom-input" name="milieu" value={formData.milieu} onChange={handleChange}><option value="حضرية">حضرية (Urbain)</option><option value="قروية">قروية (Rural)</option></select>
                            </div>
                        }</div>

                        <div className="col-md-6">{renderInput('categorie', 'text')}</div>
                        <div className="col-md-6">{renderInput('typeFermeture', 'text')}</div>

                        <div className="col-md-4">{renderInput('raisonFermeture', 'text')}</div>
                        <div className="col-md-4">{renderInput('dateFermeture', 'date')}</div>
                        <div className="col-md-4">{renderInput('distanceSiege', 'number')}</div>

                        <div className="col-md-6">{renderInput('directionRegionale', 'text')}</div>
                        <div className="col-md-6">{renderInput('directionProvinciale', 'text')}</div>

                        <div className="col-12">{renderInput('observations', 'text')}</div>
                    </div>
                    <div className="d-flex justify-content-end gap-3 mt-4 border-top pt-4">
                        <button type="button" className="btn btn-light px-4 py-2 fw-semibold" onClick={() => navigate('/fermes')}><FiX className="me-2" /> {t('app.cancel')}</button>
                        <button type="submit" className="btn btn-warning px-4 py-2 fw-semibold shadow-sm text-dark d-flex align-items-center gap-2" disabled={saving}><FiSave /> {saving ? t('app.loading') : t('app.save')}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default Form;
