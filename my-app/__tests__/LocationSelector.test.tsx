import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react';
import { LocationSelector } from '../app/components/LocationSelector';
import '@testing-library/jest-dom';

describe('LocationSelector Component', () => {
    const mockLocations = [
        { id: '1', name: 'Downtown Branch', address: '123 Main', timezone: 'EST', status: 'ACTIVE' as const },
        { id: '2', name: 'Uptown Branch', address: '456 High', timezone: 'EST', status: 'ACTIVE' as const }
    ];

    it('renders the location options dynamically', () => {
        render(<LocationSelector locations={mockLocations} selectedLocationId={null} onSelect={jest.fn()} />);
        
        expect(screen.getByText('— Choose a location —')).toBeInTheDocument();
        expect(screen.getByText('Downtown Branch')).toBeInTheDocument();
        expect(screen.getByText('Uptown Branch')).toBeInTheDocument();
    });

    it('triggers onSelect with correct ID when an option is chosen', () => {
        const mockSelect = jest.fn();
        render(<LocationSelector locations={mockLocations} selectedLocationId={null} onSelect={mockSelect} />);
        
        const selectElement = screen.getByLabelText('Select a location');
        fireEvent.change(selectElement, { target: { value: '2' } });

        expect(mockSelect).toHaveBeenCalledWith('2');
        expect(mockSelect).toHaveBeenCalledTimes(1);
    });

    it('handles disabled state properly', () => {
        render(<LocationSelector locations={mockLocations} selectedLocationId={null} onSelect={jest.fn()} disabled={true} />);
        const selectElement = screen.getByLabelText('Select a location');
        expect(selectElement).toBeDisabled();
    });
});
