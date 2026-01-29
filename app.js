const { useState, useEffect } = React;

// Syllabus data structure for both exams
const EXAM_SYLLABUS = {
    NEET: {
        "Class 11": {
            Physics: [
                "Vectors",
                "Units and Measurements",
                "Motion in a Straight Line",
                "Motion in a Plane",
                "Laws of Motion",
                "Work, Energy and Power",
                "Rotational Motion",
                "Gravitation",
                "Mechanical Properties of Solids",
                "Mechanical Properties of Fluids",
                "Thermal Properties of Matter",
                "Thermodynamics",
                "Kinetic Theory",
                "Oscillations",
                "Waves"
            ],
            "Physical Chemistry": [
                "Some Basic Concepts of Chemistry",
                "Structure of atom",
                "States of Matter",
                "Thermodynamics",
                "Redox Reactions",
                "Chemical equilibrium",
                "Ionic equilibrium"
            ],
            "Organic Chemistry": [
                "Some Basic principles and Techniques (IUPAC Naming)",
                "Some Basic principles and Techniques (Isomerism)",
                "General organic chemistry (GOC)",
                "Purification, Characterisation, Qualitative & Quantitative",
                "Hydrocarbons"
            ],
            "Inorganic Chemistry": [
                "Classification of Elements and Periodicity in Properties",
                "Chemical Bonding and Molecular Structure",
                "The p-Block Elements"
            ],
            Botany: [
                "Cell-the unit of life",
                "Cell cycle cell division",
                "The living world",
                "Biological classification",
                "Plant kingdom",
                "Morphology of flowering plants",
                "Anatomy of flowering plants",
                "Photosynthesis in higher plants",
                "Respiration in plants",
                "Plant growth and development"
            ],
            Zoology: [
                "Structural Organisation in Animals",
                "Breathing & Exchange of Gases",
                "Body Fluids & Circulation",
                "Excretory Products & Their Elimination",
                "Locomotion & Movement",
                "Neural Control & Coordination",
                "Chemical Coordination & Integration",
                "Animal kingdom",
                "Biomolecules"
            ]
        },
        "Class 12": {
            Physics: [
                "Electric Charges and Fields",
                "Electrostatic Potential and Capacitance",
                "Current Electricity",
                "Moving Charges and Magnetism",
                "Magnetism and Matter",
                "Electromagnetic Induction",
                "Alternating Current",
                "Electromagnetic Waves",
                "Ray Optics and Optical Instruments",
                "Wave Optics",
                "Dual Nature of Radiation and Matter",
                "Atoms",
                "Nuclei",
                "Semiconductor Electronics",
                "Communication Systems"
            ],
            "Physical Chemistry": [
                "Solutions",
                "Electrochemistry",
                "Chemical Kinetics",
                "Surface Chemistry",
                "Solid State"
            ],
            "Organic Chemistry": [
                "Haloalkanes and Haloarenes",
                "Alcohols, Phenols and Ethers",
                "Aldehydes, Ketones and Carboxylic Acids",
                "Amines",
                "Biomolecules",
                "Polymers",
                "Chemistry in Everyday Life"
            ],
            "Inorganic Chemistry": [
                "General Principles and Processes of Isolation of Elements",
                "The p-Block Elements",
                "The d-Block and f-Block Elements",
                "Coordination Compounds"
            ],
            Botany: [
                "Reproduction in Organisms",
                "Sexual Reproduction in Flowering Plants",
                "Human Reproduction",
                "Reproductive Health",
                "Principles of Inheritance and Variation",
                "Molecular Basis of Inheritance",
                "Evolution",
                "Human Health and Disease",
                "Strategies for Enhancement in Food Production",
                "Microbes in Human Welfare",
                "Biotechnology Principles and Processes",
                "Biotechnology and its Applications",
                "Organisms and Populations",
                "Ecosystem",
                "Biodiversity and Conservation",
                "Environmental Issues"
            ],
            Zoology: [
                "Reproduction in Organisms",
                "Sexual Reproduction in Flowering Plants",
                "Human Reproduction",
                "Reproductive Health",
                "Principles of Inheritance and Variation",
                "Molecular Basis of Inheritance",
                "Evolution",
                "Human Health and Disease",
                "Strategies for Enhancement in Food Production",
                "Microbes in Human Welfare",
                "Biotechnology Principles and Processes",
                "Biotechnology and its Applications",
                "Organisms and Populations",
                "Ecosystem",
                "Biodiversity and Conservation",
                "Environmental Issues"
            ]
        }
    },
    JEE: {
        "Class 11": {
            Physics: [
                "Vectors",
                "Units and Measurements",
                "Motion in a Straight Line",
                "Motion in a Plane",
                "Laws of Motion",
                "Work, Energy and Power",
                "Rotational Motion",
                "Gravitation",
                "Mechanical Properties of Solids",
                "Mechanical Properties of Fluids",
                "Thermal Properties of Matter",
                "Thermodynamics",
                "Kinetic Theory",
                "Oscillations",
                "Waves"
            ],
            "Physical Chemistry": [
                "Some Basic Concepts of Chemistry",
                "Structure of atom",
                "States of Matter",
                "Thermodynamics",
                "Redox Reactions",
                "Chemical equilibrium",
                "Ionic equilibrium"
            ],
            "Organic Chemistry": [
                "Some Basic principles and Techniques (IUPAC Naming)",
                "Some Basic principles and Techniques (Isomerism)",
                "General organic chemistry (GOC)",
                "Purification, Characterisation, Qualitative & Quantitative",
                "Hydrocarbons"
            ],
            "Inorganic Chemistry": [
                "Classification of Elements and Periodicity in Properties",
                "Chemical Bonding and Molecular Structure",
                "Hydrogen",
                "The s-Block Elements",
                "The p-Block Elements",
                "Environmental Chemistry"
            ],
            Mathematics: [
                "Sets",
                "Relations and Functions",
                "Trigonometric Functions",
                "Principle of Mathematical Induction",
                "Complex Numbers and Quadratic Equations",
                "Linear Inequalities",
                "Permutations and Combinations",
                "Binomial Theorem",
                "Sequences and Series",
                "Straight Lines",
                "Conic Sections",
                "Introduction to Three Dimensional Geometry",
                "Limits and Derivatives",
                "Mathematical Reasoning",
                "Statistics",
                "Probability"
            ]
        },
        "Class 12": {
            Physics: [
                "Electric Charges and Fields",
                "Electrostatic Potential and Capacitance",
                "Current Electricity",
                "Moving Charges and Magnetism",
                "Magnetism and Matter",
                "Electromagnetic Induction",
                "Alternating Current",
                "Electromagnetic Waves",
                "Ray Optics and Optical Instruments",
                "Wave Optics",
                "Dual Nature of Radiation and Matter",
                "Atoms",
                "Nuclei",
                "Semiconductor Electronics",
                "Communication Systems"
            ],
            "Physical Chemistry": [
                "Solutions",
                "Electrochemistry",
                "Chemical Kinetics",
                "Surface Chemistry",
                "Solid State"
            ],
            "Organic Chemistry": [
                "Haloalkanes and Haloarenes",
                "Alcohols, Phenols and Ethers",
                "Aldehydes, Ketones and Carboxylic Acids",
                "Amines",
                "Biomolecules",
                "Polymers",
                "Chemistry in Everyday Life"
            ],
            "Inorganic Chemistry": [
                "General Principles and Processes of Isolation of Elements",
                "The p-Block Elements",
                "The d-Block and f-Block Elements",
                "Coordination Compounds"
            ],
            Mathematics: [
                "Relations and Functions",
                "Inverse Trigonometric Functions",
                "Matrices",
                "Determinants",
                "Continuity and Differentiability",
                "Application of Derivatives",
                "Integrals",
                "Application of Integrals",
                "Differential Equations",
                "Vector Algebra",
                "Three Dimensional Geometry",
                "Linear Programming",
                "Probability"
            ]
        }
    }
};

