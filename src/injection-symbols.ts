import type { Scope } from "@nivinjoseph/n-ject";
import type { InjectionKey } from "vue";


export class InjectionSymbols
{
    public static scope = Symbol() as InjectionKey<Scope>;
}
