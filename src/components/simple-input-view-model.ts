import { ComponentViewModel } from "@/legacy/component-view-model";


export class SimpleInputViewModel extends ComponentViewModel
{
    // Get the current value from v-model
    public get value(): string
    {
        return this.getBoundModel<string>() ?? "";
    }

    // Set the value and emit update to parent
    public set value(val: string)
    {
        this.setBoundModel(val);
    }

    // You can also add computed properties
    public get characterCount(): number
    {
        return this.value.length;
    }

    // Example of accessing other props
    public get placeholder(): string
    {
        return this.getBound<string>("placeholder") ?? "Enter text...";
    }

    public get label(): string | undefined
    {
        return this.getBound<string>("label");
    }

    public constructor()
    {
        super();
    }

    // Handler for input changes
    public handleInput(event: Event): void
    {
        const target = event.target as HTMLInputElement;
        this.value = target.value;
    }

    // Example method that can be called from parent
    public clear(): void
    {
        this.value = "";
        this.emit("cleared");
    }
}

