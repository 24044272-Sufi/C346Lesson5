import { StatusBar } from 'expo-status-bar';
import {Alert, Button, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import React, {useState} from "react";

export default function App() {
    const [userType, setUserType] = useState("admin");
    const [userName, setUserName] = useState("");
    const [pw, setPw] = useState('');

    return (
        <View>
            <Text>User Type:</Text>
            <Picker  onValueChange={(value) => setUserType(value)}>
                <Picker.Item label='Admin' value='admin'/>
                <Picker.Item label='Guest' value='guest'/>
            </Picker>
            <Text>User Name:</Text>
            <TextInput style={{borderWidth: 1}} onChangeText={(text) => setUserName(text)} />
            <Text>Password:</Text>
            <TextInput style={{borderWidth: 1}} onChangeText={(text) => setPw(text)}   />
            <TouchableOpacity style={styles.mockButton} onPress={() => { ToastAndroid.show(`Welcome! ${userType} ${userName}`, ToastAndroid.SHORT); }}>
                <Text style={{fontWeight: 'bold'}}>LOG IN</Text>
            </TouchableOpacity>
            {/*<Button title={"Log In"} onPress={() => {*/}
            {/*    Alert.alert("Welcome!")*/}
            {/*}} />*/}
            <Text>{pw}</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mockButton: {
        padding: 5,
    }
});
