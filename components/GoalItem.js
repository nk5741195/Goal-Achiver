import react from "react";
import { View, Text, Pressable } from "react-native";
import { StyleSheet } from "react-native";
function GoalItem(props) {
    return (
            <View style={styles.goalItem}>
                <Text style={styles.goalText}>{props.text}</Text>
                <Pressable 
                style={styles.pressButton} 
                onPress={props.onDeletedItem.bind(this, props.id)}
                android_ripple={{color:'#33ef2f'}}>
                    <View>
                        <Text>🗑</Text>
                    </View>
                </Pressable>
            </View>
       
    );
}

export default GoalItem;

const styles = StyleSheet.create({
    goalItem: {
        flexDirection:'row',
        justifyContent:'space-between',
        margin: 8,
        padding: 8,
        borderRadius: 10,
        backgroundColor: '#5e0acc',
        color: 'white',
        borderColor: '#bf98f1',
        borderWidth: 4,
    },
    goalText: {
        color: 'white'
    },
    pressButton:{
        padding:2,
        backgroundColor:'#d4d4d4',
        borderRadius:10,
        width:'10%',
        height:30,
        alignItems:'center',
        justifyContent:'center'
    }
})