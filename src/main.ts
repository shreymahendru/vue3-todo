import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import { Container, type ComponentInstaller, type Registry } from '@nivinjoseph/n-ject'
import { given } from '@nivinjoseph/n-defensive'
import { MockTodoService } from './sdk/services/todo-service/mock-todo-service'
import { LocalPaxManagementService } from './sdk/services/pax-management-service/local-pax-management-service'
import { InjectionSymbols } from './injection-symbols'
import { ListTodosViewModel } from './pages/todos/todo-list-view-model'
import "@nivinjoseph/n-ext";
import { ManageTodoViewModel } from './pages/manage-todos/manage-todo-view-model'
import { DefaultNavigationService } from './legacy/default-navigation-service'
import { TodoViewModel } from './pages/todos/components/todo-view-model'
import { SimpleInputViewModel } from './components/simple-input-view-model'



class Installer implements ComponentInstaller
{
    public install(registry: Registry): void
    {
        given(registry, "registry").ensureHasValue().ensureIsObject();

        registry
            .registerSingleton("TodoService", MockTodoService)
            .registerSingleton("PaxManagementService", LocalPaxManagementService)

            .registerTransient("ListTodosViewModel", ListTodosViewModel)
            .registerTransient("ManageTodoViewModel", ManageTodoViewModel)
            .registerTransient("TodoViewModel", TodoViewModel)
            .registerTransient("SimpleInputViewModel", SimpleInputViewModel)

            .registerInstance("NavigationService", new DefaultNavigationService(router))
            ; // installing dependencies, usually used by VMs


        // Types of dependencies:
        // registerSingleton: Singleton, one instance of the dependency class through out the lifecycle of the app.
        // registry.registerTransient: Transient, new instance of the dependency class is created when it needs to be injected.
        // registry.registerScoped: Scoped dependency, same instance is used if it's the same scope, else it it's new instance.
        //                          Eg: Page and a component in that page will get the same instance of the dependency, while another page will get a new instance of the dependency.
        // registry.registerInstance: Instance dependency, similar to singleton, only deference is you provide the instance, and the instance is not created by the framework.
    }
}


const container = new Container();
container.install(new Installer())
container.bootstrap();

const app = createApp(App)

app.provide(InjectionSymbols.scope, container);
app.use(router)

app.mount('#app')



