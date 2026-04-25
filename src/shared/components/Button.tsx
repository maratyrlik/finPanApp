import { Button as ShadcnButton } from '@/components/ui/button'

interface ButtonProps {
	label: string
	action?: () => void
	variant?: 'default' | 'destructive' | 'outline'
}

export function Button({ label, action, variant = 'default' }: ButtonProps) {
	return (
		<ShadcnButton onClick={action} variant={variant}>
			{label}
		</ShadcnButton>
	)
}
