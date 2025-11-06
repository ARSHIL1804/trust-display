import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { getServerSession } from '@/lib/get-session'
import { ProjectService } from '../service'

interface RouteParams {
    params: {
        projectId: string
    }
}

export async function GET(req: Request, { params }: RouteParams) {
    try {
        const session = await getServerSession()
        const user = session?.user

        if (!user || !user.id) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const projectId = params.projectId

        if (await ProjectService.verifyProjectAccess(user.id, projectId)) {
            throw new Error("Unauthorized to access project");
        }

        const project = await prisma.project.findFirst({
            where: {
                id: projectId
            },
            select: {
                id: true,
                name: true,
                url: true
            }
        })
        return NextResponse.json({
            ...project,
        })
    } catch (err) {
        console.error('GET /api/inbox/[inboxId] error:', err)
        return NextResponse.json(
            { error: 'Failed to fetch inbox' },
            { status: 500 }
        )
    }
}
