const mongoose = require('mongoose');
require('dotenv').config();
const CadreExterne = require('./models/CadreExterne');

const data = [
    {
        "cin": "AD46605",
        "nomArabe": "عبد العالي",
        "prenomArabe": "الدفالي",
        "sexe": "ذكر",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1975-01-01",
        "diplome": "شهادة الابتدائي",
        "specialite": "",
        "fonctionActuelle": "حارس",
        "organismeOrigine": "",
        "dateMisADisposition": "",
        "nomEtablissement": "دار الشباب العتاريس",
        "observations": ""
    },
    {
        "cin": "AD30199",
        "nomArabe": "لكبيرة",
        "prenomArabe": "الحنكوري",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1969-05-07",
        "diplome": "شهادة الابتدائي",
        "specialite": "",
        "fonctionActuelle": "منشطة",
        "organismeOrigine": "الجماعة الحضرية تمارة",
        "dateMisADisposition": "2014-02-21",
        "nomEtablissement": "دار الشباب المسيرة",
        "observations": ""
    },
    {
        "cin": "QA122215",
        "nomArabe": "رشيدة",
        "prenomArabe": "السدراتي",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1980-05-04",
        "diplome": "شهادة الابتدائي",
        "specialite": "",
        "fonctionActuelle": "منشطة",
        "organismeOrigine": "الإنعاش الوطني",
        "dateMisADisposition": "",
        "nomEtablissement": "دار الشباب المسيرة",
        "observations": ""
    },
    {
        "cin": "A486140",
        "nomArabe": "بشرى",
        "prenomArabe": "هذيل",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1970-06-14",
        "diplome": "شهادة الباكلوريا",
        "specialite": "",
        "fonctionActuelle": "منشطة",
        "organismeOrigine": "الجماعة الحضرية الرباط",
        "dateMisADisposition": "2015-05-18",
        "nomEtablissement": "دار الشباب مسرور",
        "observations": ""
    },
    {
        "cin": "M59283",
        "nomArabe": "التونسي",
        "prenomArabe": "الحركاتي",
        "sexe": "ذكر",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1951-12-31",
        "diplome": "شهادة الابتدائي",
        "specialite": "",
        "fonctionActuelle": "حارس",
        "organismeOrigine": "",
        "dateMisADisposition": "",
        "nomEtablissement": "دار الشباب المغرب العربي",
        "observations": ""
    },
    {
        "cin": "AD55246",
        "nomArabe": "هشام",
        "prenomArabe": "بنضاوية",
        "sexe": "ذكر",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1974-12-31",
        "diplome": "شهادة الإعدادي",
        "specialite": "",
        "fonctionActuelle": "مدير",
        "organismeOrigine": "وزارة الصناعة التقليدية",
        "dateMisADisposition": "2019-02-25",
        "nomEtablissement": "المركز السوسيو رياضي للقرب لالة حسناء",
        "observations": ""
    },
    {
        "cin": "U107131",
        "nomArabe": "رشيدة",
        "prenomArabe": "وربع",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1974-03-22",
        "diplome": "الإجازة",
        "specialite": "الإجازة في القانون الخاص",
        "fonctionActuelle": "مؤطرة",
        "organismeOrigine": "إدارة السجون و إعادة الإدماج",
        "dateMisADisposition": "2018-06-25",
        "nomEtablissement": "النادي النسوي ومركز التكوين المهني المسيرة",
        "observations": ""
    },
    {
        "cin": "D720244",
        "nomArabe": "كريمة",
        "prenomArabe": "الراشدي",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1984-12-14",
        "diplome": "الإجازة",
        "specialite": "الإجازة في القانون الخاص",
        "fonctionActuelle": "مكلفة بمحو الأمية",
        "organismeOrigine": "وزارة التربية الوطنية",
        "dateMisADisposition": "2018-01-01",
        "nomEtablissement": "مركز حماية الطفولة تمارة",
        "observations": ""
    },
    {
        "cin": "A482335",
        "nomArabe": "خديجة",
        "prenomArabe": "الغلاظ",
        "sexe": "أنثى",
        "situationFamiliale": "متزوج",
        "dateNaissance": "1969-02-28",
        "diplome": "الإجازة",
        "specialite": "",
        "fonctionActuelle": "مكلفة بالإنصات والمواكبة الإجتماعية",
        "organismeOrigine": "إدارة السجون و إعادة الإدماج",
        "dateMisADisposition": "2019-08-21",
        "nomEtablissement": "مركز حماية الطفولة تمارة",
        "observations": ""
    },
    {
        "cin": "AD32855",
        "nomArabe": "ماجدة",
        "prenomArabe": "عابيد",
        "sexe": "أنثى",
        "situationFamiliale": "أعزب",
        "dateNaissance": "1970-06-04",
        "diplome": "شهادة الإعدادي",
        "specialite": "",
        "fonctionActuelle": "",
        "organismeOrigine": "الإنعاش الوطني",
        "dateMisADisposition": "2021-03-09",
        "nomEtablissement": "مركز حماية الطفولة تمارة",
        "observations": ""
    }
];

// Clean up dates
const parsedData = data.map(item => ({
    ...item,
    dateMisADisposition: item.dateMisADisposition ? new Date(item.dateMisADisposition) : null
}));

mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log('MongoDB is connected for seeding cadres externes...');
        try {
            await CadreExterne.deleteMany({});
            console.log('Cleared existing CadreExterne records');

            const docs = await CadreExterne.insertMany(parsedData);
            console.log(`Successfully added ${docs.length} cadres externes`);
        } catch (err) {
            console.error('Validation or Insert Error:');
            if (err.errors) {
                Object.keys(err.errors).forEach((key) => {
                    console.error(err.errors[key].message);
                });
            } else {
                console.error(err);
            }
        }
        process.exit(0);
    })
    .catch((err) => {
        console.error('Error connecting:', err);
        process.exit(1);
    });
