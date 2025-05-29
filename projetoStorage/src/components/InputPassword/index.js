import Icon from 'react-native-vector-icons/Feather';
import styles from './styles'
import { TextInput, Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function TextIcon ({ icon, text, placeholder }){

    const [eye, setEye] = useState("eye-off");
    const [password, setPassword] = useState(true)

    function changeState(){

        if (eye == "eye-off"){

            setEye ("eye")
            setPassword (false)
        } else{
            setEye ("eye-off")
            setPassword (true)
        }

    };
    return(
   <View style={styles.container}>
    <Text style={styles.text}>{text}</Text>
    <View style={styles.textcontainer}>
        <TextInput style={styles.textinput} placeholder={placeholder} secureTextEntry={password} placeholderTextColor={"#cccc"}></TextInput>
        <TouchableOpacity onPress={changeState}>
        <Icon style={styles.icon}
         name={eye}
        size={20} color='#cccc'/>
        </TouchableOpacity>
    </View>
   </View>
    );
}