/* eslint-disable @typescript-eslint/no-explicit-any */
import { InjectionSymbols } from "@/injection-symbols";
import { given } from "@nivinjoseph/n-defensive";
import { ApplicationException } from "@nivinjoseph/n-exception";
import { computed, getCurrentInstance, inject, onBeforeMount, onBeforeUnmount, onMounted, onUnmounted, ref, type ComputedRef, type Ref } from "vue";
import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, type RouteLocation } from "vue-router";
import { PageViewModel } from "./page-view-model";
import type { BaseViewModel } from "./base-view-model";
import type { ComponentViewModel } from "./component-view-model";



export function userLegacyPageVm<T extends PageViewModel>(vmName: string): Ref<T>
{
    const scope = inject(InjectionSymbols.scope)!
    const vm = scope.resolve<T>(vmName);

    configureVmProperties(vm);

    const vmRef = ref(vm) as Ref<T>;

    configureComponentLifecycleHooks(vmRef, true);

    return vmRef;
}


export function useLegacyComponentVm<T extends ComponentViewModel>(
    vmName: string,
    props: Record<string, any>,
    emit: (...args: any[]) => void
)
{
    const scope = inject(InjectionSymbols.scope)!
    const vm = scope.resolve<T>(vmName);

    (vm as any)["$emit"] = emit;
    (vm as any)["$props"] = props;

    configureVmProperties(vm);

    const vmRef = ref(vm) as Ref<T>;

    configureComponentLifecycleHooks(vmRef, false);

    return vmRef;
}


function configureVmProperties<T extends BaseViewModel>(vm: T)
{
    // Step 1: Convert all private this to a ref
    const allProperties = Utilities.getPropertyInfos(vm);
    const privateProperties = allProperties.where(t => t.isPrivate)
    privateProperties.forEach(prop =>
    {
        const currentValue = (vm as any)[prop.name];

        const propRef = ref(currentValue);

        delete (vm as any)[prop.name]; // delete all original property

        // Replace with getter/setter that accesses the ref
        Object.defineProperty(vm, prop.name, {
            get()
            {
                return propRef.value;
            },
            set(newValue)
            {
                propRef.value = newValue;
            },
            enumerable: false,
            configurable: true
        });
    });

    // Step 2: Convert all public getters/setters to computed properties
    const properties = Utilities.getPropertyInfos(vm);
    properties.forEach(prop =>
    {
        const originalGetter = prop.descriptor.get;
        const originalSetter = prop.descriptor.set;

        if (originalGetter == null)
            return;

        let computedProp: ComputedRef<unknown>;

        if (originalSetter)
        {
            computedProp = computed({
                get: () => originalGetter.call(vm),
                set: (value: any) => originalSetter.call(vm, value)
            });
        }
        else
        {
            computedProp = computed(() => originalGetter.call(vm))
        }

        Object.defineProperty(vm, prop.name, {
            get()
            {
                return computedProp.value;
            },
            set: originalSetter ? function (value: any)
            {
                originalSetter.call(vm, value);
            } : undefined,
            enumerable: true,
            configurable: true
        });
    });
}

