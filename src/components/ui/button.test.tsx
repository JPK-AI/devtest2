import { render, screen } from '@testing-library/react';
import { Button } from './button';

describe('Button', () => {
    it('renders correctly', () => {
        render(<Button>Click me</Button>);
        const button = screen.getByRole('button', { name: /click me/i });
        expect(button).toBeInTheDocument();
    });

    it('applies variant classes', () => {
        render(<Button variant="destructive">Delete</Button>);
        const button = screen.getByRole('button', { name: /delete/i });
        // Note: Checking specific tailwind classes can be brittle if themes change,
        // but confirming the prop affects the class list is a good smoke test.
        // Based on the button implementation, this should expect 'bg-destructive'.
        expect(button).toHaveClass('bg-destructive');
    });

    it('renders as a child when asChild is true', () => {
        render(
            <Button asChild>
                <a href="/link">Link Button</a>
            </Button>
        );
        const link = screen.getByRole('link', { name: /link button/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', '/link');
    });
});
