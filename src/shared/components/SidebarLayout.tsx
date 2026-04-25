'use client'

import { ReactNode } from 'react'
import { AppSidebar } from '@/components/app-sidebar'

import { Separator } from '@/components/ui/separator'
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
	SidebarData,
} from '@/components/ui/sidebar'

import { fetchSidebarData } from '@/features/sidebar/sidebar.api'

export default function SidebarLayout({ children }: { children: ReactNode }) {
	const data = fetchSidebarData()

	return (
		<SidebarProvider>
			<AppSidebar data={data} />
			<SidebarInset>
				<header className="flex h-16 shrink-0 items-center gap-2">
					<div className="flex items-center gap-2 px-4">
						<SidebarTrigger className="-ml-1" />
						<Separator
							orientation="vertical"
							className="mr-2 data-[orientation=vertical]:h-4"
						/>
						{/* tady by mělo být breadcrumb navigation - nevím jak dynamicky */}
					</div>
				</header>
				{children}
			</SidebarInset>
		</SidebarProvider>
	)
}
