import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Property } from "@shared/schema";
import {
  MessageCircle,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Home,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";

const WHATSAPP_NUMBER = "5511999999999";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: property, isLoading } = useQuery<Property>({
    queryKey: ['/api/properties', id],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <div className="animate-pulse space-y-6">
            <div className="bg-muted h-96 rounded-md" />
            <div className="bg-muted h-8 w-3/4 rounded" />
            <div className="bg-muted h-4 w-1/2 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Imóvel não encontrado</h1>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar para Home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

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
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="relative aspect-[16/10] rounded-md overflow-hidden bg-muted">
                <img
                  src={property.images[selectedImage]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  data-testid="image-main"
                />
                {property.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      Destaque
                    </Badge>
                  </div>
                )}
              </div>

              {property.images.length > 1 && (
                <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-square rounded-md overflow-hidden hover-elevate active-elevate-2 transition-all ${
                        selectedImage === index ? 'ring-2 ring-primary' : ''
                      }`}
                      data-testid={`button-image-${index}`}
                    >
                      <img
                        src={image}
                        alt={`Foto ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Card className="p-6">
              <h1 className="text-3xl font-bold mb-2" data-testid="text-property-title">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-6">
                <MapPin className="h-5 w-5" />
                <span>{property.address}, {property.city}</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                  <Bed className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Quartos</p>
                    <p className="font-semibold">{property.bedrooms}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                  <Bath className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Banheiros</p>
                    <p className="font-semibold">{property.bathrooms}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                  <Maximize2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Área</p>
                    <p className="font-semibold">{property.area}m²</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-muted rounded-md">
                  <Home className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Tipo</p>
                    <p className="font-semibold capitalize">{property.propertyType}</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-3">Descrição</h2>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {property.description}
                </p>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Preço</p>
                <p className="text-3xl font-bold font-mono text-primary" data-testid="text-price">
                  {formatPrice(property.price)}
                </p>
              </div>

              <Button
                asChild
                className="w-full bg-whatsapp hover:bg-whatsapp text-whatsapp-foreground border border-whatsapp-border"
                size="lg"
                data-testid="button-whatsapp-contact"
              >
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Conversar no WhatsApp
                </a>
              </Button>

              <div className="pt-6 border-t space-y-3">
                <h3 className="font-semibold">Informações do Imóvel</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Código:</span>
                    <span className="font-medium">{property.id.slice(0, 8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant={property.status === 'available' ? 'default' : 'secondary'}>
                      {property.status === 'available' ? 'Disponível' : 'Vendido'}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cidade:</span>
                    <span className="font-medium">{property.city}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
