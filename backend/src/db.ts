// For the development stage, an in-memory server database is used to carry out testing. May be moved
// to a MongoDB Compass database if persistent memory is needed. Why use memory server if there is a
// high possibility that the database may need to be moved to Compass? Because I used Compass before
// and never tried memory server. Never even heard of it before. Why write all of this? Because my 
// future self will question this decision.

import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

const mongodb = new MongoMemoryServer();

export async function connectDb() {
    await mongodb.start();
    const uri = mongodb.getUri();
    await mongoose.connect(uri);
    console.log('MongoDB memory server connected:', uri);
}

export async function disconnectDb() {
    await mongoose.disconnect();
    await mongodb.stop();
}