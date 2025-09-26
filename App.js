import { StatusBar } from "expo-status-bar";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { ScrollView, TextInput, Button, TouchableOpacity } from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now().toString(), text: newTask }]);
      setNewTask("");
    }
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text} className="text">
        To-do List
      </Text>
      <TextInput
        placeholder="Add a new task"
        value={newTask}
        onChangeText={setNewTask}
        style={styles.TextInput}
      />
      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={{ color: "white", fontWeight: "bold" }}>Add Task</Text>
      </TouchableOpacity>


      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text
              style={[styles.taskText, item.done && styles.taskTextDone]}
              onPress={() => toggleTask(item.id)}
            >
              {item.text}
            </Text>

            <TouchableOpacity className="list_item" onPress={() => toggleTask(item.id)}>
              <Text className="checkbox" style={styles.checkbox}> {item.done ? "✓" : "✗"} </Text>
            </TouchableOpacity>

            <TouchableOpacity className="list_item" onPress={() => deleteTask(item.id)}>
              <Text className="deleteButton" style={styles.deleteButton}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  TextInput: {
    alignItems: "center",
    flexDirection: "row",
    height: 40,
    borderRadius: 5,
    borderColor: "gray",
    borderWidth: 2,
    marginBottom: 10,
    width: 300,
  },

  button: {
    backgroundColor: "blue",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    height: 40,
    borderRadius: 5,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    width: 300,
  },

  checkbox: {
    position: "fixed",
    fontSize: 20,
    marginLeft: 50,
    justifyContent:"flex-end",
  },
  deleteButton: {
    position: "fixed",
    fontSize: 20,
    marginLeft: 30,
    justifyContent:"flex-end",
  },
 
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    width: "100%",
  },
  taskText: {
    fontSize: 18,
  },

  taskTextDone: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    color: "blue",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 50,
  },
});
