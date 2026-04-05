import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    FullName: {
        type: String,
        required: true
    },
    Email: {
        type: String,
        required: true,
        unique: true
    },
    Password: {
        type: String,
        required: true,
        minLength: 8
    },
},{
    timestamps: true
});

const User = mongoose.model('User', UserSchema);

export default User;