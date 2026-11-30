import { describe, it, expect } from '@jest/globals';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('Security Tests', () => {
  describe('JWT Secret', () => {
    it('should not use hardcoded JWT secret fallback', () => {
      // Read the user routes file
      const userRoutesContent = readFileSync('./routes/user.js', 'utf8');
      
      // Ensure no hardcoded fallback secret exists
      expect(userRoutesContent).not.toContain('your-secret-key-change-in-production');
      
      // Ensure JWT_SECRET check exists
      expect(userRoutesContent).toContain('JWT_SECRET');
      expect(userRoutesContent).toContain('process.env.JWT_SECRET');
    });
  });

  describe('Deepfake Detection', () => {
    it('should clearly indicate demo mode in deepfake route', () => {
      const deepfakeRoutesContent = readFileSync('./routes/deepfake.js', 'utf8');
      
      // Ensure demo mode is clearly indicated
      expect(deepfakeRoutesContent).toContain('DEMO');
      expect(deepfakeRoutesContent).toContain('isDemoMode');
    });
  });

  describe('Environment Variables', () => {
    it('should have .env.example with all required variables', () => {
      const envExampleContent = readFileSync('./.env.example', 'utf8');
      
      // Check for required environment variables
      expect(envExampleContent).toContain('JWT_SECRET');
      expect(envExampleContent).toContain('OPENAI_API_KEY');
      expect(envExampleContent).toContain('NEWS_API_KEY');
      expect(envExampleContent).toContain('MONGODB_URI');
    });
  });

  describe('Secret Leaks', () => {
    it('should not contain real API keys in documentation', () => {
      // Check API_INTEGRATION.md
      const apiIntegrationPath = join('..', 'API_INTEGRATION.md');
      if (existsSync(apiIntegrationPath)) {
        const content = readFileSync(apiIntegrationPath, 'utf8');
        
        // Ensure no sk-proj- keys exist (OpenAI API keys)
        const skProjMatches = content.match(/sk-proj-[a-zA-Z0-9]{20,}/g);
        expect(skProjMatches).toBeNull();
      }
    });
  });
});
