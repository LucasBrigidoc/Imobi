import { Link } from "wouter";
import { Bed, Bath, Maximize2, MapPin, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
  whatsappNumber: string;
}

export function PropertyCard({ property, whatsappNumber }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const getWhatsAppLink = () => {
    const message = encodeURIComponent(
      `Olá! Tenho interesse no imóvel ${property.title} - ${property.id}`
    );
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  return (
    <Card className="overflow-hidden group hover-elevate transition-all duration-300" data-testid={`card-property-${property.id}`}>
      <Link href={`/imovel/${property.id}`}>
        <div className="block cursor-pointer">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute top-4 right-4">
              <div className="bg-black/60 backdrop-blur-sm px-3 py-1 rounded-md">
                <span className="text-white font-mono font-bold text-lg">
                  {formatPrice(property.price)}
                </span>
              </div>
            </div>
            {property.featured && (
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-primary-foreground">
                  Destaque
                </Badge>
              </div>
            )}
          </div>
        </div>
      </Link>

      <div className="p-6 space-y-4">
        <Link href={`/imovel/${property.id}`}>
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 cursor-pointer" data-testid={`text-title-${property.id}`}>
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span className="line-clamp-1">{property.address}, {property.city}</span>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 text-foreground">
            <Bed className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1 text-foreground">
            <Bath className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1 text-foreground">
            <Maximize2 className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{property.area}m²</span>
          </div>
        </div>

        <Button
          asChild
          className="w-full bg-whatsapp hover:bg-whatsapp text-whatsapp-foreground border border-whatsapp-border"
          data-testid={`button-whatsapp-${property.id}`}
        >
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4 mr-2" />
            Conversar no WhatsApp
          </a>
        </Button>
      </div>
    </Card>
  );
}
