
import { createContextId } from '@builder.io/qwik';


export const AppStateContext = createContextId<User>('auth-state');
export const DotoryContext = createContextId<number>('dotory-state');