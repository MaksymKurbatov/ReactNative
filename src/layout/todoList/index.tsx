import {Todo} from "@/types/todo";
import {FlatList, View} from "react-native";
import TodoItem from "@/layout/todoItem/todoItem";

type ToDoListProps = {
    todo: Todo[]
    onToggleTodo: (id: number) => void;
}

const TodoList: React.FC<ToDoListProps> = ({todo, onToggleTodo}) => {
    return (<View>
            <FlatList
                data={todo}
                keyExtractor={(todo) => todo.id.toString()}
                renderItem={({item}) =>
                    <TodoItem
                        title={item.title}
                        isCompleted={item.isCompleted}
                        onToggle={() => onToggleTodo(item.id)}
                    />}>

            </FlatList>
        </View>
    )
}

export default TodoList;