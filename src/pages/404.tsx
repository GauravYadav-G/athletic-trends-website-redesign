import { Button, Container } from "../components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-[80px] font-extrabold leading-none text-brand">404</p>
      <p className="mt-4 text-[22px] font-extrabold text-ink">This page took a rest day.</p>
      <p className="mt-2 text-[15px] text-muted">The page you're looking for doesn't exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/equipment" variant="outline">
          Browse products
        </Button>
      </div>
    </Container>
  );
}

