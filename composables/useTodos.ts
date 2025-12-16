export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export const useTodos = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;

  const getTodos = async (): Promise<Todo[]> => {
    return await $fetch<Todo[]>(`${apiBase}/todos`);
  };

  const createTodo = async (title: string, order?: number): Promise<Todo> => {
    const createTodoInput = { title, order };
    console.log('Sending REST API create request with variables:', {
      createTodoInput,
    });
    
    const response = await $fetch<Todo>(`${apiBase}/todos`, {
      method: 'POST',
      body: createTodoInput,
    });
    
    console.log('REST API create response:', response);
    
    return response;
  };

  const updateTodo = async (
    id: number,
    updates: Partial<Todo>,
  ): Promise<Todo> => {
    console.log('updateTodo - id:', id);
    console.log('updateTodo - updates:', updates);
    
    const updateTodoInput = { ...updates };
    console.log('updateTodo - updateTodoInput:', updateTodoInput);
    
    console.log('Sending REST API update request with variables:', {
      id,
      updateTodoInput,
    });
    
    const response = await $fetch<Todo>(`${apiBase}/todos/${id}`, {
      method: 'PATCH',
      body: updates,
    });
    
    console.log('REST API update response:', response);
    
    return response;
  };

  const deleteTodo = async (id: number): Promise<void> => {
    await $fetch(`${apiBase}/todos/${id}`, {
      method: 'DELETE',
    });
  };

  const reorderTodos = async (
    todos: { id: number; order: number }[],
  ): Promise<Todo[]> => {
    return await $fetch<Todo[]>(`${apiBase}/todos/reorder`, {
      method: 'POST',
      body: todos,
    });
  };

  return {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
    reorderTodos,
  };
};

