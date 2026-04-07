import { squareClient } from './squareClient';
import { CatalogItem, Category } from '../types';
import { cacheGet, cacheSet } from '../utils/redis';

export const fetchCatalogData = async (locationId: string) => {
    const cacheKey = `square:catalog_internal:${locationId}`;
    const cached = await cacheGet(cacheKey);
    if (cached) {
        return cached;
    }

    let items: any[] = [];
    let relatedObjects: any[] = [];
    let cursor: string | undefined = undefined;

    do {
        const response: any = await squareClient.catalog.search({
            objectTypes: ['ITEM'],
            includeRelatedObjects: true,
            cursor: cursor
        });
        const result = response;

        if (result.objects) {
            items = items.concat(result.objects);
        }
        if (result.relatedObjects) {
            relatedObjects = relatedObjects.concat(result.relatedObjects);
        }
        
        cursor = result.cursor;
    } while (cursor);

    // Filter items by locationId manually
    const filteredItems = items.filter(item => {
        if (item.presentAtAllLocations) return true;
        if (item.presentAtLocationIds && item.presentAtLocationIds.includes(locationId)) return true;
        return false;
    });

    const categoryMap = new Map();
    const imageMap = new Map();

    relatedObjects.forEach(obj => {
        if (obj.type === 'CATEGORY' && obj.categoryData) {
            categoryMap.set(obj.id, obj.categoryData.name);
        }
        if (obj.type === 'IMAGE' && obj.imageData) {
            imageMap.set(obj.id, obj.imageData.url);
        }
    });

    const categoriesCount = new Map<string, {id: string, name: string, count: number}>();
    
    const mappedItems: CatalogItem[] = filteredItems.map(item => {
        const itemData = item.itemData;
        const categoryId = itemData.categories?.[0]?.id || itemData.reportingCategory?.id;
        const categoryName = categoryId ? (categoryMap.get(categoryId) || 'Uncategorized') : 'Uncategorized';
        const imageId = itemData.imageIds && itemData.imageIds.length > 0 ? itemData.imageIds[0] : null;
        const imageUrl = imageId ? imageMap.get(imageId) || null : null;

        const variations = (itemData.variations || []).map((v: any) => ({
            id: v.id,
            name: v.itemVariationData?.name || '',
            priceMoney: v.itemVariationData?.priceMoney?.amount ? Number(v.itemVariationData.priceMoney.amount) : 0
        }));

        // Track category counts
        const catKey = categoryId || 'uncategorized';
        if (!categoriesCount.has(catKey)) {
            categoriesCount.set(catKey, { id: catKey, name: categoryName, count: 0 });
        }
        const catInfo = categoriesCount.get(catKey)!;
        catInfo.count += 1;

        return {
            id: item.id,
            name: itemData.name || '',
            description: itemData.description || '',
            category: categoryName, // Use the category name!
            imageUrl,
            variations
        };
    });

    const categories: Category[] = Array.from(categoriesCount.values()).map(c => ({
        id: c.id,
        name: c.name,
        itemCount: c.count
    }));

    const resultPayload = {
        mappedItems,
        categories
    };

    await cacheSet(cacheKey, resultPayload, 300); // 5 min cache
    return resultPayload;
};

export const getCatalogForLocation = async (locationId: string): Promise<Record<string, CatalogItem[]>> => {
    const { mappedItems } = await fetchCatalogData(locationId);
    
    const grouped: Record<string, CatalogItem[]> = {};
    for (const item of mappedItems) {
        if (!grouped[item.category]) {
            grouped[item.category] = [];
        }
        grouped[item.category].push(item);
    }
    
    return grouped;
};

export const getCategoriesForLocation = async (locationId: string): Promise<Category[]> => {
    const { categories } = await fetchCatalogData(locationId);
    return categories;
};
