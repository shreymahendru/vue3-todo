import { ComponentViewModel } from "@/legacy/component-view-model";
import type { NavigationService } from "@/legacy/navigation-service";
import { Routes } from "@/router/routes";
import type { Todo } from "@/sdk/proxies/todo/todo";
import { given } from "@nivinjoseph/n-defensive";
import { inject } from "@nivinjoseph/n-ject";


@inject("NavigationService") // dependency\
// @bind("value")
export class TodoViewModel extends ComponentViewModel
{
    private readonly _navigationService: NavigationService;


    public get todo(): Todo { return this.getBound<Todo>("value"); } // getting the bound value in the VM.


    public constructor(navigationService: NavigationService)
    {
        super();

        given(navigationService, "navigationService").ensureHasValue().ensureIsObject();
        this._navigationService = navigationService;
    }


    public async completeTodo(): Promise<void> // public function can be accessed from the template and can be bound to buttons
    {
        try
        {
            await this.todo.complete();
        } catch (e)
        {
            console.log(e);
        }
    }

    public editTodo(): void
    {
        this._navigationService.navigate(Routes.manageTodo.name, { id: this.todo.id }); // navigating to a different page and, passing a path param to the route.
    }

    public async deleteTodo(): Promise<void>
    {
        try
        {
            await this.todo.delete();
        } catch (e)
        {
            console.log(e);
        }
    }

    /**
     *  Life cycle methods for components are same as pages, but no onEnter and onLeave.
     */

    protected override onCreate()
    {
        super.onCreate();
        console.log("onCreate component");
    }

    protected override onMount(e: HTMLElement)
    {
        super.onMount(e);
        console.log("onMount component");
    }

    protected override onDestroy()
    {
        super.onDestroy();
        console.log("onDestroy component");
    }
}
