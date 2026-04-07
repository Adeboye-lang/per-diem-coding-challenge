export interface Location {
    id: string;
    name: string;
    address: string;
    timezone: string;
    status: 'ACTIVE'| 'INACTIVE';
}

export interface CatalogItem {
    id: string;
    name: string;
    description: string;
    category: string;
    imageUrl: string | null;
    variations: CatalogVariation[];
}

export interface CatalogVariation {
    name: string;
    priceMoney: number;
    id: string;
}

export interface Category {
    id: string;
    name: string;
    itemCount: number;
}

export type MenuData = Record<string, CatalogItem[]>;

export interface ApiError {
    message: string;
    code?: string;
    details: unknown
}