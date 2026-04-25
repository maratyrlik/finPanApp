import { NextResponse } from 'next/server'
import { LogService } from '@/log/domain/services/LogService.ts'

export async function POST(request: Request): Promise<NextResponse> {
	try {
		console.warn('maraLog -> hellllo: ')
		const body = await request.json()
		LogService.error(body)

		return NextResponse.json(
			{
				success: true,
				detail: 'Logged sussesfully',
			},
			{ status: 200 }
		)
	} catch (error) {
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to save to Log table',
				details: error,
			},
			{ status: 500 }
		)
	}
}

options = [
	Group[
		{
			label: 'group1',
			items: [
				{ label: 'label1', value: 'value1' },
				{ label: 'label2', value: 'value2' },
			],
		},
		{
			label: 'group2',
			items: [
				{ label: 'label3', value: 'value3' },
				{ label: 'label4', value: 'value4' },
			],
		}
	],
]
