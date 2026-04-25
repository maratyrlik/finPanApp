//tady budu skládat strukturu pro Sidebar - tj překladat objekty na struktu pro sidebar
import {
	BookOpen,
	Bot,
	Command,
	Frame,
	LifeBuoy,
	Map,
	PieChart,
	Send,
	Settings2,
	SquareTerminal,
} from 'lucide-react'

export function fetchSidebarData(): any {
	const userProps = {
		name: 'mara',
		email: 'm@example.com',
		avatar: '/avatars/shadcn.jpg',
	}

	const data = {
		user: userProps,
		navMain: [
			{
				title: 'Dashboard',
				url: '#',
				icon: SquareTerminal,
				isActive: true,
			},
		],
		navSecondary: [],
		projects: [],
	}

	return data
}

/**
 const data = {
		user: userProps,
		navMain: [
			{
				title: 'Playground',
				url: '#',
				icon: SquareTerminal,
				isActive: true,
				items: [
					{
						title: 'History',
						url: '#',
					},
					{
						title: 'Starred',
						url: '#',
					},
					{
						title: 'Settings',
						url: '#',
					},
				],
			},
			{
				title: 'Models',
				url: '#',
				icon: Bot,
				items: [
					{
						title: 'Genesis',
						url: '#',
					},
					{
						title: 'Explorer',
						url: '#',
					},
					{
						title: 'Quantum',
						url: '#',
					},
				],
			},
			{
				title: 'Documentation',
				url: '#',
				icon: BookOpen,
				items: [
					{
						title: 'Introduction',
						url: '#',
					},
					{
						title: 'Get Started',
						url: '#',
					},
					{
						title: 'Tutorials',
						url: '#',
					},
					{
						title: 'Changelog',
						url: '#',
					},
				],
			},
			{
				title: 'Settings',
				url: '#',
				icon: Settings2,
				items: [
					{
						title: 'General',
						url: '#',
					},
					{
						title: 'Team',
						url: '#',
					},
					{
						title: 'Billing',
						url: '#',
					},
					{
						title: 'Limits',
						url: '#',
					},
				],
			},
		],
		navSecondary: [
			{
				title: 'Support',
				url: '#',
				icon: LifeBuoy,
			},
			{
				title: 'Feedback',
				url: '#',
				icon: Send,
			},
		],
		projects: [
			{
				name: 'Design Engineering',
				url: '#',
				icon: Frame,
			},
			{
				name: 'Sales & Marketing',
				url: '#',
				icon: PieChart,
			},
			{
				name: 'Travel',
				url: '#',
				icon: Map,
			},
		],
	}
 */
