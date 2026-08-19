import { NextResponse } from 'next/server';
import { subCategoryService } from '@/services/subcategories.service';

export async function GET() {
    try {
        const subCategories = await subCategoryService.getAllSubCategories();
        return NextResponse.json(
            { success: true, data: subCategories },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener las subcategorías' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newSubCategory = await subCategoryService.createSubCategory(body);
        return NextResponse.json(
            { success: true, data: newSubCategory },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear la subcategoría' },
            { status: 400 }
        );
    }
}
