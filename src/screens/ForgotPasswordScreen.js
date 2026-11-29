import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';

export default function ForgotPasswordScreen({ navigation }) {
    const [emailOrUser, setEmailOrUser] = useState('');

    const handlePasswordReset = () => {
        if (!emailOrUser.trim()) {
            Alert.alert('Error', 'Please enter your registered username or email address.');
            return;
        }

        Alert.alert(
            'Password Reset Sent ✉️',
            `Password recovery instructions have been sent to "${emailOrUser}". Please check your inbox.`,
            [
                { 
                    text: 'Back to Login', 
                    onPress: () => navigation.navigate('Login') 
                }
            ]
        );
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Reset Password 🔐</Text>
                <Text style={styles.subtitle}>
                    Enter your username or email address associated with your HAMS account to receive reset instructions.
                </Text>

                <Text style={styles.label}>Username or Email</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="e.g. kaladi.esther@gulu.ac.ug" 
                    placeholderTextColor="#888"
                    value={emailOrUser}
                    onChangeText={setEmailOrUser}
                    autoCapitalize="none"
                />

                <TouchableOpacity style={styles.submitButton} onPress={handlePasswordReset}>
                    <Text style={styles.submitButtonText}>Send Reset Link</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.backButtonText}>← Back to Login</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#f5f6fa', justifyContent: 'center', padding: 20 },
    card: { backgroundColor: '#fff', padding: 24, borderRadius: 12, elevation: 4 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#2c3e50', marginBottom: 8, textAlign: 'center' },
    subtitle: { fontSize: 13, color: '#7f8c8d', textAlign: 'center', marginBottom: 20, lineHeight: 18 },
    label: { fontSize: 13, fontWeight: 'bold', color: '#2c3e50', marginBottom: 6 },
    input: { backgroundColor: '#fafafa', borderWidth: 1, borderColor: '#dcdde1', borderRadius: 8, padding: 12, fontSize: 14, marginBottom: 20 },
    submitButton: { backgroundColor: '#3498db', paddingVertical: 14, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
    submitButtonText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
    backButton: { paddingVertical: 10, alignItems: 'center' },
    backButtonText: { color: '#7f8c8d', fontSize: 13, fontWeight: '600' }
});