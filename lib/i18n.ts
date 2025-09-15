export type Language = "en" | "hi" | "ta" | "te" | "kn" | "ml" | "gu" | "mr" | "bn"

export interface Translations {
  // Navigation
  backToHome: string
  startAssessment: string
  learnMore: string

  // Homepage
  heroTitle: string
  heroDescription: string
  featuresTitle: string
  whatYouGetTitle: string
  ctaTitle: string
  ctaDescription: string

  // Assessment Form
  personalInfo: string
  personalInfoDesc: string
  locationDetails: string
  locationDetailsDesc: string
  propertyDetails: string
  propertyDetailsDesc: string
  waterUsageBudget: string
  waterUsageBudgetDesc: string

  // Form Fields
  fullName: string
  emailAddress: string
  phoneNumber: string
  propertyAddress: string
  city: string
  state: string
  pincode: string
  roofArea: string
  roofType: string
  numberOfDwellers: string
  availableOpenSpace: string
  currentWaterSources: string
  monthlyWaterBill: string
  budgetRange: string

  // Results
  assessmentResults: string
  feasibilityAssessment: string
  annualCollectionPotential: string
  systemEfficiency: string
  estimatedInvestment: string
  paybackPeriod: string

  // Common
  next: string
  previous: string
  submit: string
  loading: string
  required: string
  optional: string

  // Units
  liters: string
  years: string
  rupees: string
  squareFeet: string
  meters: string
}

