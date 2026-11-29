import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ScrollView, Modal, Linking, Platform } from 'react-native';

// 🌐 Global Shared Stores
let GLOBAL_ASSIGNMENTS = [
    {
        assignment_id: 1,
        level: 'Primary',
        class_name: 'Primary 4 (P.4 East)',
        subject_name: 'Mathematics',
        title: 'Fractions & Decimals Exercise',
        instructions: 'Complete questions 1 to 5 on page 42.',
        due_date: '2026-05-10',
        status: 'Pending',
        attached_file: 'math_handout.pdf',
        submissionsCount: 1,
        studentSubmissions: [
            { studentName: 'Kaladi Esther Marion', textAnswer: 'Done', fileName: 'solution.pdf', date: '2026-03-30' }
        ]
    }
];

let GLOBAL_GRADES = [
    {
        id: 1,
        subject: 'Mathematics',
        title: 'Long Division Assessment',
        score: '88%',
        grade: 'A',
        feedback: 'Excellent working steps!',
        date: '2026-03-12'
    }
];

export default function DashboardScreen({ route, navigation }) {
    const { user } = route.params || { fullName: 'Kaladi Esther Marion', role: 'Student' };

    const [selectedLevel, setSelectedLevel] = useState('Primary');
    const [selectedClass, setSelectedClass] = useState('Primary 4 (P.4 East)');
    const [selectedTerm, setSelectedTerm] = useState('Term I 2026');

    const [classModalVisible, setClassModalVisible] = useState(false);
    const [termModalVisible, setTermModalVisible] = useState(false);

    const primaryClasses = ['Primary 1', 'Primary 2', 'Primary 3', 'Primary 4 (P.4 East)', 'Primary 5', 'Primary 6', 'Primary 7'];
    const secondaryClasses = ['Senior One', 'Senior Two', 'Senior Three (S.3 Science)', 'Senior Four', 'Senior Five', 'Senior Six'];
    const availableTerms = ['Term I 2026', 'Term II 2026', 'Term III 2026'];
    const primarySubjects = ['Mathematics', 'English Language', 'Integrated Science', 'Social Studies'];
    const secondarySubjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'ICT'];

    const [, forceUpdate] = useState({});

    // Tabs & Inputs
    const [studentTab, setStudentTab] = useState('assignments');
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [textAnswer, setTextAnswer] = useState('');
    const [attachedFileName, setAttachedFileName] = useState(null);

    const [teacherTab, setTeacherTab] = useState('publish');
    const [teacherTitle, setTeacherTitle] = useState('');
    const [teacherInstructions, setTeacherInstructions] = useState('');
    const [teacherSubject, setTeacherSubject] = useState('Mathematics');
    const [teacherAttachedFile, setTeacherAttachedFile] = useState(null);

    const [gradingModalVisible, setGradingModalVisible] = useState(false);
    const [selectedSubmissionToGrade, setSelectedSubmissionToGrade] = useState(null);
    const [feedbackText, setFeedbackText] = useState('');
    const [scoreText, setScoreText] = useState('');

    // Safe assignment list without breaking crashes
    const filteredAssignments = GLOBAL_ASSIGNMENTS;

    const handleDownloadAssignment = (title, fileName) => {
        const target = fileName || 'handout.pdf';
        if (Platform.OS === 'web' && typeof document !== 'undefined') {
            try {
                const element = document.createElement('a');
                const file = new Blob([`HAMS File: ${title}`], { type: 'text/plain' });
                element.href = URL.createObjectURL(file);
                element.download = target;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
            } catch (e) {
                console.log('Web download fallback');
            }
        }
        Alert.alert('Download Successful 📥', `File "${target}" downloaded!`);
    };

    const handleStudentFileUpload = () => {
        if (Platform.OS === 'web' && typeof document !== 'undefined') {
            try {
                const input = document.createElement('input');
                input.type = 'file';
                input.onchange = (e) => {
                    if (e.target.files[0]) {
                        setAttachedFileName(e.target.files[0].name);
                        Alert.alert('Attached', `File "${e.target.files[0].name}" attached ✅`);
                    }
                };
                input.click();
                return;
            } catch (e) {}
        }
        setAttachedFileName('student_solution.pdf');
        Alert.alert('Attached', 'File "student_solution.pdf" attached.');
    };

    const handleTeacherFileUpload = () => {
        if (Platform.OS === 'web' && typeof document !== 'undefined') {
            try {
                const input = document.createElement('input');
                input.type = 'file';
                input.onchange = (e) => {
                    if (e.target.files[0]) {
                        setTeacherAttachedFile(e.target.files[0].name);
                        Alert.alert('Handout', `File "${e.target.files[0].name}" ready ✅`);
                    }
                };
                input.click();
                return;
            } catch (e) {}
        }
        setTeacherAttachedFile('teacher_handout.pdf');
        Alert.alert('Handout', 'File "teacher_handout.pdf" attached.');
    };

    const handleSetReminder = (title) => {
        Alert.alert('Reminder Added ⏰', `Task reminder created for "${title}".`, [
            {
                text: 'Open Google Tasks',
                onPress: () => Linking.openURL('https://tasks.google.com').catch(() => {})
            },
            { text: 'OK' }
        ]);
    };

    const handleStudentSubmission = () => {
        if (!textAnswer.trim() && !attachedFileName) {
            Alert.alert('Error', 'Please provide a typed answer or attach a file.');
            return;
        }

        GLOBAL_ASSIGNMENTS = GLOBAL_ASSIGNMENTS.map(item => {
            if (item.assignment_id === selectedAssignment.assignment_id) {
                return {
                    ...item,
                    status: 'Submitted',
                    submissionsCount: (item.submissionsCount || 0) + 1,
                    studentSubmissions: [
                        ...(item.studentSubmissions || []),
                        {
                            studentName: user.fullName || 'Kaladi Esther Marion',
                            textAnswer: textAnswer || 'Attached file submission',
                            fileName: attachedFileName || 'solution.pdf',
                            date: new Date().toISOString().split('T')[0]
                        }
                    ]
                };
            }
            return item;
        });

        forceUpdate({});
        Alert.alert('Success 🎉', 'Homework submitted successfully!');
        setSelectedAssignment(null);
        setTextAnswer('');
        setAttachedFileName(null);
    };

    const handleTeacherPublish = () => {
        if (!teacherTitle.trim() || !teacherInstructions.trim()) {
            Alert.alert('Error', 'Please enter a title and instructions.');
            return;
        }

        const newAsg = {
            assignment_id: Date.now(),
            level: selectedLevel,
            class_name: selectedClass,
            subject_name: teacherSubject,
            title: teacherTitle,
            instructions: teacherInstructions,
            due_date: '2026-06-30',
            status: 'Pending',
            attached_file: teacherAttachedFile || 'handout.pdf',
            submissionsCount: 0,
            studentSubmissions: []
        };

        GLOBAL_ASSIGNMENTS = [newAsg, ...GLOBAL_ASSIGNMENTS];
        forceUpdate({});
        Alert.alert('Success 🚀', 'Assignment published to student portal!');
        setTeacherTitle('');
        setTeacherInstructions('');
        setTeacherAttachedFile(null);
        setTeacherTab('submissions');
    };

    const handleSaveGradeAndFeedback = () => {
        if (!scoreText || !feedbackText) {
            Alert.alert('Error', 'Please enter both a score and feedback notes.');
            return;
        }

        const newGrade = {
            id: Date.now(),
            subject: selectedSubmissionToGrade?.subject_name || 'Mathematics',
            title: selectedSubmissionToGrade?.title || 'Assessment',
            score: scoreText,
            grade: scoreText.toUpperCase().includes('A') ? 'A' : 'B',
            feedback: feedbackText,
            date: new Date().toISOString().split('T')[0]
        };

        GLOBAL_GRADES = [newGrade, ...GLOBAL_GRADES];
        forceUpdate({});
        Alert.alert('Success 📊', 'Grade and feedback recorded!');
        setGradingModalVisible(false);
        setScoreText('');
        setFeedbackText('');
    };

    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.welcomeText}>Welcome, {user.fullName} 🎓</Text>
                    <Text style={styles.roleBadge}>{user.role} Portal • HAMS</Text>
                </View>
                <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.replace('Login')}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
            </View>

            {/* Filter Card */}
            <View style={styles.filterCard}>
                <Text style={styles.filterLabel}>Education Level:</Text>
                <View style={styles.levelRow}>
                    <TouchableOpacity 
                        style={[styles.levelBtn, selectedLevel === 'Primary' && styles.levelBtnActive]}
                        onPress={() => { setSelectedLevel('Primary'); setSelectedClass('Primary 4 (P.4 East)'); }}
                    >
                        <Text style={[styles.levelText, selectedLevel === 'Primary' && styles.levelTextActive]}>Primary School</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.levelBtn, selectedLevel === 'Secondary' && styles.levelBtnActive]}
                        onPress={() => { setSelectedLevel('Secondary'); setSelectedClass('Senior Three (S.3 Science)'); }}
                    >
                        <Text style={[styles.levelText, selectedLevel === 'Secondary' && styles.levelTextActive]}>Secondary School</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.selectorsRow}>
                    <TouchableOpacity style={styles.selector} onPress={() => setClassModalVisible(true)}>
                        <Text style={styles.selectorLabel}>Class:</Text>
                        <Text style={styles.selectorValue} numberOfLines={1}>{selectedClass} ▼</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.selector} onPress={() => setTermModalVisible(true)}>
                        <Text style={styles.selectorLabel}>Term:</Text>
                        <Text style={styles.selectorValue} numberOfLines={1}>{selectedTerm} ▼</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* TEACHER PORTAL */}
            {user.role === 'Teacher' ? (
                <View>
                    <View style={styles.tabRow}>
                        <TouchableOpacity style={[styles.tabItem, teacherTab === 'publish' && styles.tabActive]} onPress={() => setTeacherTab('publish')}>
                            <Text style={[styles.tabText, teacherTab === 'publish' && styles.tabTextActive]}>✍️ Issue Assignment</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.tabItem, teacherTab === 'submissions' && styles.tabActive]} onPress={() => setTeacherTab('submissions')}>
                            <Text style={[styles.tabText, teacherTab === 'submissions' && styles.tabTextActive]}>📥 Submissions & Grading</Text>
                        </TouchableOpacity>
                    </View>

                    {teacherTab === 'publish' ? (
                        <View style={styles.cardBox}>
                            <Text style={styles.secTitle}>Publish Homework to {selectedClass}</Text>
                            
                            <Text style={styles.label}>Subject:</Text>
                            <View style={styles.subjectRow}>
                                {(selectedLevel === 'Primary' ? primarySubjects : secondarySubjects).map((s, i) => (
                                    <TouchableOpacity key={i} style={[styles.chip, teacherSubject === s && styles.chipActive]} onPress={() => setTeacherSubject(s)}>
                                        <Text style={[styles.chipText, teacherSubject === s && styles.chipTextActive]}>{s}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Text style={styles.label}>Title</Text>
                            <TextInput style={styles.input} placeholder="Assignment title..." placeholderTextColor="#888" value={teacherTitle} onChangeText={setTeacherTitle} />

                            <Text style={styles.label}>Instructions</Text>
                            <TextInput style={styles.textArea} placeholder="Enter instructions..." placeholderTextColor="#888" multiline value={teacherInstructions} onChangeText={setTeacherInstructions} />

                            <TouchableOpacity style={styles.uploadBtn} onPress={handleTeacherFileUpload}>
                                <Text style={styles.uploadText}>📂 Attach Handout File</Text>
                            </TouchableOpacity>
                            {teacherAttachedFile && <Text style={styles.attachedText}>Attached: {teacherAttachedFile} ✅</Text>}

                            <TouchableOpacity style={styles.primaryBtn} onPress={handleTeacherPublish}>
                                <Text style={styles.primaryBtnText}>Publish Assignment Now</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.section}>
                            <Text style={styles.secTitle}>Student Submissions ({selectedClass})</Text>
                            {filteredAssignments.map((item) => (
                                <View key={item.assignment_id} style={styles.itemCard}>
                                    <Text style={styles.tag}>{item.subject_name}</Text>
                                    <Text style={styles.itemTitle}>{item.title}</Text>
                                    <Text style={styles.itemSub}>{item.instructions}</Text>

                                    {item.studentSubmissions?.map((sub, idx) => (
                                        <View key={idx} style={styles.subBox}>
                                            <Text style={styles.subText}>• {sub.studentName}: "{sub.textAnswer}"</Text>
                                        </View>
                                    ))}

                                    <View style={styles.rowBtn}>
                                        <TouchableOpacity style={styles.outlineBtn} onPress={() => handleDownloadAssignment(item.title, item.attached_file)}>
                                            <Text style={styles.outlineText}>Download</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={styles.solidBtn} onPress={() => { setSelectedSubmissionToGrade(item); setGradingModalVisible(true); }}>
                                            <Text style={styles.solidText}>Grade Work</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            ) : (
                /* STUDENT PORTAL */
                <View>
                    <View style={styles.tabRow}>
                        <TouchableOpacity style={[styles.tabItem, studentTab === 'assignments' && styles.tabActive]} onPress={() => setStudentTab('assignments')}>
                            <Text style={[styles.tabText, studentTab === 'assignments' && styles.tabTextActive]}>📚 Homework Feed</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.tabItem, studentTab === 'grades' && styles.tabActive]} onPress={() => setStudentTab('grades')}>
                            <Text style={[styles.tabText, studentTab === 'grades' && styles.tabTextActive]}>📊 Grades & Feedback</Text>
                        </TouchableOpacity>
                    </View>

                    {studentTab === 'assignments' && (
                        <View>
                            {selectedAssignment ? (
                                <View style={styles.cardBox}>
                                    <TouchableOpacity onPress={() => setSelectedAssignment(null)}>
                                        <Text style={styles.backLink}>← Back to List</Text>
                                    </TouchableOpacity>
                                    <Text style={styles.itemTitle}>{selectedAssignment.title}</Text>
                                    <Text style={styles.itemSub}>{selectedAssignment.instructions}</Text>

                                    <View style={styles.rowBtn}>
                                        <TouchableOpacity style={styles.outlineBtn} onPress={() => handleDownloadAssignment(selectedAssignment.title, selectedAssignment.attached_file)}>
                                            <Text style={styles.outlineText}>Download Handout</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={[styles.outlineBtn, {backgroundColor: '#ebf8ff'}]} onPress={() => handleSetReminder(selectedAssignment.title)}>
                                            <Text style={[styles.outlineText, {color: '#3182ce'}]}>Set Reminder</Text>
                                        </TouchableOpacity>
                                    </View>

                                    <Text style={styles.label}>Your Answer:</Text>
                                    <TextInput style={styles.textArea} placeholder="Type your answer here..." placeholderTextColor="#888" multiline value={textAnswer} onChangeText={setTextAnswer} />

                                    <TouchableOpacity style={styles.uploadBtn} onPress={handleStudentFileUpload}>
                                        <Text style={styles.uploadText}>📂 Attach Solution File</Text>
                                    </TouchableOpacity>
                                    {attachedFileName && <Text style={styles.attachedText}>Attached: {attachedFileName} ✅</Text>}

                                    <TouchableOpacity style={styles.primaryBtn} onPress={handleStudentSubmission}>
                                        <Text style={styles.primaryBtnText}>Submit Homework</Text>
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <View style={styles.section}>
                                    <Text style={styles.secTitle}>Pending Assignments</Text>
                                    {filteredAssignments.map((item) => (
                                        <View key={item.assignment_id} style={styles.itemCard}>
                                            <Text style={styles.tag}>{item.subject_name}</Text>
                                            <Text style={styles.itemTitle}>{item.title}</Text>
                                            <Text style={styles.itemSub}>Due: {item.due_date}</Text>
                                            <TouchableOpacity style={styles.solidBtn} onPress={() => setSelectedAssignment(item)}>
                                                <Text style={styles.solidText}>View & Submit</Text>
                                            </TouchableOpacity>
                                        </View>
                                    ))}
                                </View>
                            )}
                        </View>
                    )}

                    {studentTab === 'grades' && (
                        <View style={styles.section}>
                            <Text style={styles.secTitle}>📊 Grades & Feedback</Text>
                            {GLOBAL_GRADES.map((g) => (
                                <View key={g.id} style={styles.itemCard}>
                                    <View style={styles.rowBetween}>
                                        <Text style={styles.tag}>{g.subject}</Text>
                                        <Text style={styles.scoreBadge}>{g.score} ({g.grade})</Text>
                                    </View>
                                    <Text style={styles.itemTitle}>{g.title}</Text>
                                    <Text style={styles.feedbackText}>💬 "{g.feedback}"</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            )}

            {/* Grading Modal */}
            <Modal visible={gradingModalVisible} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.secTitle}>Grade Student Work</Text>
                        <TextInput style={styles.input} placeholder="Score (e.g., 90% or A)" placeholderTextColor="#888" value={scoreText} onChangeText={setScoreText} />
                        <TextInput style={styles.textArea} placeholder="Feedback notes..." placeholderTextColor="#888" multiline value={feedbackText} onChangeText={setFeedbackText} />
                        <TouchableOpacity style={styles.primaryBtn} onPress={handleSaveGradeAndFeedback}>
                            <Text style={styles.primaryBtnText}>Save & Send Grade</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.closeBtn} onPress={() => setGradingModalVisible(false)}>
                            <Text style={styles.closeText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Class Modal */}
            <Modal visible={classModalVisible} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.secTitle}>Select Class</Text>
                        <ScrollView style={{maxHeight: 200}}>
                            {(selectedLevel === 'Primary' ? primaryClasses : secondaryClasses).map((cls, idx) => (
                                <TouchableOpacity key={idx} style={styles.modalOpt} onPress={() => { setSelectedClass(cls); setClassModalVisible(false); }}>
                                    <Text style={styles.modalOptText}>{cls}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                        <TouchableOpacity style={styles.closeBtn} onPress={() => setClassModalVisible(false)}><Text style={styles.closeText}>Close</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Term Modal */}
            <Modal visible={termModalVisible} transparent animationType="slide">
                <View style={styles.modalBg}>
                    <View style={styles.modalCard}>
                        <Text style={styles.secTitle}>Select Term</Text>
                        {availableTerms.map((t, idx) => (
                            <TouchableOpacity key={idx} style={styles.modalOpt} onPress={() => { setSelectedTerm(t); setTermModalVisible(false); }}>
                                <Text style={styles.modalOptText}>{t}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity style={styles.closeBtn} onPress={() => setTermModalVisible(false)}><Text style={styles.closeText}>Close</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f6fa', padding: 15 },
    header: { marginTop: 30, backgroundColor: '#fff', padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    welcomeText: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
    roleBadge: { fontSize: 12, color: '#3498db', fontWeight: '600' },
    logoutBtn: { backgroundColor: '#ffe3e3', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
    logoutText: { color: '#e74c3c', fontWeight: 'bold', fontSize: 12 },
    filterCard: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 12 },
    filterLabel: { fontSize: 12, fontWeight: 'bold', color: '#7f8c8d', marginBottom: 6 },
    levelRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
    levelBtn: { flex: 1, paddingVertical: 8, borderRadius: 6, borderWidth: 1, borderColor: '#dcdde1', alignItems: 'center' },
    levelBtnActive: { backgroundColor: '#3498db', borderColor: '#3498db' },
    levelText: { fontSize: 13, fontWeight: '600', color: '#555' },
    levelTextActive: { color: '#fff' },
    selectorsRow: { flexDirection: 'row', gap: 8 },
    selector: { flex: 1, backgroundColor: '#f8f9fa', padding: 8, borderRadius: 6, borderWidth: 1, borderColor: '#dcdde1' },
    selectorLabel: { fontSize: 10, color: '#7f8c8d', fontWeight: 'bold' },
    selectorValue: { fontSize: 12, fontWeight: 'bold', color: '#2c3e50' },
    tabRow: { flexDirection: 'row', backgroundColor: '#e4e7eb', borderRadius: 8, padding: 4, marginBottom: 15 },
    tabItem: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
    tabActive: { backgroundColor: '#fff' },
    tabText: { fontSize: 11, fontWeight: '600', color: '#7f8c8d' },
    tabTextActive: { color: '#2c3e50', fontWeight: 'bold' },
    cardBox: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 20 },
    secTitle: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50', marginBottom: 10 },
    label: { fontSize: 12, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4, marginTop: 8 },
    input: { backgroundColor: '#fafafa', borderWidth: 1, borderColor: '#dcdde1', borderRadius: 6, padding: 10, fontSize: 13, marginBottom: 8 },
    textArea: { backgroundColor: '#fafafa', borderWidth: 1, borderColor: '#dcdde1', borderRadius: 6, padding: 10, fontSize: 13, minHeight: 80, textAlignVertical: 'top', marginBottom: 8 },
    subjectRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
    chip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, borderWidth: 1, borderColor: '#cbd5e0' },
    chipActive: { backgroundColor: '#3498db', borderColor: '#3498db' },
    chipText: { fontSize: 11, color: '#4a5568' },
    chipTextActive: { color: '#fff' },
    uploadBtn: { backgroundColor: '#edf2f7', padding: 10, borderRadius: 6, alignItems: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: '#cbd5e0', marginBottom: 8 },
    uploadText: { fontSize: 12, fontWeight: 'bold', color: '#2c3e50' },
    attachedText: { fontSize: 11, color: '#27ae60', marginBottom: 8 },
    primaryBtn: { backgroundColor: '#27ae60', padding: 12, borderRadius: 6, alignItems: 'center', marginTop: 10 },
    primaryBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
    section: { marginBottom: 20 },
    itemCard: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#3498db' },
    tag: { fontSize: 11, fontWeight: 'bold', color: '#e67e22', backgroundColor: '#fef5ec', alignSelf: 'flex-start', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginBottom: 4 },
    itemTitle: { fontSize: 15, fontWeight: 'bold', color: '#2c3e50', marginBottom: 4 },
    itemSub: { fontSize: 12, color: '#7f8c8d', marginBottom: 8 },
    subBox: { backgroundColor: '#f8f9fa', padding: 6, borderRadius: 4, marginVertical: 4 },
    subText: { fontSize: 11, color: '#333' },
    rowBtn: { flexDirection: 'row', gap: 8, marginTop: 8 },
    outlineBtn: { flex: 1, borderWidth: 1, borderColor: '#3498db', padding: 8, borderRadius: 6, alignItems: 'center' },
    outlineText: { color: '#3498db', fontSize: 12, fontWeight: 'bold' },
    solidBtn: { flex: 1, backgroundColor: '#3498db', padding: 8, borderRadius: 6, alignItems: 'center' },
    solidText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
    backLink: { fontSize: 13, color: '#3498db', fontWeight: 'bold', marginBottom: 10 },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    scoreBadge: { backgroundColor: '#e8f8f0', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, color: '#27ae60', fontWeight: 'bold', fontSize: 11 },
    feedbackText: { fontSize: 12, color: '#555', fontStyle: 'italic', backgroundColor: '#fdfbf7', padding: 6, borderRadius: 4, marginTop: 6 },
    modalBg: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20 },
    modalCard: { backgroundColor: '#fff', borderRadius: 10, padding: 20 },
    modalOpt: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
    modalOptText: { fontSize: 14, color: '#333', textAlign: 'center' },
    closeBtn: { marginTop: 12, backgroundColor: '#e74c3c', padding: 10, borderRadius: 6, alignItems: 'center' },
    closeText: { color: '#fff', fontWeight: 'bold', fontSize: 13 }
});