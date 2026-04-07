import { SquareClient, SquareEnvironment } from 'square';
import { randomUUID } from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

const client = new SquareClient({
    token: process.env.SQUARE_ACCESS_TOKEN || '',
    environment: SquareEnvironment.Sandbox,
});

async function seed() {
    try {
        console.log('Fetching locations...');
        const locRes = await client.locations.list();
        const locationId = locRes.locations?.[0]?.id;

        if (!locationId) {
            throw new Error('No location found in sandbox');
        }

        console.log(`Using location: ${locationId}`);

        // Create categories
        const cat1Id = `#cat_${randomUUID()}`;
        const cat2Id = `#cat_${randomUUID()}`;
        
        console.log('Creating categories and items...');
        const response: any = await client.catalog.batchUpsert({
            idempotencyKey: randomUUID(),
            batches: [{
                objects: [
                    {
                        type: 'CATEGORY',
                        id: cat1Id,
                        presentAtAllLocations: true,
                        categoryData: { name: 'Main Courses' }
                    },
                    {
                        type: 'CATEGORY',
                        id: cat2Id,
                        presentAtAllLocations: true,
                        categoryData: { name: 'Desserts' }
                    },
                    {
                        type: 'ITEM',
                        id: `#item_${randomUUID()}`,
                        presentAtAllLocations: true,
                        itemData: {
                            name: 'Signature Burger',
                            description: 'A delicious beef burger with cheddar, lettuce, and secret sauce.',
                            categoryId: cat1Id,
                            variations: [
                                {
                                    type: 'ITEM_VARIATION',
                                    id: `#var_${randomUUID()}`,
                                    presentAtAllLocations: true,
                                    itemVariationData: {
                                        name: 'Regular',
                                        pricingType: 'FIXED_PRICING',
                                        priceMoney: { amount: BigInt(1250), currency: 'USD' }
                                    }
                                }
                            ]
                        }
                    },
                    {
                        type: 'ITEM',
                        id: `#item_${randomUUID()}`,
                        presentAtAllLocations: true,
                        itemData: {
                            name: 'Truffle Fries',
                            description: 'Crispy fries tossed in white truffle oil and parmesan.',
                            categoryId: cat1Id,
                            variations: [
                                {
                                    type: 'ITEM_VARIATION',
                                    id: `#var_${randomUUID()}`,
                                    presentAtAllLocations: true,
                                    itemVariationData: {
                                        name: 'Large',
                                        pricingType: 'FIXED_PRICING',
                                        priceMoney: { amount: BigInt(650), currency: 'USD' }
                                    }
                                }
                            ]
                        }
                    },
                    {
                        type: 'ITEM',
                        id: `#item_${randomUUID()}`,
                        presentAtAllLocations: true,
                        itemData: {
                            name: 'Chocolate Lava Cake',
                            description: 'Warm chocolate cake with a gooey center, served with vanilla ice cream.',
                            categoryId: cat2Id,
                            variations: [
                                {
                                    type: 'ITEM_VARIATION',
                                    id: `#var_${randomUUID()}`,
                                    presentAtAllLocations: true,
                                    itemVariationData: {
                                        name: 'Single',
                                        pricingType: 'FIXED_PRICING',
                                        priceMoney: { amount: BigInt(800), currency: 'USD' }
                                    }
                                }
                            ]
                        }
                    }
                ]
            }]
        });

        console.log('Seed successful!', response.objects?.length, 'objects created/updated.');
    } catch (e: any) {
        console.error('Error seeding data:', e.errors || e);
    }
}

seed();
