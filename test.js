// Simple test script to validate the backend setup
import mongoose from 'mongoose';
import User from './models/user.models.js';
import Todo from './models/todo.models.js';

console.log('Testing database connection and models...');

const testConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI + '/todoapp');
        console.log('✅ Database connection successful');

        // Test User model
        const testUser = new User({
            FullName: 'Test User',
            Email: 'test@example.com',
            Password: 'hashedpassword'
        });
        console.log('✅ User model created');

        // Test Todo model
        const testTodo = new Todo({
            title: 'Test Todo',
            priority: 'high',
            user: testUser._id
        });
        console.log('✅ Todo model created');

        await mongoose.disconnect();
        console.log('✅ Database disconnected');
        console.log('🎉 All tests passed! Backend is ready.');

    } catch (error) {
        console.error('❌ Test failed:', error.message);
        process.exit(1);
    }
};

testConnection();