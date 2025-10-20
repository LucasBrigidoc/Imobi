import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { PropertyCard } from "@/components/property-card";
import { PropertyFilters, type PropertyFiltersState } from "@/components/property-filters";
import type { Property } from "@shared/schema";
import heroImage from "@assets/generated_images/Modern_neighborhood_hero_image_133ccf55.png";
import { Search } from "lucide-react";

const WHATSAPP_NUMBER = "5511999999999";

export default function HomePage() {
  const [filters, setFilters] = useState<PropertyFiltersState>({
    propertyType: 'all',
    bedrooms: 'all',
    priceRange: 'all',
    city: 'all',
  });

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: ['/api/properties'],
  });

  const cities = useMemo(() => {
    const uniqueCities = new Set(properties.map(p => p.city));
    return Array.from(uniqueCities).sort();
  }, [properties]);

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      if (property.status === 'sold') return false;
      if (filters.propertyType !== 'all' && property.propertyType !== filters.propertyType) return false;
      if (filters.bedrooms !== 'all' && property.bedrooms < parseInt(filters.bedrooms)) return false;
      if (filters.city !== 'all' && property.city !== filters.city) return false;
      
      if (filters.priceRange !== 'all') {
        const [min, max] = filters.priceRange.split('-').map(Number);
        if (property.price < min || property.price > max) return false;
      }
      
      return true;
    });
  }, [properties, filters]);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="relative h-96 md:h-[600px] overflow-hidden">
        <img
          src={heroImage}
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/40 to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Encontre o Imóvel dos Seus Sonhos
            </h1>
            <p className="text-lg md:text-xl mb-8 text-white/90">
              Casas, apartamentos e terrenos selecionados com qualidade e profissionalismo
            </p>
            <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-md p-4 border border-white/20">
              <div className="flex items-center gap-2 text-white/80">
                <Search className="h-5 w-5" />
                <p className="text-sm">Use os filtros abaixo para encontrar seu imóvel ideal</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <PropertyFilters
          filters={filters}
          onFiltersChange={setFilters}
          cities={cities}
        />

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Imóveis Disponíveis
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-property-count">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'imóvel' : 'imóveis'}
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted aspect-[4/3] rounded-md mb-4" />
                  <div className="bg-muted h-6 rounded mb-2" />
                  <div className="bg-muted h-4 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : filteredProperties.length === 0 ? (
            <div className="text-center py-16 bg-muted/30 rounded-md">
              <p className="text-muted-foreground text-lg mb-2">Nenhum imóvel encontrado</p>
              <p className="text-sm text-muted-foreground">Tente ajustar os filtros para ver mais resultados</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  whatsappNumber={WHATSAPP_NUMBER}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
