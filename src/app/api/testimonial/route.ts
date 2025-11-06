import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/get-session';
import prisma from '@/lib/prisma';
import { TestimonialService } from './service';
import { ProjectService } from '../projects/service';


export async function GET(req: Request) {
    try {
        const session = await getServerSession();
        const user = session?.user;

        if (!user || !user.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }
        const { searchParams } = new URL(req.url);
        const projectId = searchParams.get("projectId");

        
        if (!projectId) {
            return NextResponse.json({ error: 'Invalid Request' }, { status: 403 })
        }

        await ProjectService.verifyProjectAccess(projectId, user.id);
        const testimonialsList = await prisma.testimonial.findMany({
            where: { projectId: projectId },
            select: {
                id: true,
                authorName: true,
                authorProfilePic: true,
                authorTitle: true,
                authorCompany: true,
                content: true,
                rating: true,
                createdAt: true
            }
        });
        return NextResponse.json(testimonialsList)
    } catch (err) {
        console.error('GET /api/testimonial error:', err)
        return NextResponse.json(
            { error: 'Failed to fetch inboxes' },
            { status: 500 }
        )
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession();
        const user = session?.user;

        if (!user || !user.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json();

        await ProjectService.verifyProjectAccess(data.projectId, user.id);
        ProjectService.verifyProjectTestimonialLimit(data.projectId, user.id);
        const testimonial = await prisma.testimonial.create({
            data: data
        });
        return NextResponse.json({ message: 'Testimonial is Created', data: testimonial }, { status: 201 });

    } catch (err) {
        console.error('POST /api/testimonial error:', err);
        return NextResponse.json({ error: 'Failed to create inbox' }, { status: 500 });
    }
}

