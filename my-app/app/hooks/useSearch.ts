'use client';

import { useMemo, useState } from "react";
import { CatalogItem } from "../types";

export function useSearch(items: CatalogItem[]) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredItems = useMemo(() => {
        if (!searchQuery.trim()) {
            return items;
        }
        
        const query = searchQuery.toLocaleLowerCase();
        return items.filter(
            (item) =>
                item.name.toLocaleLowerCase().includes(query) ||
            item.description.toLocaleLowerCase().includes(query)
        );
    }, [items, searchQuery])

    return {
        searchQuery,
        setSearchQuery,
        filteredItems
    };
};