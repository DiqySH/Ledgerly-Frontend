import { Button } from "@/components/ui/button";
import { useAddTodo } from "@/lib/useAddTodo";
import type { FormValue, Todo } from "@/types/todo";
import supabase from "@/utils/supabase";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

const HomePage = () => {
  const { register, handleSubmit, resetField } = useForm<FormValue>();
  const addTodoMutation = useAddTodo();

  const {
    data: todos,
    isLoading,
    error,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const { data } = await supabase.from("todos").select();
      return data as Todo[];
    },
  });

  const onAdd = async (data: FormValue) => {
    if (!data.text) return;
    addTodoMutation.mutate({ text: data.text });
    resetField("text");
  };

  if (isLoading || !todos) return <div>Loading...</div>;

  if (error) return <div>Error while fetching</div>;

  return (
    <div className="w-full min-h-screen flex flex-col p-4 gap-2">
      {todos.map((todo) => (
        <div key={todo.id} className="border p-2 w-fit">
          {todo.text}
        </div>
      ))}
      <form className="flex flex-col gap-2" onSubmit={handleSubmit(onAdd)}>
        <input
          {...register("text", { required: true })}
          className="outline-1 max-w-[200px] w-full resize-x-none"
        />
        <Button
          className="bg-black w-fit text-white px-4 py-1"
          type="submit"
          variant={"primary"}
        >
          Add
        </Button>
      </form>
    </div>
  );
};

export default HomePage;
