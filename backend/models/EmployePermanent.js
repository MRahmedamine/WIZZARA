const mongoose = require('mongoose');

const employePermanentSchema = new mongoose.Schema({
  // === IDENTIFICATION ===
  matricule: { 
    type: String, 
    required: [true, 'رقم التأجير مطلوب'], 
    unique: true 
  },
  cin: { 
    type: String, 
    required: [true, 'رقم البطاقة الوطنية مطلوب'], 
    unique: true 
  },
  
  // === NOMS (BILINGUE) ===
  nomFrancais: { 
    type: String, 
    required: [true, 'Nom en français requis'] 
  },
  prenomFrancais: { 
    type: String, 
    required: [true, 'Prénom en français requis'] 
  },
  nomArabe: { 
    type: String, 
    required: [true, 'الاسم العائلي مطلوب'] 
  },
  prenomArabe: { 
    type: String, 
    required: [true, 'الاسم الشخصي مطلوب'] 
  },
  
  // === INFORMATIONS PERSONNELLES ===
  sexe: { 
    type: String, 
    enum: ['ذكر', 'أنثى'], 
    required: [true, 'الجنس مطلوب'] 
  },
  situationFamiliale: { 
    type: String, 
    enum: ['متزوج', 'أعزب', 'مطلق', 'أرمل'], 
    required: [true, 'الحالة العائلية مطلوبة'] 
  },
  dateNaissance: { 
    type: Date, 
    required: [true, 'تاريخ الإزدياد مطلوب'] 
  },
  dateRecrutement: { 
    type: Date, 
    required: [true, 'تاريخ التوظيف مطلوب'] 
  },
  
  // === FORMATION ===
  diplome: { 
    type: String, 
    required: [true, 'الدبلوم المحصل عليه مطلوب'] 
    // Valeurs: الإجازة, الماستر, مهندس, تقني, شهادة الباكلوريا, شهادة الإعدادي, شهادة الابتدائي
  },
  specialite: { 
    type: String, 
    required: [true, 'التخصص مطلوب'] 
    // Valeurs: حماية الطفولة, تدبير إداري, الإنعاش النسوي, الإعلاميات, الشباب, رياض الأطفال, الرياضة
  },
  
  // === PROFESSIONNEL ===
  cadreGrade: { 
    type: String, 
    required: [true, 'الإطار والدرجة مطلوب'] 
    // Valeurs: متصرف من الدرجة الأولى, متصرف من الدرجة الثانية, متصرف من الدرجة الثالثة,
    // مهندس من الدرجة الممتازة, تقني من الدرجة الثانية, تقني من الدرجة الثالثة,
    // محرر من الدرجة الأولى, محرر من الدرجة الثانية, مساعد تقني من الدرجة الأولى
  },
  fonctionActuelle: { 
    type: String, 
    required: [true, 'المهمة المزاولة حاليا مطلوبة'] 
  },
  statut: { 
    type: String, 
    enum: ['قار', 'رهن الإشارة', 'متابعة الدراسة', 'استيداع', 'الحاق'], 
    default: 'قار' 
  },
  
  // === ADMINISTRATION ===
  region: { 
    type: String, 
    default: 'الرباط سلا القنيطرة' 
  },
  directionProvinciale: { 
    type: String, 
    default: 'الصخيرات تمارة' 
  },
  distribution: { 
    type: String,
    // مثل: المدير الإقليمي, مقر المديرية, دور الشباب, مركز الإستقبال, etc.
  },
  typeEtablissement: {
    type: String,
    // مثل: دار الشباب, مركز الإستقبال, مركز التخييم, النادي النسوي, رياض الأطفال, مركز حماية الطفولة
  },
  nomEtablissement: { 
    type: String,
    // مثل: دار الشباب المسيرة, دار الشباب المغرب العربي, etc.
  },
  
  // === OBSERVATIONS ===
  observations: { 
    type: String,
    // مثل: رهن إشارة الجامعة الملكية المغربية, متابعة الدراسة, etc.
  },
  
}, { timestamps: true });

module.exports = mongoose.model('EmployePermanent', employePermanentSchema);