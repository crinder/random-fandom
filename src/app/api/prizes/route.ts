import { NextResponse } from 'next/server';
import { prizesService } from '@/services/prizes.service';

export async function GET() {
    try {
        const prizes = await prizesService.getAllPrizes();
        return NextResponse.json(
            { success: true, data: prizes },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener los premios' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newPrize = await prizesService.createPrize(body);
        return NextResponse.json(
            { success: true, data: newPrize },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear el premio' },
            { status: 400 }
        );
    }
}
