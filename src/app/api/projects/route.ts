import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/get-session';
import prisma from '@/lib/prisma';
import { ProjectService } from './service';


export async function GET(req: Request) {
    try {
        const session = await getServerSession();
        const user = session?.user;

        if (!user || !user.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const userProjects = await prisma.userProject.findMany({
            where: { userId: user.id },
            include: {
                project: {
                    include: { teamMembers: true, testimonials: true }
                }
            }
        });

        return NextResponse.json(userProjects)
    } catch (err) {
        console.error('GET /api/projects error:', err)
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

        await ProjectService.verifyUserProjectLimit(user.id);
        const project = await prisma.project.create({
            data: {
                name: data.name,
                description: data.description,
                url: data.url,
                teamMembers: {
                    create: {
                        userId: user.id,
                        role: 'ADMIN'
                    }
                }
            }
        });
    return NextResponse.json({ message: 'Project Created', data: project }, { status: 201 });

    } catch (err) {
        console.error('POST /api/inbox error:', err);
        return NextResponse.json({ error: 'Failed to create inbox' }, { status: 500 });
    }
}