function configureComponentLifecycleHooks<T extends BaseViewModel>(vmRef: Ref<T>, isPage: boolean)
{
    // FIXME: this is a place holder.

    const currentRoute = useRoute();
    const instance = getCurrentInstance();

    onBeforeMount(() =>
    {
        if ((vmRef.value as any).onCreate)
        {
            (vmRef.value as any).onCreate();
        }

        if (isPage)
        {
            // Call onEnter on initial route entry
            if ((vmRef.value as any).onEnter)
            {
                const args = Utilities.getRouteArgs(currentRoute);
                (vmRef.value as any).onEnter(...args);
            }
        }
    });

    onMounted(() =>
    {
        if ((vmRef.value as any).onMount)
        {
            (vmRef.value as any).onMount(instance?.proxy?.$el);
        }
    })

    onBeforeUnmount(() =>
    {
        if ((vmRef.value as any).onDismount)
        {
            (vmRef.value as any).onDismount()
        }
    })

    onUnmounted(() =>
    {
        if ((vmRef.value as any).onDestroy)
        {
            (vmRef.value as any).onDestroy()
        }
    })

    if (isPage)
    {
        onBeforeRouteUpdate((to, from) =>
        {
            const toArgs = Utilities.getRouteArgs(to);
            const fromArgs = Utilities.getRouteArgs(from)

            if (toArgs.equals(fromArgs))
            {
                return
            }

            if ((vmRef.value as any).onLeave)
            {
                (vmRef.value as any).onLeave()
            }

            if ((vmRef.value as any).onEnter)
            {
                (vmRef.value as any).onEnter(...toArgs);
            }
        });

        onBeforeRouteLeave(() =>
        {
            if ((vmRef.value as any).onLeave)
            {
                (vmRef.value as any).onLeave()
            }
        });
    }
}





export class Utilities
{
    private static readonly _internal = ["ctx", "onCreate", "onMount", "onDestroy", "executeOnCreate", "executeOnDestroy",
        "watch", "unWatch", "bindings", "getBound", "getBoundModel", "setBoundModel", "pathArgs", "queryArgs", "onEnter", "onLeave"];

    public static readonly forbidden = ["do", "if", "for", "let", "new", "try", "var", "case", "else", "with", "await", "break",
        "catch", "class", "const", "super", "throw", "while", "yield", "delete", "export", "import", "return",
        "switch", "default", "extends", "finally", "continue", "debugger", "function", "arguments", "typeof", "void", "props"];



    public static getPropertyInfos(val: unknown): Array<PropertyInfo>
    {
        const propertyInfos = new Array<PropertyInfo>();
        const prototype = Object.getPrototypeOf(val);
        if (prototype === undefined || prototype === null)  // we are dealing with Object
            return propertyInfos;

        propertyInfos.push(...Utilities.getPropertyInfos(prototype));

        const propertyNames = Object.getOwnPropertyNames(val);
        for (let name of propertyNames)
        {
            name = name.trim();
            if (name === "constructor" || name.startsWith("$") || Utilities._internal.some(t => t === name))
                continue;

            if (Utilities.forbidden.some(t => t === name))
                throw new ApplicationException(`Class ${Utilities.getTypeName(val as AnyFunction)} has a member with the forbidden name '${name}'. The following names are forbidden: ${Utilities.forbidden}.`);


            const isPrivate = name.startsWith("_");

            const descriptor = Object.getOwnPropertyDescriptor(val, name)!;
            propertyInfos.push(new PropertyInfo(name, descriptor, isPrivate));
        }

        return propertyInfos;
    }

    public static getTypeName(value: AnyFunction): string
    {
        given(value, "value").ensureHasValue().ensureIsFunction();

        return (<any>value).___$typeName ?? (" " + (<object>value).getTypeName().trim()).substr(1); // Shrey: Safari de-optimization
    }

    public static getRouteArgs(route: RouteLocation)
    {
        const pathParamValues = Object.values(route.params);
        const queryParamValues = Object.values(route.query);

        return [...pathParamValues, ...queryParamValues];
    }
}



export class PropertyInfo
{
    private readonly _name: string;
    private readonly _descriptor: PropertyDescriptor;
    private readonly _isPrivate: boolean;


    public get name(): string { return this._name; }
    public get descriptor(): PropertyDescriptor { return this._descriptor; }
    public get isPrivate(): boolean { return this._isPrivate; }


    public constructor(name: string, descriptor: PropertyDescriptor, isPrivate: boolean)
    {
        this._name = name;
        this._descriptor = descriptor;
        this._isPrivate = isPrivate;
    }
}

type AnyFunction = (...params: Array<unknown>) => unknown;
