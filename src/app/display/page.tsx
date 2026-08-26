import Card, { type Todo } from "@/component/Card";

export const revalidate = 90;

export default async function TodosList() {
    const response = await fetch('http://localhost:3000/api/todos-list');
    const { data }: { data: Todo[] } = await response.json();

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-3 px-4 py-10">
            {data.map((todo) => (
                <Card key={todo.id} todo={todo} />
            ))}
        </div>
    )
}