const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    backToHome: "Back to Home",
    startAssessment: "Start Assessment",
    learnMore: "Learn More",

    // Homepage
    heroTitle: "Assess Your Rooftop Rainwater Harvesting Potential",
    heroDescription:
      "Discover how much rainwater you can harvest from your rooftop with our comprehensive assessment tool. Get personalized recommendations for sustainable water management and groundwater conservation.",
    featuresTitle: "Comprehensive Assessment Features",
    whatYouGetTitle: "What You'll Get From Your Assessment",
    ctaTitle: "Ready to Start Your Rainwater Harvesting Journey?",
    ctaDescription:
      "Join thousands of others who are making a positive impact on groundwater conservation. Get your personalized assessment in just a few minutes.",

    // Assessment Form
    personalInfo: "Personal Information",
    personalInfoDesc: "Let's start with your basic details",
    locationDetails: "Location Details",
    locationDetailsDesc: "Tell us about your property location",
    propertyDetails: "Property Details",
    propertyDetailsDesc: "Information about your roof and available space",
    waterUsageBudget: "Water Usage & Budget",
    waterUsageBudgetDesc: "Current water usage and investment preferences",

    // Form Fields
    fullName: "Full Name",
    emailAddress: "Email Address",
    phoneNumber: "Phone Number",
    propertyAddress: "Property Address",
    city: "City",
    state: "State",
    pincode: "PIN Code",
    roofArea: "Roof Area (sq ft)",
    roofType: "Roof Type",
    numberOfDwellers: "Number of Dwellers",
    availableOpenSpace: "Available Open Space (sq ft)",
    currentWaterSources: "Current Water Sources",
    monthlyWaterBill: "Monthly Water Bill",
    budgetRange: "Budget Range",

    // Results
    assessmentResults: "Assessment Results",
    feasibilityAssessment: "Feasibility Assessment",
    annualCollectionPotential: "Annual Collection Potential",
    systemEfficiency: "System Efficiency",
    estimatedInvestment: "Estimated Investment",
    paybackPeriod: "Years Payback Period",

    // Common
    next: "Next",
    previous: "Previous",
    submit: "Get Assessment",
    loading: "Loading...",
    required: "Required",
    optional: "Optional",

    // Units
    liters: "L",
    years: "years",
    rupees: "₹",
    squareFeet: "sq ft",
    meters: "m",
  },

  hi: {
    // Navigation
    backToHome: "होम पर वापस जाएं",
    startAssessment: "मूल्यांकन शुरू करें",
    learnMore: "और जानें",

    // Homepage
    heroTitle: "अपनी छत पर वर्षा जल संचयन की क्षमता का आकलन करें",
    heroDescription:
      "हमारे व्यापक मूल्यांकन उपकरण के साथ जानें कि आप अपनी छत से कितना वर्षा जल एकत्र कर सकते हैं। टिकाऊ जल प्रबंधन और भूजल संरक्षण के लिए व्यक्तिगत सिफारिशें प्राप्त करें।",
    featuresTitle: "व्यापक मूल्यांकन सुविधाएं",
    whatYouGetTitle: "आपको अपने मूल्यांकन से क्या मिलेगा",
    ctaTitle: "अपनी वर्षा जल संचयन यात्रा शुरू करने के लिए तैयार हैं?",
    ctaDescription:
      "हजारों अन्य लोगों के साथ जुड़ें जो भूजल संरक्षण पर सकारात्मक प्रभाव डाल रहे हैं। कुछ ही मिनटों में अपना व्यक्तिगत मूल्यांकन प्राप्त करें।",

    // Assessment Form
    personalInfo: "व्यक्तिगत जानकारी",
    personalInfoDesc: "आइए आपकी बुनियादी जानकारी से शुरुआत करते हैं",
    locationDetails: "स्थान विवरण",
    locationDetailsDesc: "हमें अपनी संपत्ति के स्थान के बारे में बताएं",
    propertyDetails: "संपत्ति विवरण",
    propertyDetailsDesc: "आपकी छत और उपलब्ध स्थान के बारे में जानकारी",
    waterUsageBudget: "पानी का उपयोग और बजट",
    waterUsageBudgetDesc: "वर्तमान पानी का उपयोग और निवेश प्राथमिकताएं",

    // Form Fields
    fullName: "पूरा नाम",
    emailAddress: "ईमेल पता",
    phoneNumber: "फोन नंबर",
    propertyAddress: "संपत्ति का पता",
    city: "शहर",
    state: "राज्य",
    pincode: "पिन कोड",
    roofArea: "छत का क्षेत्रफल (वर्ग फुट)",
    roofType: "छत का प्रकार",
    numberOfDwellers: "निवासियों की संख्या",
    availableOpenSpace: "उपलब्ध खुला स्थान (वर्ग फुट)",
    currentWaterSources: "वर्तमान पानी के स्रोत",
    monthlyWaterBill: "मासिक पानी का बिल",
    budgetRange: "बजट सीमा",

    // Results
    assessmentResults: "मूल्यांकन परिणाम",
    feasibilityAssessment: "व्यवहार्यता मूल्यांकन",
    annualCollectionPotential: "वार्षिक संग्रह क्षमता",
    systemEfficiency: "सिस्टम दक्षता",
    estimatedInvestment: "अनुमानित निवेश",
    paybackPeriod: "वर्ष वापसी अवधि",

    // Common
    next: "अगला",
    previous: "पिछला",
    submit: "मूल्यांकन प्राप्त करें",
    loading: "लोड हो रहा है...",
    required: "आवश्यक",
    optional: "वैकल्पिक",

    // Units
    liters: "लीटर",
    years: "वर्ष",
    rupees: "₹",
    squareFeet: "वर्ग फुट",
    meters: "मीटर",
  },

  ta: {
    // Navigation
    backToHome: "முகப்புக்கு திரும்பு",
    startAssessment: "மதிப்பீட்டைத் தொடங்கு",
    learnMore: "மேலும் அறிய",

    // Homepage
    heroTitle: "உங்கள் கூரை மழைநீர் சேகரிப்பு திறனை மதிப்பிடுங்கள்",
    heroDescription:
      "எங்கள் விரிவான மதிப்பீட்டு கருவியுடன் உங்கள் கூரையிலிருந்து எவ்வளவு மழைநீரை சேகரிக்க முடியும் என்பதைக் கண்டறியுங்கள். நிலையான நீர் மேலாண்மை மற்றும் நிலத்தடி நீர் பாதுகாப்பிற்கான தனிப்பயனாக்கப்பட்ட பரிந்துரைகளைப் பெறுங்கள்.",
    featuresTitle: "விரிவான மதிப்பீட்டு அம்சங்கள்",
    whatYouGetTitle: "உங்கள் மதிப்பீட்டிலிருந்து நீங்கள் என்ன பெறுவீர்கள்",
    ctaTitle: "உங்கள் மழைநீர் சேகரிப்பு பயணத்தைத் தொடங்க தயாரா?",
    ctaDescription:
      "நிலத்தடி நீர் பாதுகாப்பில் நேர்மறையான தாக்கத்தை ஏற்படுத்தும் ஆயிரக்கணக்கான மற்றவர்களுடன் சேருங்கள். சில நிமிடங்களில் உங்கள் தனிப்பயனாக்கப்பட்ட மதிப்பீட்டைப் பெறுங்கள்.",

    // Assessment Form
    personalInfo: "தனிப்பட்ட தகவல்",
    personalInfoDesc: "உங்கள் அடிப்படை விவரங்களுடன் தொடங்குவோம்",
    locationDetails: "இடம் விவரங்கள்",
    locationDetailsDesc: "உங்கள் சொத்து இடத்தைப் பற்றி எங்களிடம் கூறுங்கள்",
    propertyDetails: "சொத்து விவரங்கள்",
    propertyDetailsDesc: "உங்கள் கூரை மற்றும் கிடைக்கும் இடத்தைப் பற்றிய தகவல்",
    waterUsageBudget: "நீர் பயன்பாடு மற்றும் பட்ஜெட்",
    waterUsageBudgetDesc: "தற்போதைய நீர் பயன்பாடு மற்றும் முதலீட்டு விருப்பத்தேர்வுகள்",

    // Form Fields
    fullName: "முழு பெயர்",
    emailAddress: "மின்னஞ்சல் முகவரி",
    phoneNumber: "தொலைபேசி எண்",
    propertyAddress: "சொத்து முகவரி",
    city: "நகரம்",
    state: "மாநிலம்",
    pincode: "பின் கோட்",
    roofArea: "கூரை பரப்பளவு (சதுர அடி)",
    roofType: "கூரை வகை",
    numberOfDwellers: "குடியிருப்பாளர்களின் எண்ணிக்கை",
    availableOpenSpace: "கிடைக்கும் திறந்த இடம் (சதுர அடி)",
    currentWaterSources: "தற்போதைய நீர் ஆதாரங்கள்",
    monthlyWaterBill: "மாதாந்திர நீர் கட்டணம்",
    budgetRange: "பட்ஜெட் வரம்பு",

    // Results
    assessmentResults: "மதிப்பீட்டு முடிவுகள்",
    feasibilityAssessment: "சாத்தியக்கூறு மதிப்பீடு",
    annualCollectionPotential: "வருடாந்திர சேகரிப்பு திறன்",
    systemEfficiency: "அமைப்பு திறன்",
    estimatedInvestment: "மதிப்பிடப்பட்ட முதலீடு",
    paybackPeriod: "ஆண்டுகள் திரும்பப் பெறும் காலம்",

    // Common
    next: "அடுத்து",
    previous: "முந்தைய",
    submit: "மதிப்பீட்டைப் பெறு",
    loading: "ஏற்றுகிறது...",
    required: "தேவையான",
    optional: "விருப்பமான",

    // Units
    liters: "லிட்டர்",
    years: "ஆண்டுகள்",
    rupees: "₹",
    squareFeet: "சதுர அடி",
    meters: "மீட்டர்",
  },

  te: {
    // Navigation
    backToHome: "హోమ్‌కు తిరిగి వెళ్లు",
    startAssessment: "అంచనా ప్రారంభించండి",
    learnMore: "మరింత తెలుసుకోండి",

    // Homepage
    heroTitle: "మీ పైకప్పు వర్షపు నీటి సేకరణ సామర్థ్యాన్ని అంచనా వేయండి",
    heroDescription:
      "మా సమగ్ర అంచనా సాధనంతో మీ పైకప్పు నుండి ఎంత వర్షపు నీటిని సేకరించగలరో తెలుసుకోండి. స్థిరమైన నీటి నిర్వహణ మరియు భూగర్భ జల సంరక్షణ కోసం వ్యక్తిగతీకరించిన సిఫార్సులను పొందండి.",
    featuresTitle: "సమగ్ర అంచనా లక్షణాలు",
    whatYouGetTitle: "మీ అంచనా నుండి మీరు ఏమి పొందుతారు",
    ctaTitle: "మీ వర్షపు నీటి సేకరణ ప్రయాణాన్ని ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?",
    ctaDescription:
      "భూగర్భ జల సంరక్షణపై సానుకూల ప్రభావం చూపుతున్న వేలాది మంది ఇతరులతో చేరండి. కేవలం కొన్ని నిమిషాల్లో మీ వ్యక్తిగతీకరించిన అంచనాను పొందండి.",

    // Assessment Form
    personalInfo: "వ్యక్తిగత సమాచారం",
    personalInfoDesc: "మీ ప్రాథమిక వివరాలతో ప్రారంభిద్దాం",
    locationDetails: "స్థాన వివరాలు",
    locationDetailsDesc: "మీ ఆస్తి స్థానం గురించి మాకు చెప్పండి",
    propertyDetails: "ఆస్తి వివరాలు",
    propertyDetailsDesc: "మీ పైకప్పు మరియు అందుబాటులో ఉన్న స్థలం గురించి సమాచారం",
    waterUsageBudget: "నీటి వినియోగం మరియు బడ్జెట్",
    waterUsageBudgetDesc: "ప్రస్తుత నీటి వినియోగం మరియు పెట్టుబడి ప్రాధాన్యతలు",

    // Form Fields
    fullName: "పూర్తి పేరు",
    emailAddress: "ఇమెయిల్ చిరునామా",
    phoneNumber: "ఫోన్ నంబర్",
    propertyAddress: "ఆస్తి చిరునామా",
    city: "నగరం",
    state: "రాష్ట్రం",
    pincode: "పిన్ కోడ్",
    roofArea: "పైకప్పు వైశాల్యం (చదరపు అడుగులు)",
    roofType: "పైకప్పు రకం",
    numberOfDwellers: "నివాసితుల సంఖ్య",
    availableOpenSpace: "అందుబాటులో ఉన్న బహిరంగ స్థలం (చదరపు అడుగులు)",
    currentWaterSources: "ప్రస్తుత నీటి వనరులు",
    monthlyWaterBill: "నెలవారీ నీటి బిల్లు",
    budgetRange: "బడ్జెట్ పరిధి",

    // Results
    assessmentResults: "అంచనా ఫలితాలు",
    feasibilityAssessment: "సాధ్యత అంచనా",
    annualCollectionPotential: "వార్షిక సేకరణ సామర్థ్యం",
    systemEfficiency: "వ్యవస్థ సామర్థ్యం",
    estimatedInvestment: "అంచనా వేసిన పెట్టుబడి",
    paybackPeriod: "సంవత్సరాలు తిరిగి పొందే కాలం",

    // Common
    next: "తదుపరి",
    previous: "మునుపటి",
    submit: "అంచనా పొందండి",
    loading: "లోడ్ అవుతోంది...",
    required: "అవసరం",
    optional: "ఐచ్ఛికం",

    // Units
    liters: "లీటర్లు",
    years: "సంవత్సరాలు",
    rupees: "₹",
    squareFeet: "చదరపు అడుగులు",
    meters: "మీటర్లు",
  },

  kn: {
    // Navigation
    backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    startAssessment: "ಮೌಲ್ಯಮಾಪನ ಪ್ರಾರಂಭಿಸಿ",
    learnMore: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",

    // Homepage
    heroTitle: "ನಿಮ್ಮ ಮೇಲ್ಛಾವಣಿಯ ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ",
    heroDescription:
      "ನಮ್ಮ ಸಮಗ್ರ ಮೌಲ್ಯಮಾಪನ ಸಾಧನದೊಂದಿಗೆ ನಿಮ್ಮ ಮೇಲ್ಛಾವಣಿಯಿಂದ ಎಷ್ಟು ಮಳೆನೀರನ್ನು ಸಂಗ್ರಹಿಸಬಹುದು ಎಂಬುದನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ. ಸುಸ್ಥಿರ ನೀರಿನ ನಿರ್ವಹಣೆ ಮತ್ತು ಅಂತರ್ಜಲ ಸಂರಕ್ಷಣೆಗಾಗಿ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.",
    featuresTitle: "ಸಮಗ್ರ ಮೌಲ್ಯಮಾಪನ ವೈಶಿಷ್ಟ್ಯಗಳು",
    whatYouGetTitle: "ನಿಮ್ಮ ಮೌಲ್ಯಮಾಪನದಿಂದ ನೀವು ಏನು ಪಡೆಯುತ್ತೀರಿ",
    ctaTitle: "ನಿಮ್ಮ ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    ctaDescription:
      "ಅಂತರ್ಜಲ ಸಂರಕ್ಷಣೆಯ ಮೇಲೆ ಧನಾತ್ಮಕ ಪ್ರಭಾವ ಬೀರುತ್ತಿರುವ ಸಾವಿರಾರು ಇತರರೊಂದಿಗೆ ಸೇರಿಕೊಳ್ಳಿ. ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪಡೆಯಿರಿ.",

    // Assessment Form
    personalInfo: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ",
    personalInfoDesc: "ನಿಮ್ಮ ಮೂಲಭೂತ ವಿವರಗಳೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸೋಣ",
    locationDetails: "ಸ್ಥಳದ ವಿವರಗಳು",
    locationDetailsDesc: "ನಿಮ್ಮ ಆಸ್ತಿಯ ಸ್ಥಳದ ಬಗ್ಗೆ ನಮಗೆ ತಿಳಿಸಿ",
    propertyDetails: "ಆಸ್ತಿಯ ವಿವರಗಳು",
    propertyDetailsDesc: "ನಿಮ್ಮ ಮೇಲ್ಛಾವಣಿ ಮತ್ತು ಲಭ್ಯವಿರುವ ಸ್ಥಳದ ಬಗ್ಗೆ ಮಾಹಿತಿ",
    waterUsageBudget: "ನೀರಿನ ಬಳಕೆ ಮತ್ತು ಬಜೆಟ್",
    waterUsageBudgetDesc: "ಪ್ರಸ್ತುತ ನೀರಿನ ಬಳಕೆ ಮತ್ತು ಹೂಡಿಕೆ ಆದ್ಯತೆಗಳು",

    // Form Fields
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    emailAddress: "ಇಮೇಲ್ ವಿಳಾಸ",
    phoneNumber: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
    propertyAddress: "ಆಸ್ತಿಯ ವಿಳಾಸ",
    city: "ನಗರ",
    state: "ರಾಜ್ಯ",
    pincode: "ಪಿನ್ ಕೋಡ್",
    roofArea: "ಮೇಲ್ಛಾವಣಿಯ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ)",
    roofType: "ಮೇಲ್ಛಾವಣಿಯ ಪ್ರಕಾರ",
    numberOfDwellers: "ನಿವಾಸಿಗಳ ಸಂಖ್ಯೆ",
    availableOpenSpace: "ಲಭ್ಯವಿರುವ ತೆರೆದ ಸ್ಥಳ (ಚದರ ಅಡಿ)",
    currentWaterSources: "ಪ್ರಸ್ತುತ ನೀರಿನ ಮೂಲಗಳು",
    monthlyWaterBill: "ಮಾಸಿಕ ನೀರಿನ ಬಿಲ್",
    budgetRange: "ಬಜೆಟ್ ವ್ಯಾಪ್ತಿ",

    // Results
    assessmentResults: "ಮೌಲ್ಯಮಾಪನ ಫಲಿತಾಂಶಗಳು",
    feasibilityAssessment: "ಕಾರ್ಯಸಾಧ್ಯತೆ ಮೌಲ್ಯಮಾಪನ",
    annualCollectionPotential: "ವಾರ್ಷಿಕ ಸಂಗ್ರಹಣೆ ಸಾಮರ್ಥ್ಯ",
    systemEfficiency: "ವ್ಯವಸ್ಥೆಯ ದಕ್ಷತೆ",
    estimatedInvestment: "ಅಂದಾಜು ಹೂಡಿಕೆ",
    paybackPeriod: "ವರ್ಷಗಳ ಮರುಪಾವತಿ ಅವಧಿ",

    // Common
    next: "ಮುಂದೆ",
    previous: "ಹಿಂದೆ",
    submit: "ಮೌಲ್ಯಮಾಪನ ಪಡೆಯಿರಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    required: "ಅಗತ್ಯವಿದೆ",
    optional: "ಐಚ್ಛಿಕ",

    // Units
    liters: "ಲೀಟರ್",
    years: "ವರ್ಷಗಳು",
    rupees: "₹",
    squareFeet: "ಚದರ ಅಡಿ",
    meters: "ಮೀಟರ್",
  },

  ml: {
    // Navigation
    backToHome: "ഹോമിലേക്ക് മടങ്ങുക",
    startAssessment: "വിലയിരുത്തൽ ആരംഭിക്കുക",
    learnMore: "കൂടുതൽ അറിയുക",

    // Homepage
    heroTitle: "നിങ്ങളുടെ മേൽക്കൂരയിലെ മഴവെള്ള സംഭരണ ​​സാധ്യത വിലയിരുത്തുക",
    heroDescription:
      "ഞങ്ങളുടെ സമഗ്ര വിലയിരുത്തൽ ഉപകരണം ഉപയോഗിച്ച് നിങ്ങളുടെ മേൽക്കൂരയിൽ നിന്ന് എത്ര മഴവെള്ളം ശേഖരിക്കാൻ കഴിയുമെന്ന് കണ്ടെത്തുക. സുസ്ഥിര ജല പരിപാലനത്തിനും ഭൂഗർഭജല സംരക്ഷണത്തിനുമായി വ്യക്തിഗതമാക്കിയ ശുപാർശകൾ നേടുക.",
    featuresTitle: "സമഗ്ര വിലയിരുത്തൽ സവിശേഷതകൾ",
    whatYouGetTitle: "നിങ്ങളുടെ വിലയിരുത്തലിൽ നിന്ന് നിങ്ങൾക്ക് എന്ത് ലഭിക്കും",
    ctaTitle: "നിങ്ങളുടെ മഴവെള്ള സംഭരണ ​​യാത്ര ആരംഭിക്കാൻ തയ്യാറാണോ?",
    ctaDescription:
      "ഭൂഗർഭജല സംരക്ഷണത്തിൽ നല്ല സ്വാധീനം ചെലുത്തുന്ന ആയിരക്കണക്കിന് മറ്റുള്ളവരോടൊപ്പം ചേരുക. ഏതാനും മിനിറ്റുകൾക്കുള്ളിൽ നിങ്ങളുടെ വ്യക്തിഗതമാക്കിയ വിലയിരുത്തൽ നേടുക.",

    // Assessment Form
    personalInfo: "വ്യക്തിഗത വിവരങ്ങൾ",
    personalInfoDesc: "നിങ്ങളുടെ അടിസ്ഥാന വിശദാംശങ്ങളിൽ നിന്ന് ആരംഭിക്കാം",
    locationDetails: "സ്ഥാന വിശദാംശങ്ങൾ",
    locationDetailsDesc: "നിങ്ങളുടെ സ്വത്തിന്റെ സ്ഥാനത്തെക്കുറിച്ച് ഞങ്ങളോട് പറയുക",
    propertyDetails: "സ്വത്ത് വിശദാംശങ്ങൾ",
    propertyDetailsDesc: "നിങ്ങളുടെ മേൽക്കൂരയെയും ലഭ്യമായ സ്ഥലത്തെയും കുറിച്ചുള്ള വിവരങ്ങൾ",
    waterUsageBudget: "ജല ഉപയോഗവും ബജറ്റും",
    waterUsageBudgetDesc: "നിലവിലെ ജല ഉപയോഗവും നിക്ഷേപ മുൻഗണനകളും",

    // Form Fields
    fullName: "പൂർണ്ണ നാമം",
    emailAddress: "ഇമെയിൽ വിലാസം",
    phoneNumber: "ഫോൺ നമ്പർ",
    propertyAddress: "സ്വത്ത് വിലാസം",
    city: "നഗരം",
    state: "സംസ്ഥാനം",
    pincode: "പിൻ കോഡ്",
    roofArea: "മേൽക്കൂര പ്രദേശം (ചതുരശ്ര അടി)",
    roofType: "മേൽക്കൂര തരം",
    numberOfDwellers: "നിവാസികളുടെ എണ്ണം",
    availableOpenSpace: "ലഭ്യമായ തുറന്ന സ്ഥലം (ചതുരശ്ര അടി)",
    currentWaterSources: "നിലവിലെ ജല സ്രോതസ്സുകൾ",
    monthlyWaterBill: "പ്രതിമാസ ജല ബിൽ",
    budgetRange: "ബജറ്റ് പരിധി",

    // Results
    assessmentResults: "വിലയിരുത്തൽ ഫലങ്ങൾ",
    feasibilityAssessment: "സാധ്യത വിലയിരുത്തൽ",
    annualCollectionPotential: "വാർഷിക ശേഖരണ സാധ്യത",
    systemEfficiency: "സിസ്റ്റം കാര്യക്ഷമത",
    estimatedInvestment: "കണക്കാക്കിയ നിക്ഷേപം",
    paybackPeriod: "വർഷങ്ങൾ തിരിച്ചടവ് കാലയളവ്",

    // Common
    next: "അടുത്തത്",
    previous: "മുമ്പത്തെ",
    submit: "വിലയിരുത്തൽ നേടുക",
    loading: "ലോഡ് ചെയ്യുന്നു...",
    required: "ആവശ്യമാണ്",
    optional: "ഓപ്ഷണൽ",

    // Units
    liters: "ലിറ്റർ",
    years: "വർഷങ്ങൾ",
    rupees: "₹",
    squareFeet: "ചതുരശ്ര അടി",
    meters: "മീറ്റർ",
  },

  gu: {
    // Navigation
    backToHome: "હોમ પર પાછા જાઓ",
    startAssessment: "મૂલ્યાંકન શરૂ કરો",
    learnMore: "વધુ જાણો",

    // Homepage
    heroTitle: "તમારી છતની વરસાદી પાણીની સંગ્રહ ક્ષમતાનું મૂલ્યાંકન કરો",
    heroDescription:
      "અમારા વ્યાપક મૂલ્યાંકન સાધન સાથે તમારી છત પરથી કેટલું વરસાદી પાણી એકત્રિત કરી શકાય તે શોધો. ટકાઉ પાણી વ્યવસ્થાપન અને ભૂગર્ભ જળ સંરક્ષણ માટે વ્યક્તિગત ભલામણો મેળવો.",
    featuresTitle: "વ્યાપક મૂલ્યાંકન લક્ષણો",
    whatYouGetTitle: "તમારા મૂલ્યાંકનમાંથી તમને શું મળશે",
    ctaTitle: "તમારી વરસાદી પાણી સંગ્રહની યાત્રા શરૂ કરવા તૈયાર છો?",
    ctaDescription:
      "ભૂગર્ભ જળ સંરક્ષણ પર સકારાત્મક અસર કરી રહેલા હજારો અન્ય લોકો સાથે જોડાઓ. માત્ર થોડી મિનિટોમાં તમારું વ્યક્તિગત મૂલ્યાંકન મેળવો.",

    // Assessment Form
    personalInfo: "વ્યક્તિગત માહિતી",
    personalInfoDesc: "ચાલો તમારી મૂળભૂત વિગતો સાથે શરૂઆત કરીએ",
    locationDetails: "સ્થાન વિગતો",
    locationDetailsDesc: "તમારી મિલકતના સ્થાન વિશે અમને કહો",
    propertyDetails: "મિલકત વિગતો",
    propertyDetailsDesc: "તમારી છત અને ઉપલબ્ધ જગ્યા વિશેની માહિતી",
    waterUsageBudget: "પાણીનો ઉપયોગ અને બજેટ",
    waterUsageBudgetDesc: "વર્તમાન પાણીનો ઉપયોગ અને રોકાણની પસંદગીઓ",

    // Form Fields
    fullName: "પૂરું નામ",
    emailAddress: "ઈમેઈલ સરનામું",
    phoneNumber: "ફોન નંબર",
    propertyAddress: "મિલકતનું સરનામું",
    city: "શહેર",
    state: "રાજ્ય",
    pincode: "પિન કોડ",
    roofArea: "છતનો વિસ્તાર (ચોરસ ફૂટ)",
    roofType: "છતનો પ્રકાર",
    numberOfDwellers: "રહેવાસીઓની સંખ્યા",
    availableOpenSpace: "ઉપલબ્ધ ખુલ્લી જગ્યા (ચોરસ ફૂટ)",
    currentWaterSources: "વર્તમાન પાણીના સ્રોતો",
    monthlyWaterBill: "માસિક પાણીનું બિલ",
    budgetRange: "બજેટ શ્રેણી",

    // Results
    assessmentResults: "મૂલ્યાંકન પરિણામો",
    feasibilityAssessment: "શક્યતા મૂલ્યાંકન",
    annualCollectionPotential: "વાર્ષિક સંગ્રહ ક્ષમતા",
    systemEfficiency: "સિસ્ટમ કાર્યક્ષમતા",
    estimatedInvestment: "અંદાજિત રોકાણ",
    paybackPeriod: "વર્ષો પેબેક પીરિયડ",

    // Common
    next: "આગળ",
    previous: "પાછળ",
    submit: "મૂલ્યાંકન મેળવો",
    loading: "લોડ થઈ રહ્યું છે...",
    required: "જરૂરી",
    optional: "વૈકલ્પિક",

    // Units
    liters: "લિટર",
    years: "વર્ષો",
    rupees: "₹",
    squareFeet: "ચોરસ ફૂટ",
    meters: "મીટર",
  },

  mr: {
    // Navigation
    backToHome: "मुख्यपृष्ठावर परत जा",
    startAssessment: "मूल्यमापन सुरू करा",
    learnMore: "अधिक जाणून घ्या",

    // Homepage
    heroTitle: "तुमच्या छतावरील पावसाच्या पाण्याच्या संचयनाच्या क्षमतेचे मूल्यमापन करा",
    heroDescription:
      "आमच्या सर्वसमावेशक मूल्यमापन साधनाने तुमच्या छतावरून किती पावसाचे पाणी गोळा करू शकता हे शोधा. शाश्वत पाणी व्यवस्थापन आणि भूजल संवर्धनासाठी वैयक्तिकृत शिफारसी मिळवा.",
    featuresTitle: "सर्वसमावेशक मूल्यमापन वैशिष्ट्ये",
    whatYouGetTitle: "तुमच्या मूल्यमापनातून तुम्हाला काय मिळेल",
    ctaTitle: "तुमचा पावसाच्या पाण्याच्या संचयनाचा प्रवास सुरू करण्यास तयार आहात?",
    ctaDescription:
      "भूजल संवर्धनावर सकारात्मक प्रभाव टाकणाऱ्या हजारो इतरांसोबत सामील व्हा. काही मिनिटांतच तुमचे वैयक्तिकृत मूल्यमापन मिळवा.",

    // Assessment Form
    personalInfo: "वैयक्तिक माहिती",
    personalInfoDesc: "तुमच्या मूलभूत तपशीलांसह सुरुवात करूया",
    locationDetails: "स्थान तपशील",
    locationDetailsDesc: "तुमच्या मालमत्तेच्या स्थानाबद्दल आम्हाला सांगा",
    propertyDetails: "मालमत्ता तपशील",
    propertyDetailsDesc: "तुमच्या छत आणि उपलब्ध जागेबद्दल माहिती",
    waterUsageBudget: "पाण्याचा वापर आणि बजेट",
    waterUsageBudgetDesc: "सध्याचा पाण्याचा वापर आणि गुंतवणुकीची प्राधान्ये",

    // Form Fields
    fullName: "पूर्ण नाव",
    emailAddress: "ईमेल पत्ता",
    phoneNumber: "फोन नंबर",
    propertyAddress: "मालमत्तेचा पत्ता",
    city: "शहर",
    state: "राज्य",
    pincode: "पिन कोड",
    roofArea: "छताचे क्षेत्रफळ (चौरस फूट)",
    roofType: "छताचा प्रकार",
    numberOfDwellers: "रहिवाशांची संख्या",
    availableOpenSpace: "उपलब्ध मोकळी जागा (चौरस फूट)",
    currentWaterSources: "सध्याचे पाण्याचे स्रोत",
    monthlyWaterBill: "मासिक पाण्याचे बिल",
    budgetRange: "बजेट श्रेणी",

    // Results
    assessmentResults: "मूल्यमापन परिणाम",
    feasibilityAssessment: "व्यवहार्यता मूल्यमापन",
    annualCollectionPotential: "वार्षिक संकलन क्षमता",
    systemEfficiency: "सिस्टम कार्यक्षमता",
    estimatedInvestment: "अंदाजित गुंतवणूक",
    paybackPeriod: "वर्षे परतफेड कालावधी",

    // Common
    next: "पुढे",
    previous: "मागे",
    submit: "मूल्यमापन मिळवा",
    loading: "लोड होत आहे...",
    required: "आवश्यक",
    optional: "पर्यायी",

    // Units
    liters: "लिटर",
    years: "वर्षे",
    rupees: "₹",
    squareFeet: "चौरस फूट",
    meters: "मीटर",
  },

  bn: {
    // Navigation
    backToHome: "হোমে ফিরে যান",
    startAssessment: "মূল্যায়ন শুরু করুন",
    learnMore: "আরও জানুন",

    // Homepage
    heroTitle: "আপনার ছাদের বৃষ্টির পানি সংগ্রহের সম্ভাবনা মূল্যায়ন করুন",
    heroDescription:
      "আমাদের ব্যাপক মূল্যায়ন সরঞ্জামের সাহায্যে আপনার ছাদ থেকে কতটা বৃষ্টির পানি সংগ্রহ করতে পারবেন তা আবিষ্কার করুন। টেকসই পানি ব্যবস্থাপনা এবং ভূগর্ভস্থ পানি সংরক্ষণের জন্য ব্যক্তিগতকৃত সুপারিশ পান।",
    featuresTitle: "ব্যাপক মূল্যায়ন বৈশিষ্ট্য",
    whatYouGetTitle: "আপনার মূল্যায়ন থেকে আপনি কী পাবেন",
    ctaTitle: "আপনার বৃষ্টির পানি সংগ্রহের যাত্রা শুরু করতে প্রস্তুত?",
    ctaDescription:
      "ভূগর্ভস্থ পানি সংরক্ষণে ইতিবাচক প্রভাব ফেলছেন এমন হাজার হাজার অন্যদের সাথে যোগ দিন। মাত্র কয়েক মিনিটেই আপনার ব্যক্তিগতকৃত মূল্যায়ন পান।",

    // Assessment Form
    personalInfo: "ব্যক্তিগত তথ্য",
    personalInfoDesc: "আসুন আপনার মৌলিক বিবরণ দিয়ে শুরু করি",
    locationDetails: "অবস্থানের বিবরণ",
    locationDetailsDesc: "আপনার সম্পত্তির অবস্থান সম্পর্কে আমাদের বলুন",
    propertyDetails: "সম্পত্তির বিবরণ",
    propertyDetailsDesc: "আপনার ছাদ এবং উপলব্ধ স্থান সম্পর্কে তথ্য",
    waterUsageBudget: "পানির ব্যবহার এবং বাজেট",
    waterUsageBudgetDesc: "বর্তমান পানির ব্যবহার এবং বিনিয়োগের পছন্দ",

    // Form Fields
    fullName: "পূর্ণ নাম",
    emailAddress: "ইমেইল ঠিকানা",
    phoneNumber: "ফোন নম্বর",
    propertyAddress: "সম্পত্তির ঠিকানা",
    city: "শহর",
    state: "রাজ্য",
    pincode: "পিন কোড",
    roofArea: "ছাদের এলাকা (বর্গফুট)",
    roofType: "ছাদের ধরন",
    numberOfDwellers: "বাসিন্দাদের সংখ্যা",
    availableOpenSpace: "উপলব্ধ খোলা জায়গা (বর্গফুট)",
    currentWaterSources: "বর্তমান পানির উৎস",
    monthlyWaterBill: "মাসিক পানির বিল",
    budgetRange: "বাজেট পরিসীমা",

    // Results
    assessmentResults: "মূল্যায়নের ফলাফল",
    feasibilityAssessment: "সম্ভাব্যতা মূল্যায়ন",
    annualCollectionPotential: "বার্ষিক সংগ্রহের সম্ভাবনা",
    systemEfficiency: "সিস্টেমের দক্ষতা",
    estimatedInvestment: "আনুমানিক বিনিয়োগ",
    paybackPeriod: "বছর ফেরত পাওয়ার সময়কাল",

    // Common
    next: "পরবর্তী",
    previous: "পূর্ববর্তী",
    submit: "মূল্যায়ন পান",
    loading: "লোড হচ্ছে...",
    required: "প্রয়োজনীয়",
    optional: "ঐচ্ছিক",

    // Units
    liters: "লিটার",
    years: "বছর",
    rupees: "₹",
    squareFeet: "বর্গফুট",
    meters: "মিটার",
  },
}

export function getTranslations(language: Language): Translations {
  return translations[language] || translations.en
}

export function getSupportedLanguages(): { code: Language; name: string; nativeName: string }[] {
  return [
    { code: "en", name: "English", nativeName: "English" },
    { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు" },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
    { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
    { code: "mr", name: "Marathi", nativeName: "मराठी" },
    { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  ]
}
