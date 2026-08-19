import { NextResponse } from 'next/server';
import { categoryService } from '@/services/categories.service';

export async function GET() {
    try {
        const categories = await categoryService.getAllCategories();
        return NextResponse.json(
            { success: true, data: categories },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener categorías' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newCategory = await categoryService.createCategory(body);
        return NextResponse.json(
            { success: true, data: newCategory },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear la categoría' },
            { status: 400 }
        );
    }
}