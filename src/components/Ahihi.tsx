import { StyleSheet, Text, View, Alert, TouchableOpacity } from 'react-native'
import React from 'react'

/**
 * Props for the Ahihi Component
 */
type Props = {
    name: string,
    age: number,
}

const Ahihi = ({ name, age }: Props) => {
    
    // Modern Alert handler
    const onPressHello = () => {
        Alert.alert(
            'Thông báo', 
            `Chào ${name}! Bạn hiện tại ${age} tuổi.`, 
            [
                { text: 'Đóng', style: 'cancel' },
                { text: 'Tuyệt vời', onPress: () => console.log('OK Pressed') },
            ]
        );
    }

    return (
        <View style={styles.container}>
            {/* Header Section */}
            <View style={styles.headerBox}>
                <Text style={styles.greetingText}>Hello Ahihi!</Text>
                <Text style={styles.subText}>Chào mừng bạn đến với React Native</Text>
            </View>

            {/* Main Content / Card */}
            <View style={styles.card}>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Họ tên:</Text>
                    <Text style={styles.value}>{name}</Text>
                </View>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Tuổi:</Text>
                    <Text style={styles.value}>{age}</Text>
                </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity 
                activeOpacity={0.7} 
                style={styles.button} 
                onPress={onPressHello}
            >
                <Text style={styles.textButton}>Nhấn vào đây</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Ahihi

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    headerBox: {
        marginBottom: 40,
        alignItems: 'center',
    },
    greetingText: {
        color: '#ec6010',
        fontSize: 42,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    subText: {
        fontSize: 16,
        color: '#6c757d',
        marginTop: 5,
    },
    card: {
        backgroundColor: '#FFFFFF',
        width: '100%',
        padding: 25,
        borderRadius: 20,
        marginBottom: 30,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        // Elevation for Android
        elevation: 5,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f3f5',
    },
    label: {
        fontSize: 18,
        color: '#495057',
        fontWeight: '600',
    },
    value: {
        fontSize: 18,
        color: '#ec6010',
        fontWeight: 'bold',
    },
    button: {
        width: '100%',
        height: 65,
        backgroundColor: '#219b69',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,
        // Button shadow
        shadowColor: '#219b69',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    textButton: {
        fontSize: 22,
        color: '#FFFFFF',
        fontWeight: 'bold',
    }
})
