import React, {useState} from 'react';
import {View, Text, TextInput, Button, ScrollView} from 'react-native';
import { TestDataButton } from './components/TestDataButton';
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {

  const [todoText, setTodoText] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const addTodo = (): void => {
    if (todoText.trim() !== '') {
      const newTodo: Todo = {
        id: Date.now(),
        text: todoText,
        completed: false
      };
      setTodos([...todos, newTodo]);
      setTodoText('');
    }
  };

  const toggleTodo = (id: number): void => {
    setTodos(todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    }));
  };

  const completedTodos = todos.filter(todo => todo.completed).length;

  return (
    <View>
      <Text>My To-do List</Text>
      <TextInput value={todoText} onChangeText={setTodoText} placeholder="Enter a new to-do" />
      <Button title="Add To-do" onPress={()=>addTodo() } />
        <TestDataButton onAddTestData={setTodos} />
      <Text>Tasks:</Text>
      <ScrollView style={{maxHeight: 400}}>
      {todos.length == 0 ? (<Text>No to-dos yet</Text>) :
      (
        todos.map((todo:Todo, index) => (
          <View key={index}>
          <Text key={index}>{todo.text} </Text>
          <Button title="Toggle"  onPress={() =>toggleTodo(todo.id) }/>
          {todo.completed ? <Text>x</Text>:<Text>o</Text>}
          </View>
        ))
      )}
      </ScrollView>
      <View>
        <Text>Total: {todos.length}</Text>
        <Text>Completed: {completedTodos}</Text>
      </View>
    </View>
  );
}