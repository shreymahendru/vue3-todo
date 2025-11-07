import { given } from "@nivinjoseph/n-defensive";
import { BaseViewModel } from "./base-view-model";

export class PageViewModel extends BaseViewModel
{
    // protected get currentRoute(): string
    // {
    //     let route = this.ctx.$route.fullPath;
    //     while (route.endsWith("/") || route.endsWith("?"))
    //         route = route.substr(0, route.length - 1).trimRight();

    //     return route;
    // }

    // protected get pathArgs(): object | null
    // {
    //     const routeArgs: RouteArgs | null = (<any>this).__routeArgs;
    //     return routeArgs ? routeArgs.pathArgs : null;
    // }

    // protected get queryArgs(): object | null
    // {
    //     const routeArgs: RouteArgs | null = (<any>this).__routeArgs;
    //     return routeArgs ? routeArgs.queryArgs : null;
    // }

    // override
    protected onEnter(...params: Array<unknown>): void
    {
        given(params, "params").ensureHasValue().ensureIsArray();
    }

    // override
    protected onLeave(): void
    {
        // deliberately empty
    }
}
