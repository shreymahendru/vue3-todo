/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ClassDefinition } from "@nivinjoseph/n-util";
import { BaseViewModel } from "./base-view-model";

// public
export abstract class ComponentViewModel extends BaseViewModel
{
    private $props: Record<string, unknown> = {};


    protected getBound<T>(propertyName: string): T
    {
        return this.$props[propertyName] as T;
    }

    protected getBoundModel<T>(): T
    {
        return this.$props["modelValue"] as T;
    }

    protected setBoundModel(value: unknown): void
    {
        this.$emit("update:modelValue", value);
    }

    protected emit(event: string, ...eventArgs: Array<any>): void
    {
        event = this._camelCaseToKebabCase(event);

        this.$emit(event, ...eventArgs);
    }

    private _camelCaseToKebabCase(value: string): string
    {
        let eventName = value.trim();
        const re = /[A-Z]/g;

        let index = eventName.search(re);
        while (index !== -1)
        {
            const char = eventName[index]!;
            const replacement = "-" + char.toLowerCase();
            eventName = eventName.replace(char, replacement);

            index = eventName.search(re);
        }

        return eventName;
    }

    private $emit(event: string, ...value: Array<any>)
    {
        console.log(event, value);
    }
}



export type ComponentViewModelClass<T extends ComponentViewModel> = ClassDefinition<T>;
