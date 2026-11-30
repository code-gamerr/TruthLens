import { describe, it, expect, beforeAll, afterAll } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server.js';

describe('Authentication API', () => {
  beforeAll(async () => {
    // Set test environment
    process.env.JWT_SECRET = 'test-secret-key-for-testing-only';
    process.env.NODE_ENV = 'test';
    
    // Skip MongoDB connection in tests - server.js will handle it
  }, 10000);

  afterAll(async () => {
    // Close any open MongoDB connections
    try {
      if (mongoose.connection.readyState === 1) {
        await mongoose.connection.close();
      }
    } catch (err) {
      // Ignore cleanup errors
    }
  }, 10000);

  describe('POST /api/users/signup', () => {
    it('should reject signup with weak password', async () => {
      // Skip if MongoDB not available
      if (mongoose.connection.readyState !== 1) {
        console.log('Skipping signup test - MongoDB not available');
        return;
      }

      const res = await request(app)
        .post('/api/users/signup')
        .send({
          name: 'Test User',
          email: 'test-weak-pwd@example.com',
          password: '12345'
        });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('at least 6 characters');
    });

    it('should require all fields for signup', async () => {
      const res = await request(app)
        .post('/api/users/signup')
        .send({
          email: 'incomplete@example.com'
        });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain('required');
    });
  });

  describe('GET /api/health', () => {
    it('should return healthy status', async () => {
      const res = await request(app).get('/api/health');
      
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('OK');
    });
  });
});
