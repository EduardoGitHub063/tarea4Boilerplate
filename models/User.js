const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
    sparse: true
  },
  password: String,
  googleId: String,
  facebookId: String,
  avatar: String,
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Método findOneOrCreateByGoogle
userSchema.statics.findOneOrCreateByGoogle = async function(profile) {
  try {
    let user = await this.findOne({ googleId: profile.id });
    
    if (!user && profile.emails && profile.emails[0]) {
      user = await this.findOne({ email: profile.emails[0].value });
      
      if (user) {
        user.googleId = profile.id;
        user.avatar = profile.photos?.[0]?.value || user.avatar;
        await user.save();
      }
    }
    
    if (!user) {
      user = await this.create({
        googleId: profile.id,
        name: profile.displayName,
        email: profile.emails?.[0]?.value,
        avatar: profile.photos?.[0]?.value,
        isVerified: true
      });
    }
    
    return user;
  } catch (error) {
    throw error;
  }
};

module.exports = mongoose.model('User', userSchema);