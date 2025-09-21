const { getGrade } = require('./index.js');

describe('getGrade function', () => {
    test('should return A for marks above 70', () => {
        // Mock console.log to capture output
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        getGrade(75);
        expect(consoleSpy).toHaveBeenCalledWith('A');
        
        consoleSpy.mockRestore();
    });

    test('should return B for marks between 61-69', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        getGrade(65);
        expect(consoleSpy).toHaveBeenCalledWith('B');
        
        consoleSpy.mockRestore();
    });

    test('should return C for marks between 51-59', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        getGrade(55);
        expect(consoleSpy).toHaveBeenCalledWith('C');
        
        consoleSpy.mockRestore();
    });

    test('should return D for marks between 41-49', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        getGrade(45);
        expect(consoleSpy).toHaveBeenCalledWith('D');
        
        consoleSpy.mockRestore();
    });

    test('should return E for marks 40 and below', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        getGrade(35);
        expect(consoleSpy).toHaveBeenCalledWith('E');
        
        consoleSpy.mockRestore();
    });

    test('should handle edge cases correctly', () => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        
        // Test exact boundaries
        getGrade(70); // Should be A
        expect(consoleSpy).toHaveBeenCalledWith('A');
        
        getGrade(60); // Should be B
        expect(consoleSpy).toHaveBeenCalledWith('B');
        
        getGrade(50); // Should be C
        expect(consoleSpy).toHaveBeenCalledWith('C');
        
        getGrade(40); // Should be D
        expect(consoleSpy).toHaveBeenCalledWith('D');
        
        consoleSpy.mockRestore();
    });
});
