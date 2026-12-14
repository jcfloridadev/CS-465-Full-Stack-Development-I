import { TestBed } from '@angular/core/testing';
import { BROWSER_STORAGE } from './storage';

describe('Browser Storage', () => {
    it('should provide access to local storage', () => {
        TestBed.configureTestingModule({});

        const storage = TestBed.inject(BROWSER_STORAGE);

        expect(storage).toBe(localStorage);
    });
});