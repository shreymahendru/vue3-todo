import type { TodoService } from "./todo-service";
import { given } from "@nivinjoseph/n-defensive";
import { MockTodoProxy } from "../../proxies/todo/mock-todo-proxy";
import type { Todo } from "../../proxies/todo/todo";


export class MockTodoService implements TodoService
{
    private readonly _allTodos: Array<MockTodoProxy>;
    private _counter: number;


    private get _todos(): ReadonlyArray<MockTodoProxy>
    {
        return this._allTodos.where(t => !t.isDeleted)
    }


    public constructor()
    {
        const todos = new Array<MockTodoProxy>();
        const count = 10;

        for (let i = 0; i < count; i++)
            todos.push(new MockTodoProxy("id" + i, "title" + i, "description" + i));

        this._allTodos = todos;
        this._counter = count;
    }


    public getTodos(): Promise<ReadonlyArray<Todo>>
    {
        return Promise.resolve(this._todos);
    }

    public getTodo(id: string): Promise<Todo>
    {
        given(id, "id").ensureHasValue().ensureIsString();

        return Promise.resolve(this._todos.find(t => t.id === id) as Todo);
    }

    public createTodo(title: string, description: string): Promise<Todo>
    {
        given(title, "title").ensureHasValue().ensureIsString();
        given(description, "description").ensureIsString();

        const todo = new MockTodoProxy("id" + this._counter++, title.trim(), description);
        this._allTodos.push(todo);
        return Promise.resolve(todo);
    }
}
