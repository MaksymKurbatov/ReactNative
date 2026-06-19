import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {ThemedText} from '@/components/themed-text';
import {ThemedView} from '@/components/themed-view';
import Header from "@/layout/headers";
import {useState} from "react";
import {Todo} from "@/types/todo";
import TodoList from "@/layout/todoList";

const defaultToDo: Todo [] = [
    {
        id: 1,
        title: "By milk",
        isCompleted: true,
    },
    {
        id: 2,
        title: "But bread",
        isCompleted: false,
    }
]

export default function HomeScreen() {
    const [todo, setTodo] = useState<Todo[]>(defaultToDo)
    const handleToggleTodo = (id: number) => {
        setTodo(prev =>
            prev.map(todo =>
                todo.id === id
                    ? {...todo, isCompleted: !todo.isCompleted}
                    : todo
            )
        );
    };
    const compleatedToDo = todo.filter((todo) => todo.isCompleted)
    return (
        <View style={{flex: 1}}>
            <View>
                <Header totalTodos={todo.length} completedTodos={compleatedToDo.length}/>
            </View>
            <TodoList todo={todo} onToggleTodo={handleToggleTodo}></TodoList>
        </View>
    );
}

