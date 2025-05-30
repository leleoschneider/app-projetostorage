import React, { useState } from 'react';
import { TextInput, Text, View, TouchableOpacity, Linking } from 'react-native'; 
import { Feather as Icon } from '@expo/vector-icons';
import styles from './styles';

export default function InputPassword ({ text, placeholder, value, onChangeText }){
    const [eyeIconName, setEyeIconName] = useState("eye-off");
    const [isPasswordSecure, setIsPasswordSecure] = useState(true);

    function togglePasswordVisibility(){
        setIsPasswordSecure(!isPasswordSecure);
        setEyeIconName(isPasswordSecure ? "eye" : "eye-off");
    };

    return(
        <View style={styles.componentContainer}>
            {text && <Text style={styles.labelText}>{text}</Text>}

            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.textInput}
                    placeholder={placeholder}
                    secureTextEntry={isPasswordSecure}
                    placeholderTextColor={"#999999"}
                    value={value}
                    onChangeText={onChangeText}
                    autoCapitalize="none"
                />
                <TouchableOpacity onPress={togglePasswordVisibility} style={styles.eyeIconTouchable}>
                    <Icon
                        name={eyeIconName}
                        size={22}
                        color='#999999'
                        style={styles.eyeIcon}
                    />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.forgotPasswordTouchable}>
                <Text style={styles.forgotPasswordLinkText}>Esqueceu sua senha?</Text>
            </TouchableOpacity>
        </View>
    );
}