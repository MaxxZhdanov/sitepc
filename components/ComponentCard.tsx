import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface ComponentCardProps {
  name: string;
  type: string;
  price: number;
  image: string;
  specs: string[];
  link?: string;
}

export function ComponentCard({ name, type, price, image, specs, link }: ComponentCardProps) {
  const formatPrice = (price: number) => {
    return `₴${price.toLocaleString('uk-UA')}`;
  };

  return (
    <Card className="w-full max-w-sm mx-auto hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-white border border-gray-100 p-4">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs">
            {type}
          </Badge>
          <CardTitle className="text-lg leading-tight">{name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {specs.map((spec, index) => (
            <p key={index} className="text-sm text-muted-foreground">
              {spec}
            </p>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-primary">{formatPrice(price)}</span>
          {link && (
            <Button asChild size="sm">
              <a href={link} target="_blank" rel="noopener noreferrer">
                Купити
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}