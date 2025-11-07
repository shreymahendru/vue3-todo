import { PageViewModel } from "@/legacy/page-view-model";
import type { Todo } from "@/sdk/proxies/todo/todo";
import type { TodoService } from "@/sdk/services/todo-service/todo-service";
import { given } from "@nivinjoseph/n-defensive";
import { inject } from "@nivinjoseph/n-ject";
import { Delay } from "@nivinjoseph/n-util";



@inject("TodoService") //  dependency for this VM, this gets injected in the constructor, these dependencies are installed in client.ts
export class ListTodosViewModel extends PageViewModel
{
    private readonly _todoService: TodoService;
    private _todos: ReadonlyArray<Todo>;
    private _changedLater = false;


    public get todos(): ReadonlyArray<Todo> { return this._todos?.where(t => !t.isDeleted) ?? []; } // getters used to reveal VM properties to the template
    public get isChanged(): boolean { return this._changedLater; }

    public constructor(todoService: TodoService) // dependency getting injected
    {
        super();
        given(todoService, "todoService").ensureHasValue().ensureIsObject(); // defensive checks.

        this._todoService = todoService;
        this._todos = [];
    }


    /**
     * Life cycle methods for pages, in order of when they are called.
     */

    protected override onCreate()
    {
        super.onCreate();
        console.log("on Create, when the Vm is created, but the template has not been mounted in the DOM.");
    }

    protected override onMount(element: HTMLElement)
    {
        super.onMount(element);
        console.log("onMount, when the page template is mounted on the DOM, you get the HTML element as a parameter here to manipulate it, like using Jquery for example.");
    }

    protected override onEnter(): void
    {
        super.onEnter();
        console.log("onEnter, when the page has appeared, usually used to fetch data to show on the page. The parameters for this function would be any query/path params of the url defined in the route");
        this._todoService.getTodos()
            .then(t => this._todos = t)
            .catch(e => console.log(e));

        Delay.seconds(2).then(() => this._changedLater = true);
    }

    protected override onLeave()
    {
        super.onLeave();
        console.log("onLeave, when the user is about to leave the page.");
    }

    protected override onDestroy()
    {
        super.onDestroy();
        console.log("onDestroy, when the page is removed from the DOM.");
    }
}