const App = () => {
    // Initialize state from localStorage or defaults
    const [currentExam, setCurrentExam] = useState(() => {
        return localStorage.getItem('selectedExam') || null;
    });
    const [selectedClass, setSelectedClass] = useState(() => {
        return localStorage.getItem('selectedClass') || null;
    });
    
    const [view, setView] = useState(() => {
        // If exam and class are saved, start at home, otherwise exam-select
        return (currentExam && selectedClass) ? 'home' : 'exam-select';
    });
    
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [data, setData] = useState(() => {
        const savedData = localStorage.getItem('neetJeeTrackerData');
        return savedData ? JSON.parse(savedData) : {};
    });
    const [showModal, setShowModal] = useState(false);
    const [modalConfig, setModalConfig] = useState({});
    const [toast, setToast] = useState({ show: false, message: '' });

    // Save data to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('neetJeeTrackerData', JSON.stringify(data));
    }, [data]);

    // Save exam and class to localStorage whenever they change
    useEffect(() => {
        if (currentExam) {
            localStorage.setItem('selectedExam', currentExam);
        }
    }, [currentExam]);

    useEffect(() => {
        if (selectedClass) {
            localStorage.setItem('selectedClass', selectedClass);
        }
    }, [selectedClass]);

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const updateChapterData = (classLevel, subject, chapter, updates) => {
        const key = `${currentExam}-${classLevel}-${subject}-${chapter}`;
        setData(prev => ({
            ...prev,
            [key]: { ...(prev[key] || {}), ...updates }
        }));
        showToast('Progress updated!');
    };

    const getChapterData = (classLevel, subject, chapter) => {
        const key = `${currentExam}-${classLevel}-${subject}-${chapter}`;
        return data[key] || {};
    };

    const getChapterProgress = (classLevel, subject, chapter) => {
        const chapterData = getChapterData(classLevel, subject, chapter);
        const tasks = ['pyq', 'shortNotes', 'ncert', 'test', 'revision1', 'revision2', 'revision3', 'revision4', 'revision5'];
        const completed = tasks.filter(task => chapterData[task]).length;
        return Math.round((completed / tasks.length) * 100);
    };

    const getSubjectProgress = (classLevel, subject) => {
        const chapters = EXAM_SYLLABUS[currentExam][classLevel][subject];
        const totalProgress = chapters.reduce((sum, chapter) => {
            return sum + getChapterProgress(classLevel, subject, chapter);
        }, 0);
        return Math.round(totalProgress / chapters.length);
    };

    const getAnalytics = () => {
        const subjects = Object.keys(EXAM_SYLLABUS[currentExam][selectedClass]);
        let totalChapters = 0;
        let completedChapters = 0;
        let totalProgress = 0;
        let strongCount = 0;
        let moderateCount = 0;
        let weakCount = 0;
        let totalSatisfaction = 0;
        let satisfactionCount = 0;

        let minProgress = 100;
        let neglectedSubject = '';

        subjects.forEach(subject => {
            const chapters = EXAM_SYLLABUS[currentExam][selectedClass][subject];
            const subjectProgress = getSubjectProgress(selectedClass, subject);

            if (subjectProgress < minProgress) {
                minProgress = subjectProgress;
                neglectedSubject = subject;
            }

            chapters.forEach(chapter => {
                totalChapters++;
                const progress = getChapterProgress(selectedClass, subject, chapter);
                totalProgress += progress;

                if (progress === 100) completedChapters++;

                const chapterData = getChapterData(selectedClass, subject, chapter);
                if (chapterData.satisfaction) {
                    totalSatisfaction += chapterData.satisfaction;
                    satisfactionCount++;

                    if (chapterData.satisfaction >= 8) strongCount++;
                    else if (chapterData.satisfaction >= 5) moderateCount++;
                    else weakCount++;
                }
            });
        });

        return {
            overallProgress: Math.round(totalProgress / totalChapters),
            totalChapters,
            completedChapters,
            strongCount,
            moderateCount,
            weakCount,
            avgSatisfaction: satisfactionCount > 0 ? (totalSatisfaction / satisfactionCount).toFixed(1) : 0,
            neglectedSubject,
            neglectedProgress: minProgress
        };
    };

    const resetChapter = () => {
        setModalConfig({
            title: 'Reset Chapter',
            message: 'Are you sure you want to reset all progress for this chapter?',
            onConfirm: () => {
                const key = `${currentExam}-${selectedClass}-${selectedSubject}-${selectedChapter}`;
                setData(prev => {
                    const newData = { ...prev };
                    delete newData[key];
                    return newData;
                });
                showToast('Chapter reset successfully!');
                setShowModal(false);
            }
        });
        setShowModal(true);
    };

    const resetAll = () => {
        setModalConfig({
            title: 'Reset All Data',
            message: 'Are you sure you want to reset ALL progress? This cannot be undone!',
            onConfirm: () => {
                setData({});
                showToast('All data reset successfully!');
                setShowModal(false);
            }
        });
        setShowModal(true);
    };

    const changeExam = () => {
        setView('exam-select');
        setSelectedSubject(null);
        setSelectedChapter(null);
    };

    const selectExam = (exam, classLevel) => {
        setCurrentExam(exam);
        setSelectedClass(classLevel);
        setView('home');
        showToast(`${exam} - ${classLevel} selected!`);
    };

    // Export data function
    const exportData = () => {
        const exportObject = {
            version: '1.0',
            exam: currentExam,
            class: selectedClass,
            data: data,
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(exportObject, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `neet-jee-tracker-${currentExam}-${selectedClass}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast('Data exported successfully!');
    };

    // Import data function
    const importData = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (!importedData.data) {
                    showToast('Invalid file format!');
                    return;
                }

                // Merge imported data with existing data
                setData(prev => ({
                    ...prev,
                    ...importedData.data
                }));

                // Optionally update exam and class if they match
                if (importedData.exam && importedData.class) {
                    showToast(`Data imported! (${importedData.exam} - ${importedData.class})`);
                } else {
                    showToast('Data imported successfully!');
                }
            } catch (error) {
                showToast('Error importing file!');
                console.error('Import error:', error);
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    };

    const getSubjectClass = (subject) => {
        const subjectMap = {
            'Physics': 'subject-physics',
            'Botany': 'subject-botany',
            'Zoology': 'subject-zoology',
            'Mathematics': 'subject-mathematics',
            'Physical Chemistry': 'subject-physical-chemistry',
            'Organic Chemistry': 'subject-organic-chemistry',
            'Inorganic Chemistry': 'subject-inorganic-chemistry'
        };
        return subjectMap[subject] || '';
    };

    // Exam Selection View
    const ExamSelectView = () => {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'header' },
                React.createElement('h1', { className: 'logo' }, 'NEET & JEE Syllabus Tracker'),
                React.createElement('p', { className: 'tagline' }, 'Select Your Exam and Class')
            ),
            React.createElement('div', { className: 'grid grid-2' },
                // NEET Class 11
                React.createElement('div', { 
                    className: 'card exam-card',
                    onClick: () => selectExam('NEET', 'Class 11')
                },
                    React.createElement('div', { className: 'exam-icon' }, '🏥'),
                    React.createElement('h2', { className: 'card-title' }, 'NEET'),
                    React.createElement('p', { className: 'card-subtitle' }, 'Class 11')
                ),
                // NEET Class 12
                React.createElement('div', { 
                    className: 'card exam-card',
                    onClick: () => selectExam('NEET', 'Class 12')
                },
                    React.createElement('div', { className: 'exam-icon' }, '🏥'),
                    React.createElement('h2', { className: 'card-title' }, 'NEET'),
                    React.createElement('p', { className: 'card-subtitle' }, 'Class 12')
                ),
                // JEE Class 11
                React.createElement('div', { 
                    className: 'card exam-card',
                    onClick: () => selectExam('JEE', 'Class 11')
                },
                    React.createElement('div', { className: 'exam-icon' }, '⚙️'),
                    React.createElement('h2', { className: 'card-title' }, 'JEE'),
                    React.createElement('p', { className: 'card-subtitle' }, 'Class 11')
                ),
                // JEE Class 12
                React.createElement('div', { 
                    className: 'card exam-card',
                    onClick: () => selectExam('JEE', 'Class 12')
                },
                    React.createElement('div', { className: 'exam-icon' }, '⚙️'),
                    React.createElement('h2', { className: 'card-title' }, 'JEE'),
                    React.createElement('p', { className: 'card-subtitle' }, 'Class 12')
                )
            )
        );
    };

    // Home Page
    const HomePage = () => {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Change Exam/Class'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, `${currentExam} - ${selectedClass}`)
            ),
            React.createElement('div', { className: 'header' },
                React.createElement('h1', { className: 'logo' }, `${currentExam} Syllabus Tracker`),
                React.createElement('p', { className: 'tagline' }, `${selectedClass} - Track Your Progress`)
            ),
            
            // Social Links
            React.createElement('div', { className: 'social-links' },
                React.createElement('a', { 
                    href: 'https://www.instagram.com', 
                    target: '_blank',
                    className: 'social-link instagram'
                }, '📷 Instagram'),
                React.createElement('a', { 
                    href: 'mailto:example@gmail.com',
                    className: 'social-link gmail'
                }, '✉️ Gmail')
            ),

            // Subject Cards
            React.createElement('div', { className: 'grid grid-3', style: { marginTop: '2rem' } },
                Object.keys(EXAM_SYLLABUS[currentExam][selectedClass]).map(subject =>
                    React.createElement('div', {
                        key: subject,
                        className: `card ${getSubjectClass(subject)}`,
                        onClick: () => {
                            setSelectedSubject(subject);
                            setView('chapters');
                        }
                    },
                        React.createElement('h2', { className: 'card-title' }, subject),
                        React.createElement('p', { className: 'card-subtitle' }, 
                            `${EXAM_SYLLABUS[currentExam][selectedClass][subject].length} Chapters`
                        ),
                        React.createElement('div', { className: 'progress-container' },
                            React.createElement('div', { className: 'progress-label' },
                                React.createElement('span', null, 'Progress'),
                                React.createElement('span', null, `${getSubjectProgress(selectedClass, subject)}%`)
                            ),
                            React.createElement('div', { className: 'progress-bar-bg' },
                                React.createElement('div', { 
                                    className: 'progress-bar-fill', 
                                    style: { width: `${getSubjectProgress(selectedClass, subject)}%` } 
                                })
                            )
                        )
                    )
                )
            ),

            // Dashboard and Reset buttons
            React.createElement('div', { className: 'action-buttons', style: { marginTop: '2rem' } },
                React.createElement('button', { 
                    className: 'btn btn-primary',
                    onClick: () => setView('dashboard')
                }, '📊 View Dashboard'),
                React.createElement('button', { 
                    className: 'btn btn-success',
                    onClick: exportData
                }, '📤 Export Data'),
                React.createElement('button', { 
                    className: 'btn btn-secondary',
                    onClick: () => document.getElementById('import-file-input').click()
                }, '📥 Import Data'),
                React.createElement('input', {
                    id: 'import-file-input',
                    type: 'file',
                    accept: 'application/json',
                    style: { display: 'none' },
                    onChange: importData
                }),
                React.createElement('button', { 
                    className: 'btn btn-danger',
                    onClick: resetAll
                }, '🔄 Reset All Data')
            )
        );
    };

    // Subjects View
    const SubjectsView = () => {
        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Change Exam/Class'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedClass)
            ),
            React.createElement('div', { className: 'header' },
                React.createElement('h2', { className: 'logo' }, selectedClass),
                React.createElement('p', { className: 'tagline' }, 'Select a subject')
            ),
            React.createElement('div', { className: 'grid grid-3' },
                Object.keys(EXAM_SYLLABUS[currentExam][selectedClass]).map(subject =>
                    React.createElement('div', {
                        key: subject,
                        className: `card ${getSubjectClass(subject)}`,
                        onClick: () => {
                            setSelectedSubject(subject);
                            setView('chapters');
                        }
                    },
                        React.createElement('h2', { className: 'card-title' }, subject),
                        React.createElement('p', { className: 'card-subtitle' }, 
                            `${EXAM_SYLLABUS[currentExam][selectedClass][subject].length} Chapters`
                        ),
                        React.createElement('div', { className: 'progress-container' },
                            React.createElement('div', { className: 'progress-label' },
                                React.createElement('span', null, 'Progress'),
                                React.createElement('span', null, `${getSubjectProgress(selectedClass, subject)}%`)
                            ),
                            React.createElement('div', { className: 'progress-bar-bg' },
                                React.createElement('div', { 
                                    className: 'progress-bar-fill', 
                                    style: { width: `${getSubjectProgress(selectedClass, subject)}%` } 
                                })
                            )
                        )
                    )
                )
            )
        );
    };

    // Chapters View
    const ChaptersView = () => {
        const [editMode, setEditMode] = useState(false);
        const [customChapters, setCustomChapters] = useState(() => {
            const saved = localStorage.getItem(`custom-${currentExam}-${selectedClass}-${selectedSubject}`);
            return saved ? JSON.parse(saved) : [];
        });
        const [newChapterName, setNewChapterName] = useState('');
        const [editingChapter, setEditingChapter] = useState(null);
        const [editValue, setEditValue] = useState('');

        const allChapters = [...(EXAM_SYLLABUS[currentExam][selectedClass][selectedSubject] || []), ...customChapters];

        useEffect(() => {
            localStorage.setItem(`custom-${currentExam}-${selectedClass}-${selectedSubject}`, JSON.stringify(customChapters));
        }, [customChapters, currentExam, selectedClass, selectedSubject]);

        const addCustomChapter = () => {
            if (newChapterName.trim()) {
                setCustomChapters(prev => [...prev, newChapterName.trim()]);
                setNewChapterName('');
                showToast('Chapter added!');
            }
        };

        const deleteCustomChapter = (chapter) => {
            setCustomChapters(prev => prev.filter(c => c !== chapter));
            const key = `${currentExam}-${selectedClass}-${selectedSubject}-${chapter}`;
            setData(prev => {
                const newData = { ...prev };
                delete newData[key];
                return newData;
            });
            showToast('Chapter deleted!');
        };

        const startEditing = (chapter) => {
            setEditingChapter(chapter);
            setEditValue(chapter);
        };

        const saveEdit = () => {
            if (editValue.trim() && editValue !== editingChapter) {
                const oldKey = `${currentExam}-${selectedClass}-${selectedSubject}-${editingChapter}`;
                const newKey = `${currentExam}-${selectedClass}-${selectedSubject}-${editValue.trim()}`;
                
                setData(prev => {
                    const newData = { ...prev };
                    if (newData[oldKey]) {
                        newData[newKey] = newData[oldKey];
                        delete newData[oldKey];
                    }
                    return newData;
                });

                setCustomChapters(prev => prev.map(c => c === editingChapter ? editValue.trim() : c));
                showToast('Chapter renamed!');
            }
            setEditingChapter(null);
            setEditValue('');
        };

        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Change Exam/Class'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('subjects') }, selectedClass),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedSubject)
            ),
            React.createElement('div', { className: 'header' },
                React.createElement('h2', { className: 'logo' }, selectedSubject),
                React.createElement('p', { className: 'tagline' }, `${allChapters.length} Chapters`)
            ),
            React.createElement('div', { style: { display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' } },
                React.createElement('button', {
                    className: `btn ${editMode ? 'btn-secondary' : 'btn-primary'} edit-toggle-btn`,
                    onClick: () => setEditMode(!editMode)
                }, editMode ? '✓ Done Editing' : '✏️ Edit Chapters')
            ),
            React.createElement('div', { className: 'grid grid-3' },
                allChapters.map(chapter => {
                    const progress = getChapterProgress(selectedClass, selectedSubject, chapter);
                    const isCustom = customChapters.includes(chapter);
                    const isEditing = editingChapter === chapter;

                    return React.createElement('div', {
                        key: chapter,
                        className: `card chapter-card ${getSubjectClass(selectedSubject)}`
                    },
                        isEditing 
                            ? React.createElement('input', {
                                className: 'chapter-edit-input',
                                value: editValue,
                                onChange: (e) => setEditValue(e.target.value),
                                onBlur: saveEdit,
                                onKeyPress: (e) => e.key === 'Enter' && saveEdit(),
                                autoFocus: true
                            })
                            : React.createElement('div', { 
                                className: 'chapter-header',
                                style: { display: 'flex', alignItems: 'center', gap: '0.5rem' }
                            },
                                React.createElement('h3', { 
                                    className: 'chapter-title',
                                    onClick: () => {
                                        if (!editMode) {
                                            setSelectedChapter(chapter);
                                            setView('detail');
                                        }
                                    },
                                    style: { 
                                        cursor: editMode ? 'default' : 'pointer',
                                        flex: 1
                                    }
                                }, chapter),
                                editMode && isCustom && React.createElement('button', {
                                    className: 'btn btn-secondary',
                                    style: { padding: '0.25rem 0.5rem', fontSize: '0.8rem' },
                                    onClick: () => startEditing(chapter)
                                }, '✏️'),
                                editMode && isCustom && React.createElement('button', {
                                    className: 'delete-chapter-btn',
                                    onClick: () => deleteCustomChapter(chapter)
                                }, '×')
                            ),
                        !isEditing && React.createElement('div', { 
                            className: 'progress-container',
                            onClick: () => {
                                if (!editMode) {
                                    setSelectedChapter(chapter);
                                    setView('detail');
                                }
                            },
                            style: { cursor: editMode ? 'default' : 'pointer' }
                        },
                            React.createElement('div', { className: 'progress-label' },
                                React.createElement('span', null, 'Progress'),
                                React.createElement('span', null, `${progress}%`)
                            ),
                            React.createElement('div', { className: 'progress-bar-bg' },
                                React.createElement('div', { 
                                    className: 'progress-bar-fill', 
                                    style: { width: `${progress}%` } 
                                })
                            )
                        )
                    );
                }),
                editMode && React.createElement('div', { className: 'card add-chapter-card' },
                    newChapterName ? React.createElement('div', { className: 'add-chapter-form' },
                        React.createElement('input', {
                            type: 'text',
                            className: 'chapter-edit-input',
                            placeholder: 'Enter chapter name...',
                            value: newChapterName,
                            onChange: (e) => setNewChapterName(e.target.value),
                            onKeyPress: (e) => e.key === 'Enter' && addCustomChapter(),
                            autoFocus: true
                        }),
                        React.createElement('div', { className: 'action-buttons', style: { marginTop: '1rem' } },
                            React.createElement('button', { 
                                className: 'btn btn-primary',
                                onClick: addCustomChapter
                            }, 'Add'),
                            React.createElement('button', { 
                                className: 'btn btn-secondary',
                                onClick: () => setNewChapterName('')
                            }, 'Cancel')
                        )
                    ) : React.createElement(React.Fragment, null,
                        React.createElement('div', { className: 'add-chapter-icon' }, '+'),
                        React.createElement('p', { 
                            className: 'card-subtitle',
                            onClick: () => setNewChapterName(' '),
                            style: { cursor: 'pointer' }
                        }, 'Add Custom Chapter')
                    )
                )
            )
        );
    };

    // Detail View
    const DetailView = () => {
        const chapterData = getChapterData(selectedClass, selectedSubject, selectedChapter);
        const progress = getChapterProgress(selectedClass, selectedSubject, selectedChapter);

        const tasks = [
            { label: 'PYQs Done', key: 'pyq' },
            { label: 'Short Notes Made', key: 'shortNotes' },
            { label: 'NCERT Reading Done', key: 'ncert' },
            { label: 'Test Completed', key: 'test' },
            { label: 'Revision 1', key: 'revision1' },
            { label: 'Revision 2', key: 'revision2' },
            { label: 'Revision 3', key: 'revision3' },
            { label: 'Revision 4', key: 'revision4' },
            { label: 'Revision 5', key: 'revision5' },
        ];

        return React.createElement('div', { className: 'container detail-page' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Change Exam/Class'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('subjects') }, selectedClass),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('chapters') }, selectedSubject),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, selectedChapter)
            ),
            React.createElement('div', { className: `detail-card ${getSubjectClass(selectedSubject)}` },
                React.createElement('div', { className: 'detail-header' },
                    React.createElement('h2', { className: 'detail-title' }, selectedChapter),
                    React.createElement('div', { className: 'progress-container' },
                        React.createElement('div', { className: 'progress-label' },
                            React.createElement('span', { style: { fontSize: '1.1rem', fontWeight: '700' } }, 'Overall Progress'),
                            React.createElement('span', { style: { fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' } }, `${progress}%`)
                        ),
                        React.createElement('div', { className: 'progress-bar-bg', style: { height: '14px' } },
                            React.createElement('div', { className: 'progress-bar-fill', style: { width: `${progress}%` } })
                        )
                    )
                ),
                React.createElement('table', { className: 'task-table' },
                    React.createElement('tbody', null,
                        tasks.map(task => React.createElement('tr', { key: task.key },
                            React.createElement('td', { className: 'task-label' }, task.label),
                            React.createElement('td', { className: 'checkbox-wrapper' },
                                React.createElement('input', {
                                    type: 'checkbox',
                                    className: 'custom-checkbox',
                                    checked: !!chapterData[task.key],
                                    onChange: (e) => {
                                        updateChapterData(selectedClass, selectedSubject, selectedChapter, { [task.key]: e.target.checked });
                                    }
                                })
                            )
                        )),
                        React.createElement('tr', null,
                            React.createElement('td', { className: 'task-label' }, 'Satisfaction Level'),
                            React.createElement('td', null,
                                React.createElement('div', { className: 'star-rating' },
                                    [...Array(10)].map((_, i) => React.createElement('span', {
                                        key: i,
                                        className: `star ${(chapterData.satisfaction || 0) > i ? 'filled' : ''}`,
                                        onClick: () => {
                                            updateChapterData(selectedClass, selectedSubject, selectedChapter, { satisfaction: i + 1 });
                                        }
                                    }, '★'))
                                )
                            )
                        )
                    )
                ),
                React.createElement('div', { className: 'action-buttons' },
                    React.createElement('button', { className: 'btn btn-danger', onClick: resetChapter }, 'Reset Chapter')
                )
            )
        );
    };

    const DashboardView = () => {
        const analytics = getAnalytics();

        return React.createElement('div', { className: 'container' },
            React.createElement('div', { className: 'nav-breadcrumb' },
                React.createElement('span', { className: 'breadcrumb-item', onClick: changeExam }, 'Change Exam/Class'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item', onClick: () => setView('home') }, 'Home'),
                React.createElement('span', { className: 'breadcrumb-separator' }, '/'),
                React.createElement('span', { className: 'breadcrumb-item active' }, 'Dashboard')
            ),
            React.createElement('div', { className: 'header', style: { marginBottom: '2rem' } },
                React.createElement('h2', { className: 'logo', style: { fontSize: '2rem' } }, `${currentExam} - ${selectedClass} Performance Analytics`)
            ),
            React.createElement('div', { className: 'dashboard-stats' },
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.overallProgress}%`),
                    React.createElement('div', { className: 'stat-label' }, 'Overall Completion')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.completedChapters}/${analytics.totalChapters}`),
                    React.createElement('div', { className: 'stat-label' }, 'Chapters Completed')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--success)' } }, analytics.strongCount),
                    React.createElement('div', { className: 'stat-label' }, 'Strong Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--warning)' } }, analytics.moderateCount),
                    React.createElement('div', { className: 'stat-label' }, 'Moderate Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value', style: { color: 'var(--danger)' } }, analytics.weakCount),
                    React.createElement('div', { className: 'stat-label' }, 'Weak Chapters')
                ),
                React.createElement('div', { className: 'stat-card' },
                    React.createElement('div', { className: 'stat-value' }, `${analytics.avgSatisfaction}/10`),
                    React.createElement('div', { className: 'stat-label' }, 'Avg Satisfaction')
                )
            ),
            React.createElement('div', { className: 'card', style: { marginTop: '2rem' } },
                React.createElement('h3', { className: 'card-title' }, 'Most Neglected Subject'),
                React.createElement('p', { className: 'card-subtitle' }, analytics.neglectedSubject),
                React.createElement('div', { className: 'progress-container' },
                    React.createElement('div', { className: 'progress-label' },
                        React.createElement('span', null, 'Progress'),
                        React.createElement('span', null, `${analytics.neglectedProgress}%`)
                    ),
                    React.createElement('div', { className: 'progress-bar-bg' },
                        React.createElement('div', { className: 'progress-bar-fill', style: { width: `${analytics.neglectedProgress}%` } })
                    )
                )
            )
        );
    };

    return React.createElement(React.Fragment, null,
        view === 'exam-select' && React.createElement(ExamSelectView),
        view === 'home' && React.createElement(HomePage),
        view === 'subjects' && React.createElement(SubjectsView),
        view === 'chapters' && React.createElement(ChaptersView),
        view === 'detail' && React.createElement(DetailView),
        view === 'dashboard' && React.createElement(DashboardView),
        showModal && React.createElement('div', { className: 'modal', onClick: () => setShowModal(false) },
            React.createElement('div', { className: 'modal-content', onClick: (e) => e.stopPropagation() },
                React.createElement('h3', { className: 'modal-title' }, modalConfig.title),
                React.createElement('p', null, modalConfig.message),
                React.createElement('div', { className: 'modal-buttons' },
                    React.createElement('button', { className: 'btn btn-secondary', onClick: () => setShowModal(false) }, 'Cancel'),
                    React.createElement('button', { className: 'btn btn-danger', onClick: modalConfig.onConfirm }, 'Confirm')
                )
            )
        ),
        toast.show && React.createElement('div', { className: 'toast' }, toast.message)
    );
};

ReactDOM.render(React.createElement(App), document.getElementById('root'));
