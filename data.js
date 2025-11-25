/* 
    COMPREHENSIVE DATA FILE FOR SPANISH LEARNING
    Updated: Spanish Grammar, Pronunciations (Hindi), Ser/Estar, Gender.
*/

const syllabus = [
    // ==========================================
    // PART 1: THE FUNDAMENTALS
    // ==========================================
    {
        type: "table",
        title: "1. Alphabet - Vowels (स्वर)",
        description: "Spanish vowels are clear and short. They are very similar to Hindi vowels.",
        headers: ["Letter", "Hindi Sound", "Spanish Example"],
        rows: [
            ["A", "आ", "Amigo (अमीगो) - Friend"],
            ["E", "ए", "Elefante (एलेफान्ते) - Elephant"],
            ["I", "ई", "Isla (इस्ला) - Island"],
            ["O", "ओ", "Ojo (ओहो) - Eye"],
            ["U", "ऊ", "Uva (ऊवा) - Grape"]
        ]
    },
    {
        type: "table",
        title: "2. Alphabet - Special Consonants",
        headers: ["Letter", "Hindi Sound", "Spanish Example"],
        rows: [
            ["H", "Silent (मौन)", "Hola (ओला) - Hello"],
            ["J", "ह / ख़ (Throaty H)", "Jugo (हूगो) - Juice"],
            ["LL", "य / ज (Y/J)", "Llamar (यामार) - To Call"],
            ["Ñ", "न्य (Nya)", "Niño (नीन्यो) - Boy"],
            ["RR", "र्र (Rolled R)", "Perro (पेर्रो) - Dog"],
            ["V", "ब (Soft B)", "Vida (बीदा) - Life"],
            ["Z", "स / थ (S/Th)", "Azul (असूल) - Blue"]
        ]
    },
    {
        type: "table",
        title: "3. Numbers (संख्याएँ)",
        headers: ["Number", "Hindi", "Spanish"],
        rows: [
            ["0", "शून्य", "Cero (सेरो)"],
            ["1", "एक", "Uno (ऊनो)"],
            ["2", "दो", "Dos (दोस)"],
            ["3", "तीन", "Tres (त्रेस)"],
            ["4", "चार", "Cuatro (क्वात्रो)"],
            ["5", "पाँच", "Cinco (सिन्को)"],
            ["6", "छह", "Seis (सेइस)"],
            ["7", "सात", "Siete (सिएते)"],
            ["8", "आठ", "Ocho (ओचो)"],
            ["9", "नौ", "Nueve (nueve)"],
            ["10", "दस", "Diez (दिएस)"],
            ["20", "बीस", "Veinte (बेइन्ते)"],
            ["50", "पचास", "Cincuenta (सिन्क्वेन्ता)"],
            ["100", "सौ", "Cien (सिएन)"]
        ]
    },
    {
        type: "table",
        title: "4. Days of the Week",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Monday", "सोमवार", "Lunes (लूनेस)"],
            ["Tuesday", "मंगलवार", "Martes (मारतेस)"],
            ["Wednesday", "बुधवार", "Miércoles (मिएरकोलेस)"],
            ["Thursday", "गुरुवार", "Jueves (हुएवेस)"],
            ["Friday", "शुक्रवार", "Viernes (बिएरनेस)"],
            ["Saturday", "शनिवार", "Sábado (साबादो)"],
            ["Sunday", "रविवार", "Domingo (दोमिंगो)"]
        ]
    },
    {
        type: "table",
        title: "5. Months of the Year",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["January", "जनवरी", "Enero (एनेरो)"],
            ["February", "फ़रवरी", "Febrero (फेब्रेरो)"],
            ["March", "मार्च", "Marzo (मार्सो)"],
            ["April", "अप्रैल", "Abril (अब्रील)"],
            ["May", "मई", "Mayo (मायो)"],
            ["June", "जून", "Junio (हूनियो)"],
            ["July", "जुलाई", "Julio (हूलियो)"],
            ["August", "अगस्त", "Agosto (अगोस्तो)"],
            ["September", "सितंबर", "Septiembre (सेप्तिमम्ब्रे)"],
            ["October", "अक्टूबर", "Octubre (ओक्टूब्रे)"],
            ["November", "नवंबर", "Noviembre (नोविएम्ब्रे)"],
            ["December", "दिसंबर", "Diciembre (दिसिएम्ब्रे)"]
        ]
    },

    // ==========================================
    // PART 2: NOUNS & PRONOUNS
    // ==========================================
    {
        type: "theory",
        title: "6. Theory: Gender (El vs La)",
        content: `
            <p>In Spanish, every noun is either <b>Masculine</b> or <b>Feminine</b>.</p>
            <ul>
                <li><b>Masculine:</b> Usually ends in <b>-o</b>. Use article <b>El</b>. (e.g., El chico)</li>
                <li><b>Feminine:</b> Usually ends in <b>-a</b>. Use article <b>La</b>. (e.g., La chica)</li>
                <li><b>Exceptions:</b> El problema (Masculine), La mano (Feminine).</li>
            </ul>
        `
    },
    {
        type: "table",
        title: "7a. Pluralization Rules (-s / -es)",
        description: "If it ends in a vowel, add 's'. If consonant, add 'es'.",
        headers: ["Word", "Plural Rule", "Spanish Result (Pronunciation)"],
        rows: [
            ["Cat (Gato)", "Ends in 'o' (Vowel) -> add s", "Gatos (गातोस)"],
            ["House (Casa)", "Ends in 'a' (Vowel) -> add s", "Casas (कासास)"],
            ["Flower (Flor)", "Ends in 'r' (Consonant) -> add es", "Flores (फ्लोरेस)"],
            ["Woman (Mujer)", "Ends in 'r' (Consonant) -> add es", "Mujeres (मुहेरेस)"]
        ]
    },
    {
        type: "table",
        title: "7b. Pluralization Practice List",
        description: "Practice converting singular to plural.",
        headers: ["English", "Hindi", "Spanish Plural"],
        rows: [
            ["Dogs", "कुत्ते", "Perros (पेर्रोस)"],
            ["Cars", "गाड़ियाँ", "Coches (कोचेस)"],
            ["Trees", "पेड़", "Árboles (आरबोलेस)"],
            ["Friends (Male)", "दोस्त", "Amigos (अमीगोस)"],
            ["Cities", "शहर", "Ciudades (सियुदादेस)"]
        ]
    },
    {
        type: "table",
        title: "8. Personal Pronouns (Subject)",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["I", "मैं", "Yo (यो)"],
            ["You (Informal)", "तुम", "Tú (तू)"],
            ["He / She / It", "वह", "Él / Ella (एल / एया)"],
            ["You (Formal)", "आप", "Usted (उस्तेद)"],
            ["We", "हम", "Nosotros (नोसोत्रोस)"],
            ["They", "वे", "Ellos / Ellas (एयोस / एयास)"]
        ]
    },
    {
        type: "table",
        title: "9a. Possessive Adjectives (My, Your...)",
        description: "These come before the noun.",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["My", "मेरा", "Mi (मी)"],
            ["Your", "तुम्हारा", "Tu (तू)"],
            ["His / Her / Its", "उसका", "Su (सू)"],
            ["Our", "हमारा", "Nuestro (नुएस्त्रो)"],
            ["Their", "उनका", "Su (सू)"]
        ]
    },
    {
        type: "table",
        title: "9b. Possessives in Context",
        description: "Spanish possessives agree with the noun they possess (singular/plural).",
        headers: ["English", "Hindi", "Spanish Example"],
        rows: [
            ["My house", "मेरा घर", "Mi casa (मी कासा)"],
            ["My books", "मेरी किताबें", "Mis libros (मिस लीब्रोस)"],
            ["Our friend (Male)", "हमारा दोस्त", "Nuestro amigo (नुएस्त्रो अमीगो)"],
            ["Our house", "हमारा घर", "Nuestra casa (नुएस्त्रा कासा) - *Matches Gender*"],
            ["Their car", "उनका कार", "Su coche (सू कोचे)"]
        ]
    },

    // ==========================================
    // PART 3: THE MASTER TENSE MATRIX
    // VERB: HABLAR (TO SPEAK)
    // ==========================================
    {
        type: "theory",
        title: "10. Theory: The Master Verb List",
        content: `
            <p>We will use <b>Hablar (To Speak)</b> to demonstrate all major tenses. Spanish verbs change endings for every person.</p>
        `
    },
    {
        type: "table",
        title: "11. Present Indicative (Habitual)",
        description: "General facts or current habits. (Ta hai / Ti hai)",
        headers: ["English", "Hindi", "Spanish (Hablar)"],
        rows: [
            ["I speak", "मैं बोलता हूँ", "Hablo (आब्लो)"],
            ["You speak", "तुम बोलते हो", "Hablas (आब्लास)"],
            ["He speaks", "वह बोलता है", "Habla (आब्ला)"],
            ["We speak", "हम बोलते हैं", "Hablamos (आब्लामोस)"],
            ["They speak", "वे बोलते हैं", "Hablan (आब्लान)"]
        ]
    },
    {
        type: "table",
        title: "12. Present Continuous (Action Now)",
        description: "Happening right now. Use Estar + -ando. (Raha hai)",
        headers: ["English", "Hindi", "Spanish (Estar + Hablando)"],
        rows: [
            ["I am speaking", "मैं बोल रहा हूँ", "Estoy hablando (एस्तोय आब्lando)"],
            ["You are speaking", "तुम बोल रहे हो", "Estás hablando (एस्तास आब्lando)"],
            ["He is speaking", "वह बोल रहा है", "Está hablando (एस्ता आब्lando)"],
            ["We are speaking", "हम बोल रहे हैं", "Estamos hablando (एस्तामोस आब्lando)"]
        ]
    },
    {
        type: "table",
        title: "13. Preterite (Simple Past)",
        description: "Completed action in the past. (Bola / Baat ki)",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["I spoke", "मैंने बोला", "Hablé (आब्ले)"],
            ["You spoke", "तुमने बोला", "Hablaste (आब्लास्ते)"],
            ["He spoke", "उसने बोला", "Habló (आब्लो)"],
            ["We spoke", "हमने बोला", "Hablamos (आब्लामोस)"]
        ]
    },
    {
        type: "table",
        title: "14. Simple Future",
        description: "Will happen. (Ga / Gi / Ge)",
        headers: ["English", "Hindi", "Spanish (Infinitive + é/ás/á)"],
        rows: [
            ["I will speak", "मैं बोलूँगा", "Hablaré (आब्लारे)"],
            ["You will speak", "तुम बोलोगे", "Hablarás (आब्लारास)"],
            ["He will speak", "वह बोलेगा", "Hablará (आब्लारा)"],
            ["We will speak", "हम बोलेंगे", "Hablaremos (आब्लारेमोस)"]
        ]
    },
    {
        type: "table",
        title: "15. Imperfect (Past Habitual/Continuous)",
        description: "Used to happen or was happening. (Raha tha / Karta tha)",
        headers: ["English", "Hindi", "Spanish (-aba endings)"],
        rows: [
            ["I was speaking / used to speak", "मैं बोल रहा था", "Hablaba (आब्लावा)"],
            ["You were speaking", "तुम बोल रहे थे", "Hablabas (आब्लावास्)"],
            ["He was speaking", "वह बोल रहा था", "Hablaba (आब्लावा)"],
            ["We were speaking", "हम बोल रहे थे", "Hablábamos (आब्लावामोस)"]
        ]
    },
    {
        type: "table",
        title: "16. Present Perfect",
        description: "Action completed recently. Use Haber + -ado. (Chuka hoon)",
        headers: ["English", "Hindi", "Spanish (He/Has/Ha + Hablado)"],
        rows: [
            ["I have spoken", "मैं बोल चुका हूँ", "He hablado (ए आब्लादो)"],
            ["You have spoken", "तुम बोल चुके हो", "Has hablado (आस आब्लादो)"],
            ["He has spoken", "वह बोल चुका है", "Ha hablado (आ आब्लादो)"]
        ]
    },
    {
        type: "table",
        title: "17. Past Perfect",
        description: "Happened before another past action. (Chuka tha)",
        headers: ["English", "Hindi", "Spanish (Había + Hablado)"],
        rows: [
            ["I had spoken", "मैं बोल चुका था", "Había hablado (अबिया आब्लादो)"],
            ["You had spoken", "तुम बोल चुके थे", "Habías hablado (अबियास आब्लादो)"]
        ]
    },
    {
        type: "table",
        title: "18. Future Continuous",
        description: "Will be happening. (Raha hounga)",
        headers: ["English", "Hindi", "Spanish (Estaré + Hablando)"],
        rows: [
            ["I will be speaking", "मैं बोल रहा हूँगा", "Estaré hablando (एस्तारे आब्लादो)"]
        ]
    },
    {
        type: "table",
        title: "19. Future Perfect",
        description: "Will have completed. (Chuka hounga)",
        headers: ["English", "Hindi", "Spanish (Habré + Hablado)"],
        rows: [
            ["I will have spoken", "मैं बोल चुका हूँगा", "Habré hablado (आब्रे आब्लादो)"]
        ]
    },
    {
        type: "table",
        title: "20. Subjunctive Present (Desire/Doubt)",
        description: "Used when expressing wants or doubts. (Ki main boloon)",
        headers: ["English", "Hindi", "Spanish (Opposite vowel ending)"],
        rows: [
            ["(That) I speak", "(कि) मैं बोलूँ", "Hable (आब्ले)"],
            ["(That) You speak", "(कि) तुम बोलो", "Hables (आब्लेस)"],
            ["I want you to speak", "मैं चाहता हूँ कि तुम बोलो", "Quiero que hables"]
        ]
    },
    {
        type: "table",
        title: "21. Conditional Tense (Would)",
        description: "Hypothetical situations. (Bolta / Bolta)",
        headers: ["English", "Hindi", "Spanish (Infinitive + ía)"],
        rows: [
            ["I would speak", "मैं बोलता", "Hablaría (आब्लारिया)"],
            ["You would speak", "तुम बोलते", "Hablarías (आब्लारियास)"]
        ]
    },

    // ==========================================
    // PART 4: EXERCISE (TENSES)
    // ==========================================
    {
        type: "exercise",
        title: "22. Exercise: Tenses Practice",
        questions: [
            {
                question: "Verb: <b>Comer</b> (To Eat). <br>Convert to Present (I eat).",
                answer: "Como (Comer -> Com + o)"
            },
            {
                question: "Verb: <b>Vivir</b> (To Live). <br>Convert to Simple Past (He lived).",
                answer: "Vivió (Vivir -> Viv + ió)"
            },
            {
                question: "Verb: <b>Hablar</b> (To Speak). <br>Convert to Future (We will speak).",
                answer: "Hablaremos (Hablar + emos)"
            }
        ]
    },

    // ==========================================
    // PART 5: MODAL VERBS
    // ==========================================
    {
        type: "table",
        title: "23. Modals: Can, Must, Want",
        headers: ["English", "Hindi", "Spanish Rule"],
        rows: [
            ["I can speak (Ability)", "मैं बोल सकता हूँ", "Puedo hablar (पूएदो...)"],
            ["I must speak (Necessity)", "मुझे बोलना है", "Debo hablar (देबो...)"],
            ["I want to speak (Desire)", "मैं बोलना चाहता हूँ", "Quiero hablar (किएरो...)"],
            ["Speak! (Command)", "बोलो!", "¡Habla! (आब्ला)"],
            ["Don't speak! (Negative)", "मत बोलो!", "¡No hables! (नो आब्लेस)"]
        ]
    },

    // ==========================================
    // PART 6: SYNTAX & PREPOSITIONS
    // ==========================================
    {
        type: "theory",
        title: "24. Theory: Ser vs Estar (To Be)",
        content: `
            <p>Spanish has two verbs for "To Be".</p>
            <ul>
                <li><b>Ser:</b> Permanent traits, identity, time. (I am a man, It is 5pm).</li>
                <li><b>Estar:</b> Temporary states, location, emotions. (I am happy today, I am in Madrid).</li>
            </ul>
        `
    },
    {
        type: "table",
        title: "25. Common Prepositions",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["To", "को / की तरफ", "A (आ)"],
            ["Of / From", "का / से", "De (दे)"],
            ["In / On", "में / पर", "En (एन)"],
            ["With", "साथ", "Con (कोन)"],
            ["For", "लिए", "Para / Por (पारा / पोर)"],
            ["Without", "बिना", "Sin (सिन)"]
        ]
    },
    {
        type: "exercise",
        title: "26. Exercise: Ser vs Estar",
        questions: [
            {
                question: "She is tall. (Permanent trait). Ser or Estar?",
                answer: "Ser -> Ella es alta."
            },
            {
                question: "She is sad. (Temporary emotion). Ser or Estar?",
                answer: "Estar -> Ella está triste."
            },
            {
                question: "I am in the house. (Location). Ser or Estar?",
                answer: "Estar -> Estoy en casa."
            }
        ]
    },
    {
        type: "table",
        title: "27. Question Words",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["What?", "क्या?", "¿Qué? (के)"],
            ["Where?", "कहाँ?", "¿Dónde? (दोंदे)"],
            ["Who?", "कौन?", "¿Quién? (किएन)"],
            ["When?", "कब?", "¿Cuándo? (क्वान्दो)"],
            ["Why?", "क्यों?", "¿Por qué? (पोर के)"],
            ["How?", "कैसे?", "¿Cómo? (कोमो)"]
        ]
    },

    // ==========================================
    // PART 7: VOCABULARY EXPANSION
    // ==========================================
    {
        type: "table",
        title: "28. Common Adjectives",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Good / Bad", "अच्छा / बुरा", "Bueno / Malo (ब्यूएनो / मालो)"],
            ["Big / Small", "बड़ा / छोटा", "Grande / Pequeño (ग्रांदे / पेकेन्यो)"],
            ["Hot / Cold", "गर्म / ठंडा", "Caliente / Frío (कालियन्ते / फ्रियो)"],
            ["Beautiful / Ugly", "सुंदर / बदसूरत", "Bonito / Feo (बोनीतो / फेओ)"],
            ["Fast / Slow", "तेज़ / धीरा", "Rápido / Lento (रापिदो / लेंतो)"],
            ["Expensive / Cheap", "महंगा / सस्ता", "Caro / Barato (कारो / बारातो)"]
        ]
    },
    {
        type: "table",
        title: "29. Colors",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Red", "लाल", "Rojo (रोहो)"],
            ["White", "सफेद", "Blanco (ब्लांको)"],
            ["Black", "काला", "Negro (नेग्रो)"],
            ["Blue", "नीला", "Azul (असूल)"],
            ["Green", "हरा", "Verde (बेर्दे)"],
            ["Yellow", "पीला", "Amarillo (अमारियो)"]
        ]
    },
    {
        type: "table",
        title: "30. Family Members",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Mother", "माँ", "Madre (माद्रे)"],
            ["Father", "पिता", "Padre (पाद्रे)"],
            ["Sister", "बहन", "Hermana (एरमाना)"],
            ["Brother", "भाई", "Hermano (एरमानो)"],
            ["Aunt", "चाची/बुआ", "Tía (तीया)"],
            ["Uncle", "चाचा/मामा", "Tío (तीयो)"],
            ["Son", "beta", "Hijo (ईहो)"],
            ["Daughter", "beti", "Hija (ईहा)"]
        ]
    },
    {
        type: "table",
        title: "31. Body Parts",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Head", "सिर", "Cabeza (काबेसा)"],
            ["Eye", "आंख", "Ojo (ओहो)"],
            ["Hand", "हाथ", "Mano (मानो)"],
            ["Foot", "पैर", "Pie (पिए)"],
            ["Stomach", "पेट", "Estómago (एस्तोमागो)"]
        ]
    },
    {
        type: "table",
        title: "32. Common Foods",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Bread", "रोटी", "Pan (पान)"],
            ["Water", "पानी", "Agua (आग्वा)"],
            ["Tea", "चाय", "Té (ते)"],
            ["Coffee", "कॉफ़ी", "Café (काफे)"],
            ["Chicken", "मुर्गी", "Pollo (पोयो)"],
            ["Meat", "मांस", "Carne (कारने)"],
            ["Vegetable", "सब्जी", "Verdura (बेर्दूरा)"]
        ]
    },
    {
        type: "table",
        title: "33. Professions",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Doctor", "डॉक्टर", "Médico (मेदिको)"],
            ["Teacher", "अध्यापक", "Maestro / Profesor (माएस्त्रो)"],
            ["Student", "छात्र", "Estudiante (एस्तूदियान्ते)"],
            ["Engineer", "अभियन्ता", "Ingeniero (इन्हेनिएरो)"],
            ["Driver", "चालक", "Conductor (कोन्दूक्तोर)"]
        ]
    },

    // ==========================================
    // PART 8: PHRASES & CONVERSATION
    // ==========================================
    {
        type: "table",
        title: "34. Detailed Greetings",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Good Morning", "सुप्रभात", "Buenos días (बुएनोस दीयास)"],
            ["Good Afternoon", "शुभ दोपहर", "Buenas tardes (बुएनास तारदेस)"],
            ["Good Evening/Night", "शुभ संध्या", "Buenas noches (बुएनास नोचेस)"],
            ["See you later", "बाद में मिलते हैं", "Hasta luego (अस्ता लुएगो)"],
            ["Welcome", "स्वागत है", "Bienvenido (बिएनबेनीदो)"]
        ]
    },
    {
        type: "table",
        title: "35. Language Skills Phrases",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["I speak English", "मैं अंग्रेजी बोलता हूँ", "Hablo inglés (आब्लो इंग्लेस)"],
            ["I don't speak Spanish", "मैं स्पेनिश नहीं बोलता", "No hablo español (नो आब्लो एस्पान्योल)"],
            ["Do you speak English?", "क्या आप अंग्रेजी बोलते हैं?", "¿Hablas inglés? (आब्लास इंग्लेस)"],
            ["I understand", "मैं समझता हूँ", "Entiendo (एन्तिएन्दो)"],
            ["I don't understand", "मैं नहीं समझा", "No entiendo (नो एन्तिएन्दो)"]
        ]
    },
    {
        type: "table",
        title: "36. Emotions & Actions",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["I love you", "मैं तुमसे प्यार करता हूँ", "Te quiero / Te amo (ते किएरो)"],
            ["I like it", "मुझे यह पसंद है", "Me gusta (मे गुस्ता)"],
            ["I am sleeping", "मैं सो रहा हूँ", "Estoy durmiendo (एस्तोय दुरमिएन्दो)"],
            ["I am hungry", "मुझे भूख लगी है", "Tengo hambre (तेंगो अम्ब्रे - *Have hunger)"],
            ["I am thirsty", "मुझे प्यास लगी है", "Tengo sed (तेंगो सेद)"]
        ]
    },
    {
        type: "table",
        title: "37. Introduction Conversation",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Hello, what is your name?", "नमस्ते, आपका नाम क्या है?", "Hola, ¿cómo te llamas? (कोमो ते यामास)"],
            ["My name is John.", "मेरा नाम जॉन है।", "Me llamo John. (मे यामो John)"],
            ["Nice to meet you.", "आपसे मिल कर खुशी हुई।", "Mucho gusto. (मूचो गुस्तो)"],
            ["Where are you from?", "आप कहाँ से हैं?", "¿De dónde eres? (दे दोंदे एरेस)"]
        ]
    },
    // ==========================================
    // PART 9: SEASONS, TIME & LOGIC WORDS
    // ==========================================
    {
        type: "table",
        title: "38. Seasons (Mousam)",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Summer", "गर्मी", "Verano (बेरानो)"],
            ["Winter", "सर्दी", "Invierno (इन्विएर्नो)"],
            ["Spring", "वसंत", "Primavera (प्रीमाबेरा)"],
            ["Autumn/Fall", "पतझड़", "Otoño (ओतोन्यो)"]
        ]
    },
    {
        type: "table",
        title: "39. Directions & Location",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["Right", "दायां", "Derecha (देरेचा)"],
            ["Left", "बायां", "Izquierda (इस्किएर्दा)"],
            ["Straight", "सीधा", "Recto (रेक्टो)"],
            ["Here", "यहाँ", "Aquí (अकी)"],
            ["There", "वहाँ", "Allí (अयी)"]
        ]
    },
    {
        type: "table",
        title: "40. Telling Time",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["What time is it?", "समय क्या हुआ है?", "¿Qué hora es? (के ओरा एस)"],
            ["Hour", "घंटा", "Hora (ओरा)"],
            ["Minute", "मिनट", "Minuto (मीनूतो)"],
            ["It is 3 o'clock", "तीन बजे हैं", "Son las tres. (सोन लास त्रेस)"],
            ["It is 1 o'clock", "एक बजा है", "Es la una. (एस ला ऊना)"]
        ]
    },
    {
        type: "table",
        title: "41. Connecting Words (Conjunctions)",
        description: "Words to connect sentences.",
        headers: ["English", "Hindi", "Spanish"],
        rows: [
            ["And", "aur (और)", "Y (ई)"],
            ["But", "lekin (लेकिन)", "Pero (पेरो)"],
            ["Or", "ya (या)", "O (ओ)"],
            ["Because", "kyunki (क्योंकि)", "Porque (पोरके)"],
            ["With", "saath (साथ)", "Con (कोन)"]
        ]
    },

    // ==========================================
    // PART 10: FINAL CHALLENGE
    // ==========================================
    {
        type: "exercise",
        title: "42. Final Mixed Practice",
        questions: [
            {
                question: "Translate: <b>I am eating because I am hungry.</b>",
                answer: "Estoy comiendo porque tengo hambre."
            },
            {
                question: "Translate: <b>My house is big.</b> (Hint: Big=Grande)",
                answer: "Mi casa es grande."
            },
            {
                question: "Translate: <b>I do not speak Spanish.</b>",
                answer: "No hablo español."
            }
        ]
    }
];