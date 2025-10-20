import { type Property, type InsertProperty, type Admin, type InsertAdmin } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Properties
  getAllProperties(): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: string, property: Partial<InsertProperty>): Promise<Property | undefined>;
  deleteProperty(id: string): Promise<boolean>;
  
  // Admins
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
}

export class MemStorage implements IStorage {
  private properties: Map<string, Property>;
  private admins: Map<string, Admin>;

  constructor() {
    this.properties = new Map();
    this.admins = new Map();
    
    // Create default admin
    const defaultAdmin: Admin = {
      id: randomUUID(),
      username: "admin",
      password: "admin",
    };
    this.admins.set(defaultAdmin.id, defaultAdmin);

    // Add sample properties - using generated images paths
    const sampleProperties: InsertProperty[] = [
      {
        title: "Casa Moderna com 3 Quartos",
        description: "Linda casa moderna em excelente localização. Possui 3 quartos amplos, sendo 1 suíte, sala de estar e jantar integradas, cozinha planejada, área de serviço e garagem para 2 carros. Acabamento de primeira qualidade com piso porcelanato, janelas grandes que proporcionam ótima iluminação natural. Quintal espaçoso perfeito para área de lazer.",
        price: 650000,
        bedrooms: 3,
        bathrooms: 2,
        area: 180,
        address: "Rua das Flores, 123 - Jardim Primavera",
        city: "São Paulo",
        propertyType: "casa",
        status: "available",
        images: ["/attached_assets/generated_images/Modern_luxury_house_exterior_ff00737f.png"],
        featured: true,
      },
      {
        title: "Apartamento Aconchegante 2 Dormitórios",
        description: "Apartamento aconchegante e bem localizado, ideal para casais ou pequenas famílias. Conta com 2 dormitórios com armários embutidos, sala ampla, cozinha americana, banheiro completo e varanda. Condomínio oferece portaria 24h, salão de festas e playground. Próximo a escolas, supermercados e transporte público.",
        price: 380000,
        bedrooms: 2,
        bathrooms: 1,
        area: 75,
        address: "Av. Central, 456 - Centro",
        city: "Campinas",
        propertyType: "apartamento",
        status: "available",
        images: ["/attached_assets/generated_images/Modern_apartment_living_room_ce717c69.png"],
        featured: false,
      },
      {
        title: "Casa Familiar Espaçosa",
        description: "Excelente casa familiar em bairro residencial tranquilo. A propriedade oferece 4 quartos, 3 banheiros, sala ampla, cozinha completa, área gourmet com churrasqueira e piscina. Garagem coberta para 3 veículos. Jardim com árvores frutíferas. Perfeita para quem busca conforto e qualidade de vida.",
        price: 850000,
        bedrooms: 4,
        bathrooms: 3,
        area: 250,
        address: "Rua dos Ipês, 789 - Vila Verde",
        city: "São Paulo",
        propertyType: "casa",
        status: "available",
        images: ["/attached_assets/generated_images/Traditional_family_house_exterior_cea07616.png"],
        featured: true,
      },
    ];

    sampleProperties.forEach((prop) => {
      const id = randomUUID();
      const property: Property = { ...prop, id };
      this.properties.set(id, property);
    });
  }

  // Properties
  async getAllProperties(): Promise<Property[]> {
    return Array.from(this.properties.values());
  }

  async getProperty(id: string): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = randomUUID();
    const property: Property = { ...insertProperty, id };
    this.properties.set(id, property);
    return property;
  }

  async updateProperty(id: string, updates: Partial<InsertProperty>): Promise<Property | undefined> {
    const property = this.properties.get(id);
    if (!property) return undefined;
    
    const updatedProperty = { ...property, ...updates };
    this.properties.set(id, updatedProperty);
    return updatedProperty;
  }

  async deleteProperty(id: string): Promise<boolean> {
    return this.properties.delete(id);
  }

  // Admins
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    return Array.from(this.admins.values()).find(
      (admin) => admin.username === username
    );
  }

  async createAdmin(insertAdmin: InsertAdmin): Promise<Admin> {
    const id = randomUUID();
    const admin: Admin = { ...insertAdmin, id };
    this.admins.set(id, admin);
    return admin;
  }
}

export const storage = new MemStorage();
