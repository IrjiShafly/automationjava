export const log = (message: string): void => {
    console.log(`[LOG] ${new Date().toISOString()}: ${message}`);
};

export const delay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

export const formatTestName = (name: string): string => {
    return name.trim().replace(/\s+/g, ' ').toLowerCase();
};