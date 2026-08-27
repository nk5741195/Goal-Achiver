import react from "react";
import { StyleSheet, View, TextInput, Button, Modal, Image } from "react-native";
import { useState } from "react";

function GoalInput(props) {
    const [enteredGoalText, setEnteredGoalText] = useState('');

    // State Handler
    function getInputValue(enterdText) {
        setEnteredGoalText(enterdText);
    }

    function addGoalHandler() {
        props.onAddGoal(enteredGoalText)
        setEnteredGoalText(' ');
    }
    return (
        <Modal visible={props.visible} animationType="slide">
            <View style={styles.inputContainer}>
                <Image source={require('../assets/Image/Goal.png')} style={styles.image}/>
                <TextInput
                    style={styles.textInput}
                    placeholder="Enter Your Goal"
                    placeholderTextColor="#999"
                    onChangeText={getInputValue}
                    value={enteredGoalText}
                />

                <View style={styles.btnContainer}>
                    <View style={styles.btn}>
                        <Button
                            title="Add Goal"
                            onPress={addGoalHandler}
                            color='#8645da' />
                    </View>
                    <View style={styles.btn}>
                        <Button 
                        title="Cancel"  
                        onPress={props.onCancel}
                        color='#e1392d'/>
                    </View>
                </View>
            </View>
        </Modal>
    );
}


export default GoalInput;

// Creating Goal Input styling

const styles = StyleSheet.create({

    inputContainer: {
        flex: 1,
        // flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
        backgroundColor:'#c5aee3'
    },
    image:{
        width:200,
        height:200,
        margin:10,
    },
    textInput: {
        // flex: 1,
        width: '80%',
        borderWidth: 1,
        borderColor: '#8645da',
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 6,
        marginRight: 10,
        fontSize: 15,
    },
    btnContainer: {
        flexDirection: 'row',
        marginTop:18,
    },
    btn:{
        width:100,
        marginHorizontal:10,
    }
})