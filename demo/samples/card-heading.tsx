import { CardDescription, CardHeader, CardTitle } from "@byearlybird/ui";

interface CardHeadingProps {
  title: string;
  description?: string;
}

export function CardHeading({ title, description }: CardHeadingProps) {
  return (
    <CardHeader className="pb-2">
      <CardTitle>{title}</CardTitle>
      {description && <CardDescription>{description}</CardDescription>}
    </CardHeader>
  );
}
