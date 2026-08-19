import { NextResponse } from 'next/server';
import { plansService } from '@/services/plans.service';

export async function GET() {
    try {
        const plans = await plansService.getAllPlans();
        return NextResponse.json(
            { success: true, data: plans },
            { status: 200 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al obtener los planes' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const newPlan = await plansService.createPlans(body);
        return NextResponse.json(
            { success: true, data: newPlan },
            { status: 201 }
        );
    } catch (error: any) {
        return NextResponse.json(
            { success: false, error: error.message || 'Error al crear el plan' },
            { status: 400 }
        );
    }
}
