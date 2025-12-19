import { ReactNode } from 'react'
import SidebarLayout from '@/shared/components/SidebarLayout'

export default function PrivateLayout({ children }: { children: ReactNode }) {
	return <SidebarLayout>{children}</SidebarLayout>
}
