import type { RouteRecordInfo, RouteParamValueRaw } from "vue-router";

// Helper function to create type-safe route definitions
function defineRoute<
    TName extends string,
    TPath extends string,
    TParams extends Record<string, RouteParamValueRaw> = Record<string, never>,
    TQuery extends Record<string, RouteParamValueRaw> = Record<string, never>
>(route: {
    readonly name: TName;
    readonly path: TPath;
    readonly params?: TParams;
    readonly query?: TQuery;
})
{
    return {
        name: route.name,
        path: route.path,
        params: (route.params ?? {}) as TParams,
        query: (route.query ?? {}) as TQuery
    } as const;
}

export class Routes
{
    public static listTodos = defineRoute({
        name: "todos",
        path: "/todos",
        query: {} as { page?: number; }
    });


    public static listTodoVm = defineRoute({
        name: "todosVm",
        path: "/todosVm"
    })


    public static manageTodo = defineRoute({
        name: "manageTodo",
        path: "/manage/:todoId?",
        params: {} as { todoId?: string; }
    });

    public static manageTodoVm = defineRoute({
        name: "manageTodoVm",
        path: "/manageTodoVm/:todoId?",
        params: {} as { todoId?: string; }
    });



    public static initialRoute = Routes.listTodos;
    public static unknownRoute = Routes.listTodos;
}


export interface Route
{
    name: string;
    path: string;
}


// Helper type to extract route entries from Routes class
type RouteEntries = {
    [K in keyof typeof Routes]: typeof Routes[K] extends {
        readonly name: infer N;
        readonly path: infer P;
        readonly params: infer Params;
        readonly query: infer Query;
    }
    ? N extends string
    ? P extends string
    ? { name: N; path: P; params: Params; query: Query }
    : never
    : never
    : never;
};

// Helper type to normalize params to string type for vue-router
type NormalizeParams<T> = {
    [K in keyof T]: T[K] extends RouteParamValueRaw ? string : never
};

// Generate RouteNamedMap from Routes class
export type RouteNamedMap = {
    [K in keyof RouteEntries as RouteEntries[K] extends { name: infer N }
    ? N extends string
    ? N
    : never
    : never]: RouteEntries[K] extends { name: infer N; path: infer P; params: infer Params }
    ? N extends string
    ? P extends string
    ? Params extends Record<string, RouteParamValueRaw>
    ? RouteRecordInfo<N, P, Params, NormalizeParams<Params>, never>
    : never
    : never
    : never
    : never;
}

// Last, you will need to augment the Vue Router types with this map of routes
declare module 'vue-router' {
    interface TypesConfig
    {
        RouteNamedMap: RouteNamedMap
    }
}
