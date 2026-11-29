import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';

export default function LoginScreen({ navigation }) {
    const [role, setRole] = useState('Student'); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please enter both email/username and password.');
            return;
        }

        const userObj = {
            id: 1,
            fullName: role === 'Teacher' ? 'Mr. Thomas Teacher' : 'Kaladi Esther Marion',
            email: email,
            role: role
        };

        navigation.replace('Dashboard', { user: userObj });
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>HAMS Mobile & Web 🎓</Text>
                <Text style={styles.subtitle}>Homework & Academic Management System</Text>

                <View style={styles.roleContainer}>
                    <TouchableOpacity 
                        style={[styles.roleBtn, role === 'Student' && styles.roleBtnActive]}
                        onPress={() => setRole('Student')}
                    >
                        <Text style={[styles.roleText, role === 'Student' && styles.roleTextActive]}>Student 📚</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.roleBtn, role === 'Teacher' && styles.roleBtnActive]}
                        onPress={() => setRole('Teacher')}
                    >
                        <Text style={[styles.roleText, role === 'Teacher' && styles.roleTextActive]}>Teacher 👨‍🏫</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.label}>Email / Username</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="Enter your email or username..." 
                    placeholderTextColor="#888"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <Text style={styles.label}>Password</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="Enter your password..." 
                    placeholderTextColor="#888"
                    secureTextEntry={true}
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity 
                    style={styles.forgotBtn} 
                    onPress={() => navigation.navigate('ForgotPassword')}
                >
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
                    <Text style={styles.loginBtnText}>Log In as {role}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#f5f6fa', justifyContent: 'center', padding: 20 },
    card: { backgroundColor: '#fff', padding: 24, borderRadius: 12, elevation: 4 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50', textAlign: 'center' },
    subtitle: { fontSize: 13, color: '#7f8c8d', textAlign: 'center', marginBottom: 20 },
    roleContainer: { flexDirection: 'row', gap: 10, marginBottom: 20 },
    roleBtn: { flex: 1, paddingVertical: 10, borderRadius: 8, borderWidth: 1, borderColor: '#dcdde1', alignItems: 'center', backgroundColor: '#fafafa' },
    roleBtnActive: { backgroundColor: '#3498db', borderColor: '#3498db' },
    roleText: { fontSize: 14, fontWeight: 'bold', color: '#555' },
    roleTextActive: { color: '#fff' },
    label: { fontSize: 13, fontWeight: 'bold', color: '#2c3e50', marginBottom: 6 },
    input: { backgroundColor: '#fafafa', borderWidth: 1, borderColor: '#dcdde1', borderRadius: 8, padding: 12, fontSize: 14, marginBottom: 15 },
    forgotBtn: { alignSelf: 'flex-end', marginBottom: 20 },
    forgotText: { color: '#3498db', fontSize: 13, fontWeight: 'bold' },
    loginBtn: { backgroundColor: '#27ae60', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
    loginBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' }
});