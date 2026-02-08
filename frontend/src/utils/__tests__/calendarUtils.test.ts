import { describe, it } from 'node:test';
import { generateGoogleCalendarUrl } from '../calendarUtils';

describe('generateGoogleCalendarUrl', () => {
    it('should generate a correct Google Calendar URL', () => {
        // Mock date to ensure consistent results
        const mockDate = new Date('2024-05-20T10:00:00Z');
        jest.useFakeTimers().setSystemTime(mockDate);

        const recipeName = 'Test Recipe';
        const recipeUrl = 'http://localhost/recipe/1';

        // Calculated expected URL parts
        // 2024-05-20 14:00 local time. Assuming local time is UTC for this test environment context 
        // or we should handle timezone carefully. 
        // For unit tests, checking parts of the string is usually safer than exact match if TZ is ambiguous.

        const url = generateGoogleCalendarUrl(recipeName, recipeUrl);

        expect(url).toContain('https://calendar.google.com/calendar/render?action=TEMPLATE');
        expect(url).toContain('text=Comida%3A%20Test%20Recipe');
        expect(url).toContain('details=Preparar%20receta%3A%20Test%20Recipe%0AURL%3A%20http%3A%2F%2Flocalhost%2Frecipe%2F1');
        expect(url).toMatch(/dates=\d{8}T\d{6}Z\/\d{8}T\d{6}Z/); // Check date format

        jest.useRealTimers();
    });
});
