import mongoose from "mongoose";
await mongoose.connect("mongodb+srv://debarghya2953_db_user:debvyom2953@cluster0.dbkjqvh.mongodb.net/netflix-gpt");
const schema = mongoose.Schema(
    {
        fullname : {
            type : String,
            required : true,
            lowercase : true,
            trim : true,

        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase: true,       // Automatically cleans the data (prevents "Me@Email.com" vs "me@email.com")
            trim: true,            // Cuts off accidental white space at the ends
            match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'] // The "sieve" that catches bad formats

        },
        
        
        password : {
            type : String,
            required : true,
            minlength : 6,
            match: [/^[a-zA-Z0-9!@#$%^&*]{6,}$/, 'Password must be at least 6 characters long and contain only letters, numbers, and special characters !@#$%^&*']

        }

    }
)
export const schemaModel = mongoose.model("User",schema)