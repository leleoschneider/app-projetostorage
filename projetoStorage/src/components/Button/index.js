import { TouchableOpacity, Text } from "react-native";
import styles from './styles'

export default function Button ({ text, onPress }){
    return(
    <View>
       <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text} >
            {text}
        </Text>
       </TouchableOpacity>
       </View> 
    );
}