import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Button,
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable,
} from 'react-native';
// import { StatusBar } from 'expo-status-bar';
import GoalItem from './components/GoalItem';
import GoalInput from './components/GoalInput';

export default function App() {
  // Model State
  const[modelVisiblity, setModelVisiblity]=useState(false)

  // Modal Visible function
  function startAddGaolHandler(){
    setModelVisiblity(true);
  }

  // Close the Model

  function closeModel(){
    setModelVisiblity(false);
  }
  // List of goal
  const [listGoal, setOfListGoal] = useState([]);
  // Get the input value from the TextInput component
 
  //  this function is fired when the user presses the "Add Goal" button
  function addGoalHandler(enteredGoalText) {
    setOfListGoal((currentCourcesGoal) => [...listGoal, {text: enteredGoalText, id : Math.random().toString()}]);
    closeModel()
  }

  // Delete Task

  function deleteGoalHandler(id){
    setOfListGoal(currentCourcesGoal=>{
      return currentCourcesGoal.filter((goal)=>goal.id !== id)
    })
  }
  return (
    
    <View style={styles.appContainer}>
      
     
     <Button title='Add New Goal' color='#5e0acc' onPress={startAddGaolHandler}/>

      {/* Input Area */}
      {modelVisiblity && <GoalInput visible={modelVisiblity} onAddGoal={addGoalHandler} onCancel={closeModel}/>}

      {/* List Area */}
      <FlatList
        alwaysBounceVertical={false }
        data={listGoal}
        renderItem={(itemData) => {
          return <GoalItem  
          text={itemData.item.text} 
          onDeletedItem={deleteGoalHandler}
          id={itemData.item.id}/>
        }}
        keyExtractor={(item,index)=>{
          return item.id;
        }}
        style={styles.listContainer} />
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    padding: 40,
    paddingTop: 60,
    backgroundColor: '#c5aee3',

  },

  

  listContainer: {
    marginTop: 25,
  },

  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  goalItem: {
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
  }
});