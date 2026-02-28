import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSave, FiX, FiArrowLeft } from 'react-icons/fi';
import employeeService from '../../services/employeeService';

const Form = () => {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [formData, setFormData] = useState({
        matricule: '', cin: '', nomFrancais: '', prenomFrancais: '',
        nomArabe: '', prenomArabe: '', sexe: 'ذكر', situationFamiliale: 'متزوج',
        dateNaissance: '', dateRecrutement: '', diplome: '', specialite: '',
        cadreGrade: '', fonctionActuelle: '', statut: 'قار', region: 'الرباط سلا القنيطرة',
        directionProvinciale: 'الصخيرات تمارة', distribution: '', typeEtablissement: '',
        nomEtablissement: '', observations: ''
    });

    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isEdit) {
            loadEmployee();
        }
    }, [id]);

    const loadEmployee = async () => {
        try {
            const res = await employeeService.getById(id);
            const data = res.data || res;
            // Format dates for input type="date"
            if (data.dateNaissance) data.dateNaissance = data.dateNaissance.split('T')[0];
            if (data.dateRecrutement) data.dateRecrutement = data.dateRecrutement.split('T')[0];
            setFormData(data);
        } catch (error) {
            console.error("Error loading employe", error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEdit) {
                await employeeService.update(id, formData);
            } else {
                await employeeService.create(formData);
            }
            navigate('/employes');
        } catch (error) {
            console.error("Error saving employe", error);
            alert(t('app.error'));
        } finally {
            setSaving(false);
        }
    };

    const renderInput = (name, type = 'text', required = false) => (
        <div className="mb-3">
            <label className="form-label fw-semibold text-muted small text-uppercase">{t(`employe.${name}`)}</label>
            <input
                type={type}
                className="form-control bg-light border-0 py-2 custom-input"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required={required}
            />
        </div>
    );

    const renderSelect = (name, options, required = false) => (
        <div className="mb-3">
            <label className="form-label fw-semibold text-muted small text-uppercase">{t(`employe.${name}`)}</label>
            <select
                className="form-select bg-light border-0 py-2 custom-input"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                required={required}
            >
                <option value="">{t('app.select') || '---'}</option>
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
    );

    if (loading) return <div className="p-4 text-center">{t('app.loading')}</div>;

    return (
        <div className="card-premium fade-in">
            <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-bold d-flex align-items-center gap-2">
                    <button className="btn btn-sm btn-light rounded-circle shadow-sm" onClick={() => navigate(-1)}>
                        <FiArrowLeft />
                    </button>
                    {isEdit ? t('app.edit') : t('app.add')} - {t('app.employes')}
                </h5>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                        {/* IDENTIFICATION */}
                        <div className="col-12 mt-4"><h6 className="fw-bold text-primary border-bottom pb-2">Identification</h6></div>
                        <div className="col-md-6">{renderInput('matricule', 'text', true)}</div>
                        <div className="col-md-6">{renderInput('cin', 'text', true)}</div>

                        {/* NOMS */}
                        <div className="col-12 mt-4"><h6 className="fw-bold text-primary border-bottom pb-2">Noms (Bilingue)</h6></div>
                        <div className="col-md-3">{renderInput('nomFrancais', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('prenomFrancais', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('nomArabe', 'text', true)}</div>
                        <div className="col-md-3">{renderInput('prenomArabe', 'text', true)}</div>

                        {/* PERSONNEL */}
                        <div className="col-12 mt-4"><h6 className="fw-bold text-primary border-bottom pb-2">Informations Personnelles</h6></div>
                        <div className="col-md-3">{renderSelect('sexe', ['ذكر', 'أنثى'], true)}</div>
                        <div className="col-md-3">{renderSelect('situationFamiliale', ['متزوج', 'أعزب', 'مطلق', 'أرمل'], true)}</div>
                        <div className="col-md-3">{renderInput('dateNaissance', 'date', true)}</div>
                        <div className="col-md-3">{renderInput('dateRecrutement', 'date', true)}</div>

                        {/* PROFESSIONNEL */}
                        <div className="col-12 mt-4"><h6 className="fw-bold text-primary border-bottom pb-2">Professionnel & Formation</h6></div>
                        <div className="col-md-4">{renderInput('diplome', 'text', true)}</div>
                        <div className="col-md-4">{renderInput('specialite', 'text', true)}</div>
                        <div className="col-md-4">{renderInput('cadreGrade', 'text', true)}</div>

                        <div className="col-md-6">{renderInput('fonctionActuelle', 'text', true)}</div>
                        <div className="col-md-6">{renderSelect('statut', ['قار', 'رهن الإشارة', 'متابعة الدراسة', 'استيداع', 'الحاق'])}</div>

                        {/* ADMINISTRATION */}
                        <div className="col-12 mt-4"><h6 className="fw-bold text-primary border-bottom pb-2">Administration</h6></div>
                        <div className="col-md-4">{renderInput('region', 'text')}</div>
                        <div className="col-md-4">{renderInput('directionProvinciale', 'text')}</div>
                        <div className="col-md-4">{renderInput('distribution', 'text')}</div>

                        <div className="col-md-6">{renderInput('typeEtablissement', 'text')}</div>
                        <div className="col-md-6">{renderInput('nomEtablissement', 'text')}</div>

                        <div className="col-12">{renderInput('observations', 'text')}</div>
                    </div>

                    <div className="d-flex justify-content-end gap-3 mt-5 border-top pt-4">
                        <button type="button" className="btn btn-light px-4 py-2 fw-semibold" onClick={() => navigate('/employes')}>
                            <FiX className="me-2" /> {t('app.cancel')}
                        </button>
                        <button type="submit" className="btn btn-primary px-4 py-2 fw-semibold shadow-sm d-flex align-items-center gap-2" disabled={saving}>
                            <FiSave /> {saving ? t('app.loading') : t('app.save')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Form;
