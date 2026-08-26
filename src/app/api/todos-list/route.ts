import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { Todo } from "@/component/Card";

const filePath = path.join(process.cwd(), 'public', 'todo.json');

export async function GET() {
    const fileContent = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContent);

    return NextResponse.json({
        message: "Date fetched successfully.",
        data
    }, { status: 201 });
}

export async function POST(request: Request) {
    const body = await request.json();
    const fileContent = await fs.readFile(filePath, 'utf8');
    const data: Todo[] = JSON.parse(fileContent);

    const newTodo: Todo = {
        id: data.length ? Math.max(...data.map((item) => item.id)) + 1 : 1,
        todo: body.todo,
        status: body.status,
    };

    data.push(newTodo);
    await fs.writeFile(filePath, JSON.stringify(data, null, 4));

    return NextResponse.json({
        message: "Todo added successfully.",
        data: newTodo
    }, { status: 201 });
}