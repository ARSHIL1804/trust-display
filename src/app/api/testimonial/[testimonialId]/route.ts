import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/get-session';
import prisma from '@/lib/prisma';
import { ProjectService } from '../../projects/service';
import { TestimonialService } from '../service';


export async function GET(req: Request) {
    try {
        const session = await getServerSession();
        const user = session?.user;

        if (!user || !user.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }
        const { searchParams } = new URL(req.url);
        const testimonialId = searchParams.get("testimonialId");
        if (!testimonialId) {
            return NextResponse.json({ error: 'Invalid Request' }, { status: 403 })
        }
        await TestimonialService.verifyTestimonialAccess(testimonialId, user.id);

        const testimonial = await prisma.testimonial.findFirst({
            where: { id: testimonialId },
            select: {
                id: true,
                authorName: true,
                authorProfilePic: true,
                authorTitle: true,
                authorCompany: true,
                content: true,
                rating: true,
                source: true
            }
        });
        return NextResponse.json(testimonial)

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

        const projectId = await TestimonialService.verifyTestimonialAccess(data.testimonialId, user.id);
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

